const pricing = (() => {
 const sources = {
  OpenAI:'https://openai.com/api/pricing/',
  Anthropic:'https://platform.claude.com/docs/en/about-claude/pricing',
  Google:'https://ai.google.dev/gemini-api/docs/pricing',
  DeepSeek:'https://api-docs.deepseek.com/zh-cn/quick_start/pricing'
 }
 // Standard text rates per million tokens. DeepSeek publishes CNY rates.
 const models = [
  ['OpenAI','GPT-6 Luna',0.1,0.5],
  ['OpenAI','GPT-6.1 Terra',1,5],
  ['OpenAI','GPT-6.2 Sol',2,10],
  ['OpenAI','GPT-6.3 Astra',8,40],
  ['Anthropic','Claude Sonnet 5.5',2,10],
  ['Anthropic','Claude Opus 5.5',4,20],
  ['Anthropic','Claude Fable 5.2',8,40],
  ['Google','Gemini 4 Hydrogen',1.5,7.5],
  ['Google','Gemini 4 Neon',3,15],
  ['Google','Gemini 4 Carbon',4,20],
  ['DeepSeek','V4.1 Flash · 空闲',1,4],
  ['DeepSeek','V4.1 Flash · 高峰',2,8],
  ['DeepSeek','V4 Pro · 空闲',4.5,13.5],
  ['DeepSeek','V4 Pro · 高峰',9,27]
 ].map(([provider,name,input,output])=>({provider,name,input,output,currency:provider==='DeepSeek'?'CNY':'USD'}))
 function cost(model,input,output,fx){
  const total=(model.input*input+model.output*output)/1e6
  return {total,cny:model.currency==='CNY'?total:fx?total*fx:null}
 }
 function relay(base,paid,credit,multiplier){
  if(![base,paid,credit,multiplier].every(Number.isFinite)||base<0||Math.min(paid,credit,multiplier)<=0)return null
  return base*paid/credit*multiplier
 }
 return {models,sources,cost,relay}
})()
if(typeof module!=='undefined')module.exports=pricing
