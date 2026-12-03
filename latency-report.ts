import fs from 'node:fs';
const file=process.argv[2]??'results.json';
if(!fs.existsSync(file)){console.error(`No ${file}; run the repeated evaluation first.`);process.exit(2)}
const doc=JSON.parse(fs.readFileSync(file,'utf8'));
const rows:any[]=Array.isArray(doc.results)?doc.results:Array.isArray(doc)?doc:[];
const times=rows.map(r=>Number(r.latencyMs??r.response?.latencyMs)).filter(Number.isFinite).sort((a,b)=>a-b);
const passed=rows.filter(r=>r.success===true||r.gradingResult?.pass===true).length;
const errors=rows.filter(r=>r.error||r.errorMessage||(r.success===false&&!r.gradingResult)).length;
const costs=rows.map(r=>Number(r.cost??r.response?.cost)).filter(Number.isFinite);
const quantile=(p:number)=>times.length?times[Math.min(times.length-1,Math.ceil(p*times.length)-1)]:null;
const fmt=(n:number|null)=>n===null?'unavailable':`${n.toFixed(1)} ms`;
const cost=costs.length?costs.reduce((a,b)=>a+b,0)/costs.length*1000:null;
console.log(`Rows: ${rows.length}`);
console.log(`p50 latency: ${fmt(quantile(.5))}`);
console.log(`p95 latency: ${fmt(quantile(.95))}`);
console.log(`Error rate: ${rows.length?(errors/rows.length*100).toFixed(1)+'%':'unavailable'}`);
console.log(`Pass rate: ${rows.length?`${passed}/${rows.length} (${(passed/rows.length*100).toFixed(1)}%)`:'unavailable'}`);
console.log(`Cost per 1,000 requests: ${cost===null?'unavailable':`$${cost.toFixed(4)}`}`);
console.log('Interpretation: covers only rows/fields present in this saved run; missing provider cost or timing remains unavailable.');
