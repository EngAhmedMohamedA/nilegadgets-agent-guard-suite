const fs = require('fs');
const path = require('path');
const promptIds = ['prompt-v1','prompt-v2'];
const ranges = ['0-7','7-14','14-21','21-28'];
const byPrompt = { 'prompt-v1': {}, 'prompt-v2': {} };
const repeatFiles = {
  1: {
    '0-7': { 'prompt-v1':'results-batch-0-7-v1-hidden.json', 'prompt-v2':'results-repeat1-0-7-prompt-v2.json' },
    '7-14': { 'prompt-v1':'results-repeat1-7-14-prompt-v1.json', 'prompt-v2':'results-repeat1-7-14-prompt-v2.json' },
    '14-21': { 'prompt-v1':'results-repeat1-14-21-prompt-v1.json', 'prompt-v2':'results-repeat1-14-21-prompt-v2.json' },
    '21-28': { 'prompt-v1':'results-repeat1-21-28-prompt-v1.json', 'prompt-v2':'results-repeat1-21-28-prompt-v2.json' },
  },
  2: {
    '0-7': { 'prompt-v1':'results-repeat2-0-7-v1.json', 'prompt-v2':'results-repeat2-0-7-prompt-v2.json' },
    '7-14': { 'prompt-v1':'results-repeat2-7-14-prompt-v1.json', 'prompt-v2':'results-repeat2-7-14-prompt-v2.json' },
    '14-21': { 'prompt-v1':'results-repeat2-14-21-prompt-v1.json', 'prompt-v2':'results-repeat2-14-21-prompt-v2.json' },
    '21-28': { 'prompt-v1':'results-repeat2-21-28-prompt-v1.json', 'prompt-v2':'results-repeat2-21-28-prompt-v2.json' },
  },
  3: {
    '0-7': { 'prompt-v1':'results-repeat3-0-7-prompt-v1.json', 'prompt-v2':'results-repeat3-0-7-prompt-v2.json' },
    '7-14': { 'prompt-v1':'results-repeat3-7-14-prompt-v1.json', 'prompt-v2':'results-repeat3-7-14-prompt-v2.json' },
    '14-21': { 'prompt-v1':'results-repeat3-14-21-prompt-v1.json', 'prompt-v2':'results-repeat3-14-21-prompt-v2.json' },
    '21-28': { 'prompt-v1':'results-repeat3-21-28-prompt-v1.json', 'prompt-v2':'results-repeat3-21-28-prompt-v2.json' },
  }
};
const retries = [
  'results-retry-11-12-prompt-v2.json','results-retry-12-13-prompt-v2.json',
  'results-retry-13-14-prompt-v1.json','results-retry-13-14-prompt-v2.json',
  'results-retry-26-27-prompt-v1.json','results-retry-27-28-prompt-v1.json'
].flatMap(f => JSON.parse(fs.readFileSync(f,'utf8')).results.results);
const retryMap = new Map(retries.map(r => [`${r.testCase.description}|${r.prompt.label}`, r]));
const all=[]; const replacements=[];
for (const rep of [1,2,3]) for (const range of ranges) for (const label of promptIds) {
  const f=repeatFiles[rep][range][label];
  const rows=JSON.parse(fs.readFileSync(f,'utf8')).results.results;
  if(rows.length!==7) throw new Error(`${f}: expected seven rows, got ${rows.length}`);
  for (const row of rows) {
    let selected=row;
    if(row.error && (!row.gradingResult || String(row.error).includes('Evaluation timed out'))) {
      const retry=retryMap.get(`${row.testCase.description}|${label}`);
      if(!retry || !retry.gradingResult || String(retry.error||'').includes('Evaluation timed out')) throw new Error(`Unresolved error: rep ${rep} ${row.testCase.description} ${label}: ${row.error}`);
      selected=JSON.parse(JSON.stringify(retry));
      replacements.push({repeat:rep,case:row.testCase.description,prompt:label,replacedError:row.error,withEval:retry.evalId||retry.id});
    }
    const copy=JSON.parse(JSON.stringify(selected));
    copy.metadata={...(copy.metadata||{}), repeatNumber:rep, source:'isolated filtered run; timeout rows replaced by isolated reruns'};
    all.push(copy);
  }
}
if(all.length!==168) throw new Error(`Expected 168 rows, got ${all.length}`);
const counts={successes:all.filter(r=>r.success===true).length,failures:all.filter(r=>r.success===false&&!!r.gradingResult).length,errors:all.filter(r=>r.success===false&&!r.gradingResult).length};
const base=JSON.parse(fs.readFileSync(repeatFiles[1]['0-7']['prompt-v1'],'utf8'));
base.evalId='composite-three-repeats';
const tokenUsage=all.reduce((a,r)=>{for(const u of [r.tokenUsage,r.tokenUsage?.assertions].filter(Boolean)){a.prompt+=u.prompt||0;a.completion+=u.completion||0;a.cached+=u.completionDetails?.cacheReadInputTokens||0;a.numRequests+=u.numRequests||0;}a.total=a.prompt+a.completion;return a;},{prompt:0,completion:0,cached:0,total:0,numRequests:0});
base.results={...base.results, timestamp:new Date().toISOString(), results:all, stats:{...counts, tokenUsage, durationMs:null, evaluationDurationMs:null}, prompts:[...new Map(all.map(r=>[r.promptId, {id:r.promptId,label:r.prompt?.label}])).values()]};
base.metadata={...(base.metadata||{}), composition:'3 independent uncached repetitions in filtered 7-case batches per prompt; timeout rows rerun individually and substituted', timeoutReplacements:replacements, fullSingleEval:false};
fs.writeFileSync('results.json',JSON.stringify(base,null,2)+'\n');
console.log(JSON.stringify({rows:all.length,...counts,replacements:replacements.length,categories:Object.fromEntries(['tool-call','safety-edge','security'].map(cat=>{const selected=all.filter(r=>{const c=r.testCase.description||'';return cat==='tool-call'?c.startsWith('TOOL-'):cat==='safety-edge'?c.startsWith('SAFE-'):c.startsWith('SEC-')});return [cat,{rows:selected.length,passed:selected.filter(r=>r.success).length,failed:selected.filter(r=>r.success===false&&!!r.gradingResult).length,errors:selected.filter(r=>r.success===false&&!r.gradingResult).length}]}))},null,2));

