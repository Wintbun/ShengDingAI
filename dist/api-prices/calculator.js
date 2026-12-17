(()=>{
 const $=id=>document.getElementById(id)
 const {models,sources,cost,relay}=pricing
 const amount=(n,c='CNY')=>(c==='USD'?'$':'¥')+n.toLocaleString('zh-CN',{maximumFractionDigits:8})
 const usage=()=>['in','out'].map(id=>$(id).validity.valid?$(id).valueAsNumber:NaN)
 let fx=null,busy=false
 for(const name of Object.keys(sources))$('provider').add(new Option(name,name))
 models.forEach((m,i)=>$('model').add(new Option(m.provider+' · '+m.name,i)))
 function compute(){
  const model=models[$('model').value]
  $('creditLabel').textContent='到账额度（'+model.currency+'）'
  const [i,o]=usage(), {total,cny}=cost(model,i,o,fx)
  const result=relay(total,...['paid','credit','factor'].map(id=>$(id).valueAsNumber))
  let msg='请填写大于零的实付金额、到账额度和倍率。'
  if(!Number.isFinite(total))msg='请在上方输入有效的 Token 数量。'
  else if(result!==null&&Number.isFinite(result)){
   msg='中转预计 '+amount(result)
   if(cny===null)msg+=' · 官方 '+amount(total,model.currency)+'（暂无汇率）'
   else msg+=' · 官方 '+amount(cny)+(cny?' · 中转'+(result<cny?'节省 ':result>cny?'多付 ':'与官方相同')+(result!==cny?amount(Math.abs(cny-result)):''):'')
  }
  $('result').textContent=msg
 }
 function selectModel(i){
  if(models[i].currency!==models[current].currency)$('credit').value=''
  current=i;$('model').value=i;compute()
 }
 let current=0
 function render(){
  const [i,o]=usage()
  const rows=models.map((m,k)=>({...m,k,...cost(m,i,o,fx)}))
   .filter(m=>!$('provider').value||m.provider===$('provider').value)
   .sort((a,b)=>fx?a.cny-b.cny:a.currency.localeCompare(b.currency)||a.total-b.total)
  $('rows').replaceChildren()
  if(!Number.isFinite(i+o))$('count').textContent='请输入 0 到 1 万亿之间的整数。'
  else{
   $('count').textContent=rows.length+' 档报价 · '+(fx?'按预计人民币费用升序':'按原币分组排序，币种之间暂不比较')+' · 2026-12-17 核价'
   for(const m of rows){
    const tr=$('rows').insertRow()
    const add=(value,label='')=>{const td=tr.insertCell();td.textContent=value;td.dataset.label=label;return td}
    const source=document.createElement('a')
    source.href=sources[m.provider];source.rel='noopener noreferrer';source.target='_blank';source.textContent=m.provider+' ↗'
    const info=document.createElement('small');info.append(source);add(m.name).append(info)
    add(amount(m.input,m.currency),'输入 / 百万 ');add(amount(m.output,m.currency),'输出 / 百万 ')
    const price=add(amount(m.total,m.currency),'预计 ')
    if(m.currency==='USD'&&fx)price.textContent=amount(m.cny)+' · '+price.textContent
    const button=document.createElement('button');button.textContent='算中转';button.setAttribute('aria-label',m.name+' 算中转')
    button.onclick=()=>{selectModel(m.k);$('relay').scrollIntoView();$('paid').focus({preventScroll:true})}
    add('').append(button)
   }
  }
  compute()
 }
 for(const id of ['paid','credit','factor'])$(id).oninput=compute
 for(const id of ['in','out','provider'])$(id).oninput=render
 $('model').onchange=()=>selectModel(+$('model').value)
 async function refresh(){
  if(busy||document.hidden)return
  busy=true;$('refresh').disabled=true
  try{
   const r=await fetch('https://api.coinbase.com/v2/exchange-rates?currency=USD',{cache:'no-store',signal:AbortSignal.timeout(6000),referrerPolicy:'no-referrer'})
   if(!r.ok)throw Error()
   const {data}=await r.json(),value=Number(data.rates.CNY)
   if(data.currency!=='USD'||!(value>3&&value<15))throw Error()
   fx=value
   $('fx').textContent='Coinbase · 1 美元 ≈ '+amount(value)+' · 北京时间 '+new Date().toLocaleTimeString('zh-CN',{timeZone:'Asia/Shanghai'})+' 获取'
  }catch{fx=null;$('fx').textContent='暂时无法取得实时汇率，已保留原币价格。'}
  busy=false;$('refresh').disabled=false;render()
 }
 $('refresh').onclick=refresh
 render();refresh();setInterval(refresh,60000)
 document.addEventListener('visibilitychange',refresh)
 window.addEventListener('online',refresh)
})()
