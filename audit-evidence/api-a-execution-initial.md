# A25 — API-A execution và CI chuẩn bị

Local real runs: A003/A004 pass, A002 fail; separate two-case run passed. No SUT modification; credential redaction; screenshots from actual native report.

## tools/run-api-a.mjs

````text
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
const root = process.cwd(), require = createRequire(path.join(root,'package.json'));
const newman = require('newman');
const backendRequire = createRequire(path.join(root,'.local/sut/backend/package.json'));
const jwt = backendRequire('jsonwebtoken');
const args = process.argv.slice(2), selected = args.includes('--ids') ? args[args.indexOf('--ids')+1].split(',') : null;
const suite = JSON.parse(await fs.readFile('api-tests/API-A/test-cases.json','utf8'));
const cases = selected ? selected.map(id => { const c=suite.find(c=>c.id===id); if(!c)throw new Error('Unknown case '+id); return c; }) : suite;
const runId = Date.now()+'-'+randomUUID().slice(0,8), baseUrl='http://127.0.0.1:3000';
const output = path.join(root,'evidence/api-a/runs',runId), privateOutput=path.join(root,'.local/api-a-reports',runId);
await fs.mkdir(output,{recursive:true});await fs.mkdir(privateOutput,{recursive:true});
const secrets = new Set(), result=[];
const signingSource=await fs.readFile('.local/sut/backend/server.js','utf8');
if(signingSource!==await fs.readFile('eshop-sut/backend/server.js','utf8'))throw new Error('Runtime source differs');
const signingKey=signingSource.match(/const\s+SECRET_KEY\s*=\s*(['"])([^'"\r\n\\]+)\1\s*;/)?.[2];
if(!signingKey)throw new Error('Unsupported fixture key configuration');secrets.add(signingKey);
function redact(value) {
 let text=typeof value==='string'?value:JSON.stringify(value);
 for(const secret of secrets) if(secret)text=text.split(secret).join('[REDACTED]');
 text=text.replace(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*/g,'[REDACTED_JWT]');
 return text;
}
function cleanBody(raw) {
 try {const b=JSON.parse(raw);const clean=x=>{if(!x||typeof x!=='object')return x;for(const k of Object.keys(x)){if(/password|token|secret/i.test(k)&&x[k]!==null)x[k]='[REDACTED]';else x[k]=clean(x[k]);}return x;};return JSON.stringify(clean(b));}
 catch{return redact(raw);}
}
async function api(method,url,body,token,trace) {
 const headers={'X-Student-Id':'23120355'};if(body!==undefined)headers['Content-Type']='application/json';if(token)headers.Authorization='Bearer '+token;
 const response=await fetch(baseUrl+url,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});
 const raw=await response.text();trace.push({phase:'fixture',method,url:baseUrl+url,studentId:'23120355',status:response.status,body:cleanBody(raw)});
 let data;try{data=JSON.parse(raw);}catch{throw new Error('Fixture non-JSON response');}
 if(!response.ok)throw new Error('Fixture request failed '+method+' '+url+' status '+response.status);
 return data;
}
const basic={name:'Võ Hữu Thắng Test A',phone:'0912345678',shipping_address:'123 Lê Lợi, Quận 1, TP.HCM'};
const initialA={name:'A baseline',phone:'0900000000',shipping_address:'Địa chỉ baseline A'};
const initialB={name:'B baseline',phone:'0900000001',shipping_address:'Địa chỉ baseline B'};
const pre=["pm.request.headers.upsert({key:'X-Student-Id',value:pm.environment.get('studentId')});","console.log('X-Student-Id:',pm.request.headers.get('X-Student-Id'));" ];
function resolve(value,ctx){if(value===null||typeof value!=='object'){if(typeof value!=='string')return value;const full=value.match(/^\{\{([^}]+)\}\}$/);if(full&&Object.hasOwn(ctx,full[1]))return ctx[full[1]];return value.replace(/\{\{([^}]+)\}\}/g,(_,k)=>ctx[k]??'{{'+k+'}}');}if(Array.isArray(value))return value.map(x=>resolve(x,ctx));return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,resolve(v,ctx)]));}
function collectionFor(c,ctx,publicTemplate=false) {
 const items=[], mappings=[];
 const add=(name,method,url,actor,body,tests=[])=>{
  const headers=[{key:'X-Student-Id',value:'{{studentId}}'}];if(body!==undefined)headers.push({key:'Content-Type',value:'application/json'});
  const auth=actor==='NONE'?null:actor==='B'?'bToken':actor==='{{freshTokenA}}'?'freshTokenA':actor==='{{expired_valid_signature_tokenA}}'?'expiredToken':actor==='Bearer '?'EMPTY':actor==='malformed-token'?'MALFORMED':actor==='{{tokenA_signature_mutated}}'?'badSignature':actor==='{{tokenA_subB_unsigned_mutation}}'?'badClaim':'aToken';
  if(auth)headers.push({key:'Authorization',value:auth==='EMPTY'?'Bearer ':auth==='MALFORMED'?'Bearer malformed-token':'Bearer {{'+auth+'}}'});
  items.push({name,request:{method,header:headers,url:'{{baseUrl}}'+url,...(body===undefined?{}:{body:{mode:'raw',raw:JSON.stringify(publicTemplate?body:resolve(body,ctx)),options:{raw:{language:'json'}}}})},event:[{listen:'test',script:{type:'text/javascript',exec:tests}}]});
 };
 const eq=(label,expected,fieldSubset=true)=>`pm.test(${JSON.stringify(label)},()=>{const b=pm.response.json();const e=${JSON.stringify(expected)};Object.keys(e).forEach(k=>pm.expect(b[k],k).to.eql(e[k]));});`;
 // Explicit control/restore per case, separate from main assertions.
 add('SETUP '+c.id+' control PUT','PUT','/api/users/me','A',basic);
 add('SETUP '+c.id+' control GET','GET','/api/users/me','A',undefined,[eq('SETUP '+c.id+' control persists',basic)]);
 add('SETUP '+c.id+' baseline PUT','PUT','/api/users/me','A',initialA);
 add('SETUP '+c.id+' baseline GET','GET','/api/users/me','A',undefined,[eq('SETUP '+c.id+' baseline restored',initialA)]);
 const skip=s=>/-control$|-control-get$|-restore$|-before$/.test(s.id);
 const actorFor=s=>s.auth||'A';
 const pendingB=[];
 for(const step of c.steps) {
  if(!step.method||skip(step))continue;
  const tests=[];
  if(step.method==='POST'&&step.path==='/api/login')tests.push("pm.test('SETUP fresh login token',()=>pm.expect(pm.response.json().token).to.be.a('string'));pm.environment.set('freshTokenA',pm.response.json().token);");
  for(const a of c.assertions.filter(a=>a.step_id===step.id)) {
   const e=publicTemplate?a.expected:resolve(a.expected,ctx);
   if(e===null)continue;
   const label=c.id+' '+a.id;
   mappings.push({assertionId:a.id,designStepId:a.step_id,newmanItem:step.id});
   if(e.profileB){pendingB.push({label:label+' B unchanged',expected:publicTemplate?initialB:ctx.baselineB});}
   if(e.profileA)tests.push(eq(label+' A unchanged',publicTemplate?initialA:ctx.baselineA));
   if(e.authentication_decision){
    tests.push(`pm.test(${JSON.stringify(label+' request is rejected')},()=>{pm.expect(pm.response.code).to.be.at.least(400);pm.expect(pm.response.code).to.be.below(500);});`);
    tests.push(`const denialText=pm.response.text();if(!/token|auth|forbidden|access denied|xác thực/i.test(denialText)){pm.environment.set('ambiguousAuth','true');console.log('AUTH ATTRIBUTION INCONCLUSIVE');}`);
   } else if(e.if_new_phone_persisted){tests.push(`pm.test(${JSON.stringify(label+' known phone invariant')},()=>{const p=String(pm.response.json().phone);pm.expect(p.startsWith('0')&&p.length>=10&&p.length<=11&&/^0[0-9]+$/.test(p)).to.eql(true);});`);}
   else if(e.stored_phone_prefix){tests.push(`pm.test(${JSON.stringify(label+' ASCII prefix')},()=>pm.expect(String(pm.response.json().phone).startsWith('0')).to.eql(true));`);}
   else if(!e.profileA&&!e.profileB)tests.push(eq(label,e));
  }
  const body=step.body;
  add(step.id,step.method,step.path,actorFor(step),body,tests);
 }
 // In some designs the same GET-A assertion contains a B postcondition. Bind it to an actual GET B.
 for(const check of pendingB)add(c.id+' B verification '+items.length,'GET','/api/users/me','B',undefined,[eq(check.label,check.expected)]);
 return {collection:{info:{name:'HW06 API-A '+c.id,schema:'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'},event:[{listen:'prerequest',script:{type:'text/javascript',exec:pre}}],item:items},mappings};
}
// Canonical collection uses variables; runner binds isolated actors before each folder.
const template={info:{name:'HW06 API-A — isolated folder execution',schema:'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'},event:[{listen:'prerequest',script:{type:'text/javascript',exec:pre}}],item:suite.map(c=>({name:c.id,item:collectionFor(c,{},true).collection.item}))};
await fs.mkdir('postman',{recursive:true});await fs.writeFile('postman/API-A.postman_collection.json',JSON.stringify(template,null,2)+'\n');
for(const c of cases) {
 const trace=[],consoleLines=[], startedAt=new Date().toISOString();
 try {
  const password='T!'+randomUUID()+'a1';secrets.add(password);
  const actors={};
  for(const [who,baseline] of [['A',initialA],['B',initialB]]) {
   const email=runId+'-'+c.id.toLowerCase()+'-'+who.toLowerCase()+'@example.test';
   await api('POST','/api/register',{name:baseline.name,email,password},null,trace);
   const login=await api('POST','/api/login',{email,password},null,trace);secrets.add(login.token);
   actors[who]={...login.user,email,token:login.token};
   await api('PUT','/api/users/me',baseline,login.token,trace);
  }
  const baselineA=await api('GET','/api/users/me',undefined,actors.A.token,trace),baselineB=await api('GET','/api/users/me',undefined,actors.B.token,trace);
  const payload=jwt.verify(actors.A.token,signingKey,{ignoreExpiration:true});
  const expiredToken=jwt.sign({...payload,iat:Math.floor(Date.now()/1000)-3600,exp:Math.floor(Date.now()/1000)-60},signingKey);secrets.add(expiredToken);
  const parts=actors.A.token.split('.');const badSignature=parts[0]+'.'+parts[1]+'.'+(parts[2][0]==='a'?'b':'a')+parts[2].slice(1);
  const badClaim=parts[0]+'.'+Buffer.from(JSON.stringify({...payload,sub:String(actors.B.id)})).toString('base64url')+'.'+parts[2];secrets.add(badClaim);secrets.add(badSignature);
  const ctx={'userB.id':actors.B.id,'userA.email':actors.A.email,'userA.password':password,'baselineA.phone':baselineA.phone,'baselineA.email':baselineA.email,baselineA:Object.fromEntries(['name','phone','shipping_address','email','role'].map(k=>[k,baselineA[k]])),baselineB:Object.fromEntries(['name','phone','shipping_address','email','role'].map(k=>[k,baselineB[k]]))};
  const {collection,mappings}=collectionFor(c,ctx);
  const nativeHtml=path.join(privateOutput,c.id+'.html');
  const summary=await new Promise((resolve,reject)=>{
   const emitter=newman.run({collection,envVar:Object.entries({baseUrl,studentId:'23120355','userB.id':String(actors.B.id),aToken:actors.A.token,bToken:actors.B.token,freshTokenA:actors.A.token,expiredToken,badSignature,badClaim}).map(([key,value])=>({key,value})),reporters:['htmlextra'],reporter:{htmlextra:{export:nativeHtml,skipSensitiveData:true,title:'HW06 '+c.id+' — credential-redacted native Newman report'}},timeoutRequest:10000},(err,res)=>err?reject(err):resolve(res));
   emitter.on('console',(_,args)=>{consoleLines.push(args.messages.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' '));});
  });
  const failures=summary.run.failures.map(f=>({source:f.source?.name,test:f.error?.test,message:f.error?.message}));
  const setupFailed=failures.some(f=>(f.test||'').startsWith('SETUP'));
  const assertions=summary.run.executions.flatMap(x=>(x.assertions||[]).map(a=>({request:x.item.name,name:a.assertion,passed:!a.error,error:a.error?.message}))); 
  const actual=summary.run.executions.map(x=>({name:x.item.name,method:x.request.method,url:x.request.url.toString(),studentId:x.request.headers.get('X-Student-Id'),status:x.response?.code,responseTime:x.response?.responseTime,body:cleanBody(x.response?.stream?.toString()||''),assertions:(x.assertions||[]).map(a=>({name:a.assertion,passed:!a.error,error:a.error?.message}))}));
  const noOracle=c.assertions.every(a=>a.expected===null), ambiguous=consoleLines.some(x=>x.includes('AUTH ATTRIBUTION INCONCLUSIVE'));
  const status=setupFailed?'Blocked':failures.length?'Fail':noOracle||ambiguous||c.readiness==='NEEDS_CLARIFICATION'?'Inconclusive':'Pass';
  const record={id:c.id,origin:c.origin,humanVerdict:c.human_review.verdict,readiness:c.readiness,status,startedAt,finishedAt:new Date().toISOString(),failures,assertions,trace:[...trace,...actual],assertionBindings:mappings,limitation:'Response shapes are observed adapters, not a normative schema. Credential-bearing fields are redacted. Human verdict is preserved separately.'};
  await fs.writeFile(path.join(output,c.id+'.json'),redact(record)+'\n');
  await fs.writeFile(path.join(output,c.id+'.console.txt'),redact(consoleLines.join('\n'))+'\n');
  await fs.writeFile(path.join(output,c.id+'.html'),redact(await fs.readFile(nativeHtml,'utf8')));
  result.push({id:c.id,status,origin:c.origin,humanVerdict:c.human_review.verdict,assertions:assertions.length,failedAssertions:failures.length});
  console.log(c.id,status,'assertions='+assertions.length,'failures='+failures.length);
 } catch(error) {
  const record={id:c.id,status:'Blocked',reason:redact(error.message),trace};await fs.writeFile(path.join(output,c.id+'.json'),redact(record)+'\n');result.push({id:c.id,status:'Blocked',reason:redact(error.message)});console.log(c.id,'Blocked',redact(error.message));
 }
}
const counts=Object.fromEntries(['Pass','Fail','Inconclusive','Blocked'].map(s=>[s,result.filter(r=>r.status===s).length]));
const report={runId,baseUrl,studentId:'23120355',scope:cases.map(c=>c.id),counts,cases:result,sourceRevision:'85af3ba875c88283615e22cb108f13e2fccaf0e9',caseCounting:'One canonical case ID, not request or assertion count.',isolation:'Fresh A/B per case; SUT unchanged.',credentialRedaction:true};
await fs.writeFile(path.join(output,'summary.json'),JSON.stringify(report,null,2)+'\n');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const html='<!doctype html><meta charset="utf-8"><title>HW06 API-A Newman results</title><style>body{font:16px system-ui;max-width:1100px;margin:40px auto}td,th{padding:8px;border:1px solid #ccc}table{border-collapse:collapse}</style><h1>API-A — actual Newman results</h1><p>'+escape(JSON.stringify(counts))+'</p><p>Observed execution; tokens/passwords redacted. Inconclusive is not Pass.</p><table><tr><th>Case</th><th>Result</th><th>Actual / response</th><th>Native report</th></tr>'+result.map(r=>'<tr><td>'+r.id+'</td><td>'+r.status+'</td><td><a href="'+r.id+'.json">request/response trace</a></td><td><a href="'+r.id+'.html">Newman HTML</a></td></tr>').join('')+'</table>';
await fs.writeFile(path.join(output,'index.html'),html);
await fs.writeFile('evidence/api-a/latest-run.json',JSON.stringify({runId,path:path.relative(root,output).replaceAll('\\','/'),counts,scope:report.scope},null,2)+'\n');
if(process.env.GITHUB_OUTPUT)await fs.appendFile(process.env.GITHUB_OUTPUT,'report_path='+path.relative(root,output).replaceAll('\\','/')+'\n');
console.log(JSON.stringify({output:path.relative(root,output),counts}));
if(counts.Fail||counts.Blocked)process.exitCode=1;

````

## .github/workflows/api-tests.yml

````text
name: API tests
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
jobs:
  api-a:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v7
        with:
          submodules: recursive
      - uses: actions/setup-node@v7
        with:
          node-version: '24'
          cache: npm
      - run: npm ci --ignore-scripts
      - run: npm run env:prepare
      - run: npm run env:install
      - run: npm run env:start
      - name: Run two verified passing cases
        id: tests
        run: node tools/run-api-a.mjs --ids A-003,A-004
      - name: Preserve actual results even when tests fail
        if: always()
        uses: actions/upload-artifact@v7
        with:
          name: newman-api-a-${{ github.run_id }}
          path: |
            ${{ steps.tests.outputs.report_path }}
            evidence/api-a/latest-run.json
          if-no-files-found: warn
      - if: always()
        run: npm run env:stop

````

## docs/api-a-execution.md

````text
# API-A — Cách chạy và đọc kết quả thật

Runner: `node tools/run-api-a.mjs --ids A-003,A-004` hoặc bỏ `--ids` để chạy toàn bộ 48 case hiện có. Backend cô lập phải sẵn sàng: `npm run env:start` sau khi prepare/install theo Giai đoạn 1.

Collection [Postman v2.1](../postman/API-A.postman_collection.json) được xuất với variables. Runner bind actor/token/baseline theo từng folder; không chạy cả collection bằng một environment chia sẻ rồi coi đó là cùng isolation. Có thể chạy riêng folder trên Postman CLI/Desktop sau khi chuẩn bị environment private tương ứng.

Mỗi case dùng A/B mới qua register/login thật; tất cả setup lẫn requests Newman có MSSV header. Actor của case role-injection không tái dùng ở case sau. Allowed control → GET kiểm chứng → restore baseline → attempt → GET hậu kiểm. Đây là cách triển khai isolation thay cho reset server sau mỗi case, giữ cùng SUT gốc. Cleanup dữ liệu disposable bằng reset runtime sau khi hoàn tất batch, không sửa source hay dùng role injection làm cleanup.

Newman thực thi collection, kiểm tra field values bằng adapter GET quan sát được. Các JSON field paths là binding thực thi, không được biến thành schema oracle. Các response thiếu oracle giữ Inconclusive; phần assertion có nguồn bị vi phạm vẫn có thể Fail. Lỗi fixture là Blocked. Human verdict vẫn độc lập với execution status.

Mỗi run có native reporter HTML từng case, pre-request console log MSSV, JSON trace từ actual Newman executions và HTML index. Trace bao gồm cả fixture calls; password/JWT/key được redacted trước khi xuất public. Native HTML được reporter tạo trong `.local`, redacted rồi copy public. Không gọi các JSON đã redacted là byte-for-byte packet capture.

CI tăng dần: run xanh đầu chỉ có A-003/A-004; run thứ hai thêm A-002 để có đúng một case fail thật. Run nhiều case về sau được ghi scope riêng. Không coi CI xanh hai case là full-suite pass.

Workflow dùng Node 24, recursive submodules, backend copy và upload report dù fail. Tham khảo chính thức: [checkout](https://github.com/actions/checkout), [setup-node](https://github.com/actions/setup-node), [upload-artifact](https://github.com/actions/upload-artifact). Các action versions đã đối chiếu README upstream khi cấu hình.

````

## bugs/API-A-001-phone-validation.md

````text
# API-A-001 — PUT profile lưu phone sai định dạng

Severity: Medium (data integrity). Status: reproduced on original SUT `85af3ba`. Source: FR-04, phone phải bắt đầu 0 và dài 10–11 chữ số. Case human-VALID: A-002.

## Tái hiện thật

1. Tạo user A/B riêng, login A với JWT hợp lệ. Mọi request có `X-Student-Id: 23120355`.
2. Xác minh allowed control lưu phone hợp lệ; restore baseline A có phone `0900000000` và GET kiểm tra.
3. PUT `/api/users/me` với name/address nominal và phone `099999999` (9 chữ số).
4. GET `/api/users/me` bằng token A để kiểm tra dữ liệu persisted.

Expected: phone sai không được chấp nhận lưu; không tự đặt exact response status vì API contract chưa quy định.

Actual: PUT trả HTTP 200 `{"message":"Profile updated"}`; GET trả phone `099999999`. Assertion A-002-AS1 fail. Hai case control A-003/A-004 cùng run đều pass. Không sửa SUT hoặc đổi expected để pass.

## Bằng chứng

- [Actual request/response trace](../evidence/api-a/runs/1796749499791-b1bb8112/A-002.json), credentials redacted.
- [Native Newman HTML](../evidence/api-a/runs/1796749499791-b1bb8112/A-002.html).
- [Summary: 2 pass, 1 fail](../evidence/api-a/runs/1796749499791-b1bb8112/summary.json).
- Screenshot dưới đây được chụp bằng Chrome từ native HTML report thực tế, không dựng ảnh. Đây không phải screenshot UI Postman Console.

![Actual Newman A-002 report](../evidence/api-a/runs/1796749499791-b1bb8112/A-002-report.png)

````

## evidence/api-a/runs/1796749499791-b1bb8112/summary.json

````text
{
  "runId": "1796749499791-b1bb8112",
  "baseUrl": "http://127.0.0.1:3000",
  "studentId": "23120355",
  "scope": [
    "A-003",
    "A-004",
    "A-002"
  ],
  "counts": {
    "Pass": 2,
    "Fail": 1,
    "Inconclusive": 0,
    "Blocked": 0
  },
  "cases": [
    {
      "id": "A-003",
      "status": "Pass",
      "origin": "AI",
      "humanVerdict": "VALID",
      "assertions": 3,
      "failedAssertions": 0
    },
    {
      "id": "A-004",
      "status": "Pass",
      "origin": "AI",
      "humanVerdict": "VALID",
      "assertions": 3,
      "failedAssertions": 0
    },
    {
      "id": "A-002",
      "status": "Fail",
      "origin": "AI",
      "humanVerdict": "VALID",
      "assertions": 3,
      "failedAssertions": 1
    }
  ],
  "sourceRevision": "85af3ba875c88283615e22cb108f13e2fccaf0e9",
  "caseCounting": "One canonical case ID, not request or assertion count.",
  "isolation": "Fresh A/B per case; SUT unchanged.",
  "credentialRedaction": true
}

````

## evidence/api-a/runs/1796749688863-ed2180f5/summary.json

````text
{
  "runId": "1796749688863-ed2180f5",
  "baseUrl": "http://127.0.0.1:3000",
  "studentId": "23120355",
  "scope": [
    "A-003",
    "A-004"
  ],
  "counts": {
    "Pass": 2,
    "Fail": 0,
    "Inconclusive": 0,
    "Blocked": 0
  },
  "cases": [
    {
      "id": "A-003",
      "status": "Pass",
      "origin": "AI",
      "humanVerdict": "VALID",
      "assertions": 3,
      "failedAssertions": 0
    },
    {
      "id": "A-004",
      "status": "Pass",
      "origin": "AI",
      "humanVerdict": "VALID",
      "assertions": 3,
      "failedAssertions": 0
    }
  ],
  "sourceRevision": "85af3ba875c88283615e22cb108f13e2fccaf0e9",
  "caseCounting": "One canonical case ID, not request or assertion count.",
  "isolation": "Fresh A/B per case; SUT unchanged.",
  "credentialRedaction": true
}

````

