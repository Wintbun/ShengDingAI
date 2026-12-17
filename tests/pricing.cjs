const assert=require('node:assert/strict')
const {models,sources,cost,relay}=require('../dist/api-prices/pricing.js')
for(const m of models){
 assert(sources[m.provider].startsWith('https://'))
 assert.equal(cost(m,0,0,7).cny,0)
 assert.equal(cost(m,1e6,1e6,7).total,m.input+m.output)
}
const usd={input:2,output:10,currency:'USD'}
assert.deepEqual(cost(usd,1e6,2e5,7),{total:4,cny:28})
assert.equal(cost(usd,1e6,0,null).cny,null)
assert.equal(cost({...usd,currency:'CNY'},1e6,0,null).cny,2)
assert(Math.abs(relay(4,60,10,0.8)-19.2)<1e-8)
assert.equal(relay(4,60,0,1),null)
assert.equal(relay(4,60,10,-1),null)
console.log('Pricing checks passed')
