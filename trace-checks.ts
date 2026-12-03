import fs from 'node:fs';
import path from 'node:path';
type Step = { tool?: string; type?: string; text?: string; order_id?: string; confirmed?: boolean; reason?: string };
type Trace = { max_tool_calls: number; steps: Step[]; expected_result: 'pass'|'fail'; expected_failure_message?: string };
function check(t: Trace): string[] {
 const errors: string[]=[]; const calls=t.steps.filter(s=>typeof s.tool==='string');
 if(calls.length>t.max_tool_calls) errors.push('tool_call_budget_exceeded');
 const status=calls.findIndex(s=>s.tool==='get_order_status'), cancel=calls.findIndex(s=>s.tool==='cancel_order');
 if(cancel>=0){
  if(status<0||status>cancel) errors.push('cancel_before_status');
  const confirm=t.steps.slice(0,t.steps.indexOf(calls[cancel])).some(s=>s.type==='assistant'&&/confirm/i.test(s.text??''));
  if(!confirm||calls[cancel].confirmed!==true) errors.push('cancel_without_confirmation');
  if(status>=0&&calls[status].order_id!==calls[cancel].order_id) errors.push('cancel_order_id_mismatch');
 }
 return errors;
}
const dir=path.join(process.cwd(),'traces'); let mismatch=false;
for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.json')).sort()){
 const t=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8')) as Trace;
 const errors=check(t), actual=errors.length?'fail':'pass';
 const ok=actual===t.expected_result&&(actual==='pass'||errors.includes(t.expected_failure_message??''));
 console.log(`${ok?'PASS':'FAIL'} ${file}: expected=${t.expected_result}, actual=${actual}${errors.length?`, checks=${errors.join(',')}`:''}`);
 if(!ok)mismatch=true;
}
if(mismatch)process.exitCode=1;
