#!/usr/bin/env python3
"""Synchronize an existing artifact audit and a scoped verbatim chat log."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import time

from legacy_format import atomic, latest_turn, read_rows, sync as legacy_sync
from external_format import sync as external_sync


def manifest_for(root, override=None):
    if override:
        return (root / override).resolve()
    candidates = [root/'audit-evidence/sync-manifest.json', root/'ai-audit/manifest.json']
    return next((p for p in candidates if p.exists()), candidates[0])


def sync(root, source, manifest):
    cfg = json.loads(manifest.read_bytes())
    if cfg.get('format') == 'external-evidence-v1':
        return external_sync(root, source, manifest)
    if manifest != root/'ai-audit/manifest.json':
        raise ValueError('Legacy format requires its original paths')
    return legacy_sync(root, source)


def alive(pid):
    try:
        if os.name == 'nt':
            import ctypes
            from ctypes import wintypes
            kernel = ctypes.WinDLL('kernel32', use_last_error=True)
            kernel.OpenProcess.argtypes = [wintypes.DWORD, wintypes.BOOL, wintypes.DWORD]
            kernel.OpenProcess.restype = wintypes.HANDLE
            kernel.GetExitCodeProcess.argtypes = [wintypes.HANDLE, ctypes.POINTER(wintypes.DWORD)]
            kernel.CloseHandle.argtypes = [wintypes.HANDLE]
            handle = kernel.OpenProcess(0x1000, False, int(pid))
            if not handle:
                return False
            try:
                code = wintypes.DWORD()
                return bool(kernel.GetExitCodeProcess(handle, ctypes.byref(code))) and code.value == 259
            finally:
                kernel.CloseHandle(handle)
        os.kill(int(pid), 0)
        return True
    except (OSError, ValueError, TypeError):
        return False


def watch(root, source, manifest, turn, timeout):
    status = manifest.parent/'watch-status.json'
    state = dict(pid=os.getpid(), turn_id=turn, state='running')
    atomic(status, json.dumps(state).encode())
    deadline = time.monotonic() + timeout
    try:
        while time.monotonic() < deadline:
            sync(root, source, manifest)
            rows = read_rows(source)
            ended = any(r.get('type') == 'event_msg' and r.get('payload', {}).get('turn_id') == turn and r['payload'].get('type') in ('task_complete', 'turn_aborted') for r in rows)
            if ended or latest_turn(rows) != turn:
                sync(root, source, manifest)
                state['state'] = 'completed' if ended else 'superseded'
                atomic(status, json.dumps(state).encode())
                return
            time.sleep(.75)
        state['state'] = 'timeout'
        atomic(status, json.dumps(state).encode())
    except Exception as error:
        state.update(state='error', error=str(error))
        atomic(status, json.dumps(state).encode())
        raise


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--project', type=Path, default=Path.cwd())
    parser.add_argument('--manifest', type=Path)
    parser.add_argument('--source', type=Path)
    parser.add_argument('--start-watch', action='store_true')
    parser.add_argument('--watch-turn')
    parser.add_argument('--timeout', type=float, default=1800)
    args = parser.parse_args()
    root = args.project.resolve()
    try:
        if not 0 < args.timeout <= 7200:
            raise ValueError('timeout must be between 0 and 7200 seconds')
        manifest = manifest_for(root, args.manifest)
        if not manifest.is_relative_to(root):
            raise ValueError('Manifest outside project')
        cfg = json.loads(manifest.read_bytes())
        source = args.source
        if source is None:
            home = Path(os.environ.get('CODEX_HOME', str(Path.home()/'.codex')))
            candidates = list((home/'sessions').rglob('*'+cfg['thread_id']+'*.jsonl'))
            if len(candidates) != 1:
                raise ValueError('Cannot locate unique source; pass --source')
            source = candidates[0]
        source = source.resolve()
        if args.watch_turn:
            watch(root, source, manifest, args.watch_turn, args.timeout)
            return 0
        result = sync(root, source, manifest)
        if args.start_watch:
            rows = read_rows(source)
            turn = latest_turn(rows)
            if not turn:
                raise ValueError('No turn found in source')
            ended = any(r.get('type') == 'event_msg' and r.get('payload', {}).get('turn_id') == turn and r['payload'].get('type') in ('task_complete', 'turn_aborted') for r in rows)
            if ended:
                result['watcher_state'] = 'turn_already_ended'
            else:
                status = manifest.parent/'watch-status.json'
                previous = json.loads(status.read_bytes()) if status.exists() else {}
                if previous.get('turn_id') == turn and previous.get('state') == 'running' and alive(previous.get('pid')):
                    result['watcher_pid'] = previous['pid']
                else:
                    command = [sys.executable, '-B', '-X', 'utf8', str(Path(__file__).resolve()), '--project', str(root), '--manifest', str(manifest), '--source', str(source), '--watch-turn', turn, '--timeout', str(args.timeout)]
                    with (manifest.parent/'watcher.log').open('ab') as log:
                        child = subprocess.Popen(command, stdin=subprocess.DEVNULL, stdout=log, stderr=log,
                            creationflags=subprocess.CREATE_NO_WINDOW if os.name == 'nt' else 0,
                            start_new_session=os.name != 'nt')
                    result['watcher_pid'] = child.pid
        print(json.dumps(result))
    except (OSError, ValueError, KeyError, TypeError) as error:
        print(f'Audit sync failed: {error}', file=sys.stderr)
        return 2
    return 0


if __name__ == '__main__':
    sys.exit(main())
