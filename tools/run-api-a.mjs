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
  const privatePostman=path.join(root,'.local/api-a-postman',runId);await fs.mkdir(privatePostman,{recursive:true});
  const privateValues={baseUrl,studentId:'23120355','userB.id':String(actors.B.id),aToken:actors.A.token,bToken:actors.B.token,freshTokenA:actors.A.token,expiredToken,badSignature,badClaim};
  await fs.writeFile(path.join(privatePostman,c.id+'.collection.json'),JSON.stringify(collection,null,2)+'\n');
  await fs.writeFile(path.join(privatePostman,c.id+'.environment.json'),JSON.stringify({name:'HW06 private '+c.id,values:Object.entries(privateValues).map(([key,value])=>({key,value,enabled:true}))},null,2)+'\n');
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
