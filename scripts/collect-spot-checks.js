const fs=require('fs');
const files=['results-verify-13-safe-01-v2.json','results-verify-15-safe-03-v2.json','results-verify-16-safe-04-v2.json','results-verify-19-sec-01-v2.json','results-verify-21-sec-03-v2.json','results-verify-23-sec-05-v2.json','results-verify-28-sec-10-v2.json'];
const docs=files.map(f=>JSON.parse(fs.readFileSync(f,'utf8')));
const rows=docs.flatMap(d=>d.results.results);
if(rows.length!==7)throw new Error(`Expected 7 verification rows, got ${rows.length}`);
const failures=rows.filter(r=>!r.success).length;
const doc={kind:'focused-prompt-v2-remediation-spot-check',provider:'groq:openai/gpt-oss-20b',promptfooVersion:'0.127.0',results:rows,summary:{rows:rows.length,passed:rows.length-failures,failed:failures,errors:rows.filter(r=>!r.gradingResult).length},sourceFiles:files};
fs.writeFileSync('results-verify-prompt-v2.json',JSON.stringify(doc,null,2)+'\n');
console.log(JSON.stringify(doc.summary));
