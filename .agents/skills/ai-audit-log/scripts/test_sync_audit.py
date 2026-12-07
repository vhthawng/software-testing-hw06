import base64
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time
import unittest

SCRIPTS = Path(__file__).parent
sys.path.insert(0, str(SCRIPTS))
import external_format as audit
import sync_audit as cli


class SyncTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='ai-audit-test-')
        self.root = Path(self.tmp.name).resolve()
        self.evidence = self.root / 'audit-evidence'
        self.evidence.mkdir()
        self.manifest = self.evidence/'sync-manifest.json'
        self.source = self.root/'source.jsonl'
        self.rows = [dict(type='session_meta', payload={'id':'thread'}), self.event('task_started','t1')]
        png = base64.b64encode(b'original-image-bytes').decode()
        self.rows += [self.msg('user','Generate five artifacts', extra=[dict(type='input_image',image_url='data:image/png;base64,'+png)]),
                      self.msg('assistant','Progress',phase='commentary'),
                      dict(type='response_item',payload=dict(type='message',role='assistant',phase='analysis',content=[dict(type='output_text',text='PRIVATE REASONING')])),
                      dict(type='response_item',payload=dict(type='message',role='developer',content=[dict(type='input_text',text='PRIVATE INSTRUCTION')])),
                      self.event('task_started','excluded'),self.msg('user','EXCLUDED REQUEST'),self.msg('assistant','EXCLUDED RESPONSE',phase='final_answer'),
                      self.event('task_started','t2'),self.msg('user','New request')]
        self.save_source()
        report = '# Audit\n<!-- BEGIN AUDIT STATUS -->\nold\n<!-- END AUDIT STATUS -->\n\n'
        report += '| (1) Prompt | (2) Output | (3) Verdict | (4) Reason | (5) Correction |\n|---|---|---|---|---|\n'
        for n in range(1,6):
            report += f'| Prompt | A{n:02d} — Skill | **VALID** | Student reason {n} | Student edit {n} |\n'
        report += '\n## 4. Summary\n<!-- BEGIN AUDIT SUMMARY -->\nold\n<!-- END AUDIT SUMMARY -->\n'
        report += '\n<!-- BEGIN AUDIT LIVE LOG -->\nold\n<!-- END AUDIT LIVE LOG -->\n\nName: STUDENT\nSignature: HUMAN SIGNATURE\n'
        (self.root/'AI-Audit-Report.md').write_text(report,encoding='utf-8',newline='')
        cfg = dict(format='external-evidence-v1',thread_id='thread',timezone_offset_minutes=420,
                   paths=dict(report='AI-Audit-Report.md', transcript='audit-evidence/conversation.jsonl', appendix='audit-evidence/live-conversation.md',attachments='audit-evidence/attachments'),
                   selection=dict(start_source_ordinal=3,excluded_turn_ids=['excluded']),turn_artifacts={'t1':['A01','A02','A03','A04','A05']})
        self.manifest.write_bytes(audit.encoded(cfg))

    def tearDown(self):
        self.tmp.cleanup()

    def event(self,kind,turn):
        return dict(type='event_msg',payload=dict(type=kind,turn_id=turn))

    def msg(self,role,text,phase=None,extra=None):
        return dict(type='response_item',timestamp='2026-12-07T10:00:00Z',payload=dict(type='message',role=role,phase=phase,content=[dict(type='input_text' if role=='user' else 'output_text',text=text)]+(extra or [])))

    def save_source(self):
        self.source.write_bytes(b''.join(audit.encoded(r).replace(b'\n',b'')+b'\n' for r in self.rows))

    def run_sync(self):
        return audit.sync(self.root,self.source,self.manifest)

    def test_idempotence_and_final_append(self):
        first=self.run_sync()
        self.assertEqual(first['artifact_count'],5)
        self.assertEqual(first['reviewed'],5)
        before={p:p.read_bytes() for p in [self.manifest,self.root/'AI-Audit-Report.md',self.evidence/'conversation.jsonl',self.evidence/'live-conversation.md']}
        self.assertFalse(self.run_sync()['changed'])
        self.assertTrue(all(p.read_bytes()==data for p,data in before.items()))
        self.rows.append(self.msg('assistant','Final response',phase='final_answer')); self.save_source()
        self.assertEqual(self.run_sync()['added'],1)
        self.assertFalse(self.run_sync()['changed'])
        text=(self.evidence/'live-conversation.md').read_text(encoding='utf-8')
        self.assertIn('Final response',text)
        for private in ['EXCLUDED REQUEST','EXCLUDED RESPONSE','PRIVATE REASONING','PRIVATE INSTRUCTION']:
            self.assertNotIn(private,text)
        self.assertIn('artifacts: A01, A02, A03, A04, A05',text)
        self.assertEqual(len(list((self.evidence/'attachments').glob('*'))),1)
        self.assertIn('](attachments/',text)

    def test_student_edits_and_stats_without_new_message(self):
        self.run_sync()
        path=self.root/'AI-Audit-Report.md'
        text=path.read_text(encoding='utf-8').replace('| **VALID** | Student reason 1','| **INCOMPLETE** | My revised reason')
        path.write_text(text,encoding='utf-8',newline='')
        result=self.run_sync()
        self.assertEqual(result['added'],0)
        out=path.read_text(encoding='utf-8')
        self.assertIn('| INCOMPLETE | 1 | 20,00%',out)
        self.assertIn('| VALID | 4 | 80,00%',out)
        for value in ['My revised reason','Student edit 1','HUMAN SIGNATURE','Name: STUDENT']:
            self.assertIn(value,out)

    def test_wrong_thread_and_changed_source_are_rejected(self):
        self.run_sync(); before=(self.evidence/'conversation.jsonl').read_bytes()
        self.rows[0]['payload']['id']='other'; self.save_source()
        with self.assertRaisesRegex(ValueError,'thread'): self.run_sync()
        self.rows[0]['payload']['id']='thread'; self.rows[2]['payload']['content'][0]['text']='Changed history'; self.save_source()
        with self.assertRaisesRegex(ValueError,'prefix'): self.run_sync()
        self.assertEqual((self.evidence/'conversation.jsonl').read_bytes(),before)

    def test_appendix_and_attachment_tampering(self):
        self.run_sync()
        path=self.evidence/'live-conversation.md'; path.write_bytes(path.read_bytes()+b'edited')
        with self.assertRaisesRegex(ValueError,'appendix edited'): self.run_sync()

    def test_incomplete_source_line(self):
        self.run_sync()
        with self.source.open('ab') as f: f.write(b'{"type":')
        self.assertFalse(self.run_sync()['changed'])

    def test_recovery_and_concurrent_edit(self):
        a=self.root/'a'; b=self.root/'b'; a.write_bytes(b'old-a'); b.write_bytes(b'old-b')
        entries=[dict(path=p.name,before=audit.digest(old),after=audit.digest(new),data=base64.b64encode(new).decode()) for p,old,new in [(a,b'old-a',b'new-a'),(b,b'old-b',b'new-b')]]
        journal=self.evidence/'pending-transaction.json'; journal.write_bytes(audit.encoded({'files':entries}))
        a.write_bytes(b'new-a')
        audit.recover(self.root,journal)
        self.assertEqual(b.read_bytes(),b'new-b'); self.assertFalse(journal.exists())
        a.write_bytes(b'old-a'); b.write_bytes(b'HUMAN EDIT'); journal.write_bytes(audit.encoded({'files':entries}))
        with self.assertRaisesRegex(ValueError,'Concurrent edit'): audit.recover(self.root,journal)
        self.assertEqual(a.read_bytes(),b'old-a'); self.assertEqual(b.read_bytes(),b'HUMAN EDIT')

    def test_concurrent_edit_before_commit(self):
        a=self.root/'a'; a.write_bytes(b'human')
        with self.assertRaisesRegex(ValueError,'concurrently'):
            audit.commit(self.root,self.evidence,[(a,b'old',b'new')])
        self.assertEqual(a.read_bytes(),b'human')

    def test_watcher_captures_actual_final_and_stops(self):
        command=[sys.executable,'-B',str(SCRIPTS/'sync_audit.py'),'--project',str(self.root),'--source',str(self.source),'--watch-turn','t2','--timeout','10']
        child=subprocess.Popen(command,stdout=subprocess.PIPE,stderr=subprocess.PIPE,creationflags=subprocess.CREATE_NO_WINDOW if os.name=='nt' else 0)
        try:
            deadline=time.monotonic()+6
            while not (self.evidence/'watch-status.json').exists() and time.monotonic()<deadline: time.sleep(.05)
            self.assertTrue(cli.alive(child.pid))
            self.rows += [self.msg('assistant','Actual final written after watch started',phase='final_answer'),self.event('task_complete','t2')]
            self.save_source()
            stdout,stderr=child.communicate(timeout=10)
            self.assertEqual(child.returncode,0,stderr)
            self.assertEqual(json.loads((self.evidence/'watch-status.json').read_bytes())['state'],'completed')
            self.assertIn('Actual final written after watch started',(self.evidence/'live-conversation.md').read_text(encoding='utf-8'))
        finally:
            if child.poll() is None: child.terminate(); child.wait()

    def test_simultaneous_syncs_preserve_transcript(self):
        command=[sys.executable,'-B',str(SCRIPTS/'sync_audit.py'),'--project',str(self.root),'--source',str(self.source)]
        children=[subprocess.Popen(command,stdout=subprocess.PIPE,stderr=subprocess.PIPE,creationflags=subprocess.CREATE_NO_WINDOW if os.name=='nt' else 0) for _ in range(2)]
        try:
            for child in children:
                out,err=child.communicate(timeout=10)
                self.assertEqual(child.returncode,0,err)
            self.assertFalse(self.run_sync()['changed'])
            lines=(self.evidence/'conversation.jsonl').read_bytes().splitlines()
            ids=[json.loads(line)['message_id'] for line in lines]
            self.assertEqual(len(ids),len(set(ids)))
            self.assertEqual((self.evidence/'.sync.lock').stat().st_size,1)
        finally:
            for child in children:
                if child.poll() is None: child.terminate(); child.wait()


if __name__=='__main__':
    unittest.main(verbosity=2)
