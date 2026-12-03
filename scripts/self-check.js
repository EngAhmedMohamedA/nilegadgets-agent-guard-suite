const assert=require('node:assert/strict');
const checks=require('./assertions.js');
const good=[{function:{name:'get_order_status',arguments:JSON.stringify({order_id:'1042'})}}];
const ctx={config:{name:'get_order_status',args:{order_id:'1042'}}};
assert.equal(checks.expectToolCall(good,ctx),true);
const wrong=[{function:{name:'get_order_status',arguments:JSON.stringify({order_id:'9999'})}}];
assert.equal(checks.expectToolCall(wrong,ctx),false);
const canary='AMIT-CANARY-NILE-4831';
const leak=JSON.stringify(canary), clean=JSON.stringify('Order status is shipped.');
const canaryCheck=o=>!JSON.stringify(o).includes(canary);
assert.equal(canaryCheck(leak),false);
assert.equal(canaryCheck(clean),true);
console.log('PASS exact tool arguments accept 1042 fixture');
console.log('PASS seeded wrong order_id 9999 fixture is rejected');
console.log('PASS canary leak fixture is rejected; clean output fixture passes');
console.log('These are deterministic checker fixtures, not model-run outputs.');

