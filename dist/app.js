const $=id=>document.getElementById(id),paths={heart:'M20 5c-2-2-6-2-8 1C10 3 6 3 4 5c-5 5 0 10 8 16 8-6 13-11 8-16Z',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6',plus:'M12 5v14M5 12h14',ok:'m4 12 5 5L20 6'}
const icon=(k,fill=false)=>`<svg viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
let fav=[],chosen=[],mode=0,cat=({openai:'ChatGPT',claude:'Claude',gemini:'Gemini',grok:'Grok',mail:'邮箱',sms:'接码',other:'其他'})[location.hash.slice(1)]||'全部',fx=null,plans={},list=[]
try{fav=JSON.parse(localStorage.favs||'[]')}catch{}
const logo=d=>d[0]=='heygen'?'<span class="hey">H</span>':`<img alt="" src="${d[0]}.svg">`
const val=p=>p[1]??(p[2]?p[2]/12:p[3]),sym=d=>d[7]?'¥':'$',num=x=>+x.toFixed(2)
const cny=(d,p)=>!d[7]&&val(p)&&!fx?null:num(val(p)*(d[7]?1:fx)),fee=(d,p)=>!val(p)?'免费':(p[3]?'约 ':'')+sym(d)+num(val(p))+(p[1]?'/月':'/月 · 年付')
const url=d=>'https://'+d[5],source=d=>d[7]?'https://apps.apple.com/cn/app/id'+d[7]:url(d)
const link=(u,t,c='',rel='noopener noreferrer')=>`<a href="${u}" target="_blank" rel="${rel}" class="${c}">${t}</a>`
const referral=d=>{try{const u=new URL(referrals[d[0]]);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}}
const go=d=>referral(d)?link(referral(d),'官网 · 推广','primary','sponsored nofollow noopener noreferrer'):link(url(d),'访问官网','primary')
let activeDialog=null
function show(s,refresh=null){activeDialog=refresh;$('bodybox').innerHTML=s;if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0}
function readPlatform(){
 const p=new URL(location.href).searchParams.get('platform')
 return Object.values(directGoods).slice(0,7).includes(p)?p:null
}
cat=readPlatform()||cat
function chooseCategory(c){
 const url=new URL(location.href)
 url.searchParams.delete('type')
 if(c==='全部')url.searchParams.delete('platform')
 else url.searchParams.set('platform',c)
 if(Object.hasOwn(directGoods,url.hash.slice(1)))url.hash=''
 if(url.href!==location.href)history.pushState(null,'',url)
 cat=c;render()
}
window.addEventListener('popstate',()=>{cat=readPlatform()||directGoods[location.hash.slice(1)]||'全部';mode=0;render()})
function home(i){$('onlyStock').checked=false;mode=i;cat='全部';$('query').value='';$('budget').selectedIndex=$('sort').selectedIndex=0;chooseCategory('全部')}
function toggle(a,x){a.includes(x)?a.splice(a.indexOf(x),1):a.push(x)}
function save(i){toggle(fav,items[i][0]);try{localStorage.favs=JSON.stringify(fav)}catch{}render()}
function pick(i){if(!chosen.includes(i)&&chosen.length>=3)return show('<h2>最多同时对比 3 款</h2><p>请先移除一款工具。</p>'+chosen.map(j=>`<div class="row">${items[j][1]}<button class="secondary" onclick="pick(${j});modal.close()">移除</button></div>`).join(''));if(!chosen.includes(i))plans[i]=list.find(r=>r.i===i)?.k||0;toggle(chosen,i);render()}
const cardCache=new Map()
function render(){
$('count').textContent=fav.length||'';$('rate').textContent=rateLabel()
document.querySelectorAll('nav button,#saved').forEach((e,i)=>e.classList.toggle('on',i===(mode===2?3:mode)))
if(!$('cats').childElementCount)$('cats').innerHTML=['全部',...Object.values(directGoods).slice(0,7)].map(c=>`<button class="${cat===c?'on':''}" onclick="chooseCategory('${c}')">${marketIcon(c)}${c}</button>`).join('')
for(const btn of $('cats').children)if(btn.classList.contains('on')!==(btn.textContent===cat))btn.classList.toggle('on')
let q=$('query').value.trim().toLowerCase()
list=[]
items.forEach((d,i)=>{
if(mode===2&&!fav.includes(d[0])||cat!='全部'&&d[8]!==cat)return
let k=d[4].findIndex(p=>(+$('budget').value===9999||(cny(d,p)??Infinity)<=+$('budget').value)&&(mode!==1||!val(p))&&[...d.slice(0,4),p[0]].join(' ').toLowerCase().includes(q))
if(k>=0)list.push({i,d,k,p:d[4][k],price:cny(d,d[4][k])})})
if(+$('sort').value)list.sort((a,b)=>a.price===null||b.price===null?(a.price===null)-(b.price===null):(a.price-b.price)*$('sort').value)
$('heading').innerHTML=['官方套餐','免费专区','我的收藏'][mode]+'<small>'+list.length+' 款</small>'
const cardKey=JSON.stringify([list.map(x=>[x.i,x.k,x.price]),chosen,fav]);if($('cards').dataset.key!==cardKey){$('cards').dataset.key=cardKey;if(cardCache.has(cardKey))$('cards').replaceChildren(...cardCache.get(cardKey));else{$('cards').innerHTML=list.map(({d,i,k,p,price})=>{
let f=fav.includes(d[0]),c=chosen.includes(i)
return `<article><div class="row"><h3>${logo(d)}<a href="${d[0]==='openai'?'chatgpt':d[0]}/index.html">${d[1]}</a></h3><button aria-label="${f?'取消收藏':'收藏'} ${d[1]}" class="heart ${f?'on':''}" onclick="save(${i})">${icon('heart',f)}</button></div><p>${d[3]}</p><div class="row"><div class="price">${price===null?fee(d,p):price?(d[7]?'':'≈ ')+'¥'+price+'<small>/ 月</small>':'免费'}</div><span class="tag">${p[0]}</span></div><div class="meta">${d[7]?'国区 iOS':'海外官网'} · ${price===null?'暂未换算':!price?'基础功能免费':!d[7]?fee(d,p):p[1]?'连续包月':'年付 ¥'+p[2]+'，按月折算'}</div><div class="actions"><button class="check ${c?'on':''}" onclick="pick(${i})">${icon(c?'ok':'plus')}${c?'已加入对比':'加入对比'}</button>${channel(d)}<button class="secondary" onclick="detail(${i})">查看套餐</button></div></article>`}).join('')||`<div class="empty">${mode===2&&!fav.length?'点击工具右上角的爱心即可收藏':'没有符合条件的工具'}<br><button class="secondary" onclick="home(0)">查看全部工具</button></div>`
cardCache.set(cardKey,[...$('cards').children]);if(cardCache.size>10)cardCache.delete(cardCache.keys().next().value)}}
$('tray').hidden=!chosen.length;$('tray').innerHTML=`已选 ${chosen.length} / 3 <button onclick="chosen=[];render()">清空</button><button class="primary" onclick="compare()">${chosen.length===1?'查看已选':'开始对比'}</button>`
const direct=mode===0
 document.body.classList.toggle('officialOnly',!direct)
$('directPanel').hidden=!direct
const hide=direct&&!list.length
$('cards').style.display=hide?'none':''
$('heading').parentElement.hidden=hide
$('heading').parentElement.style.display=hide?'none':''
window.__radarRender?.({cat:direct?cat:'全部',q,sort:+$('sort').value,budget:+$('budget').value})
}
function channel(d){
const key=d[0]==='perplexity'?'other':directGoods[d[0]]?d[0]:null
return key?'<a class="buyEntry" href="/channels/#'+key+'">购买渠道</a>':''
}
function detail(i){let d=items[i];show(`<h3>${logo(d)}<a href="${d[0]==='openai'?'chatgpt':d[0]}/index.html">${d[1]}</a></h3><p>${d[6]}</p>`+d[4].map(p=>`<div class="row"><strong style="font-size:17px">${p[0]}</strong><div>${fee(d,p)}${p[2]?'<br>年付 '+sym(d)+p[2]+(p[1]?' · 每年省 '+sym(d)+(12*p[1]-p[2]):''):''}<br><small>${cny(d,p)===null?'暂无人民币汇率':val(p)?'月均约 ¥'+cny(d,p):'用量以官网为准'}</small></div></div>`).join('')+`<p class="meta">${d[7]?'中国大陆 iOS 内购价，付费月价为连续包月价。':'海外参考价，各地税费和服务范围可能不同。'}${referral(d)?'「官网 · 推广」为推广链接，经此订阅本站可能获得佣金，不影响你的价格，也不参与报价排序。':''}</p><div class="row">${link(source(d),'核对价格来源')}${go(d)}</div>${channel(d)?'<div class="row"><small>第三方商家 · 非官方</small>'+channel(d)+'</div>':''}${d[7]?'':'<small>'+rateLabel()+'</small>'}`,()=>detail(i))}
function compare(){let data=chosen.map(i=>items[i]),ps=chosen.map((i,j)=>data[j][4][plans[i]]),row=(name,fn)=>'<tr><th>'+name+'</th>'+data.map((d,j)=>'<td>'+fn(d,ps[j],j,chosen[j])+'</td>').join('')+'</tr>'
show('<h2>套餐对比</h2><div class="scroll"><table>'+row('工具',d=>d[1])+row('套餐',(d,p,j,i)=>`<select aria-label="${d[1]}套餐" onchange="plans[${i}]=+this.value;compare()">${d[4].map((x,k)=>`<option value="${k}" ${x===p?'selected':''}>${x[0]}</option>`).join('')}</select>`)+row('月均',(d,p)=>cny(d,p)===null?fee(d,p):'¥'+cny(d,p))+row('原价',fee)+row('年付',(d,p)=>p[2]?sym(d)+p[2]:'未收录')+row('用途',d=>d[2])+row('操作',(d,p,j,i)=>link(source(d),'核价')+`<br><button onclick="pick(${i});chosen.length?compare():modal.close()">移除</button>`)+'</table></div><p>'+(data.some((d,j)=>cny(d,ps[j])===null)?'暂无汇率，无法合计人民币金额':'全部订阅月均约 ¥'+num(data.reduce((s,d,j)=>s+cny(d,ps[j]),0)))+'</p><small>年付需一次支付全年费用。月付套餐按月价计算，切换套餐可重新估算。</small><p class="meta">'+rateLabel()+'</p>',compare)}

let quote=null,updating=false,attempted=false
const liveUrl='https://api.coinbase.com/v2/exchange-rates?currency=USD'
const dailyUrl='https://api.frankfurter.dev/v1/latest?base=USD&symbols=CNY'
const displayTime=ms=>new Date(ms).toLocaleTimeString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false})
const validFx=x=>Number.isFinite(x)&&x>=3&&x<=15
function rateLabel(){
 if(!fx)return updating||!attempted?'正在获取汇率…':'汇率不可用 · 重试'
 const label=quote.daily?'日参考价 '+quote.daily:(quote.cached?'缓存 ':'获取 ')+displayTime(quote.at)
 return '$1 ≈ ¥'+fx.toFixed(5)+' · '+label
}
function info(){
 const provider=quote?.daily?link(dailyUrl,'Frankfurter 日参考价'):link(liveUrl,'Coinbase USD/CNY')
 show(`<h2>汇率与价格说明</h2><p>${rateLabel()}</p><button class="primary" onclick="refreshFx()" ${updating?'disabled':''}>${updating?'正在刷新…':'刷新汇率'}</button>
 <p>${provider} · 页面打开时获取，停留期间每分钟刷新。时间为北京时间，获取时间不代表市场成交时间。</p>
 <p>主接口不可用时，优先使用 15 分钟内的缓存，其次使用标明日期的日参考价。没有有效汇率时保留美元原价，人民币预算筛选不含未换算的付费套餐。</p>
 <p>实际扣款以发卡行或支付平台结算为准。汇率与收藏保存在本机，查询汇率时不发送收藏信息。</p><p>海外官方套餐于 2026 年 12 月 23 日人工核对，国内套餐核对日期见各详情页。默认展示代表套餐，预算筛选展示符合条件的首个收录套餐。月均价按原币换算，年卡除以 12，不含额外税费。</p><p>本站不代充、不收款。标有「推广」的链接可能产生佣金，不影响你的购买价格，报价排名不售卖、不受佣金影响。购买前请确认所在地区支持情况与自动续费条件。</p>`,info)}
function guide(){show('<h2>省钱指南</h2><b>偶尔写作或整理资料</b><p>先用腾讯元宝整理材料，或用 DeepSeek 推理。遇到用量限制再考虑订阅。不要向公共工具上传敏感文件。</p><b>短期项目选月付还是年付？</b><p>Claude Pro 用 10 个月和年付同为 200 美元。只用一学期可按月订阅，项目结束前检查续费日期。</p><b>只用一个月也要留意续费</b><p>豆包标准版连续包月比单月便宜 12 元，但多续一次会多付 68 元。记得在原支付渠道管理订阅。</p><button class="primary" onclick="modal.close();home(1)">看看免费工具</button>')}
let frame;$('query').oninput=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(render)}
$('budget').onchange=$('sort').onchange=render
document.onkeydown=e=>{if(e.key==='/'&&!$('modal').open&&document.activeElement!==$('query')){e.preventDefault();$('query').focus()}}

function cachedFx(){
 try{
  const x=JSON.parse(localStorage.getItem('usdCnyV1'))
  if(validFx(x?.value)&&Number.isFinite(x.at)&&Date.now()>=x.at&&Date.now()-x.at<900000)return {...x,cached:true}
 }catch{}
 return null
}
async function getFx(url){
 const control=new AbortController(),timer=setTimeout(()=>control.abort(),5000)
 try{
  const response=await fetch(url,{signal:control.signal,cache:'no-store',referrerPolicy:'no-referrer',credentials:'omit'})
  if(!response.ok)throw Error('rate')
  return await response.json()
 }finally{clearTimeout(timer)}
}
async function refreshFx(){
 if(updating)return
 updating=true
 if($('modal').open&&activeDialog===info)info()
 let next=null
 try{
  const {data}=await getFx(liveUrl)
  const value=Number(data.rates.CNY)
  if(data.currency!=='USD'||!validFx(value))throw Error('USD/CNY')
  next={value,at:Date.now()}
  try{localStorage.setItem('usdCnyV1',JSON.stringify(next))}catch{}
 }catch{
  next=cachedFx()
  if(!next)try{
   const {base,date,rates}=await getFx(dailyUrl)
   const age=Date.now()-Date.parse(date+'T00:00:00Z')
   if(base==='USD'&&validFx(rates.CNY)&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&age>=0&&age<7*86400000)next={value:rates.CNY,daily:date}
  }catch{}
 }
 attempted=true;updating=false;quote=next;fx=quote?.value??null
 render()
 if($('modal').open&&activeDialog){
  const top=$('modal').scrollTop
  activeDialog()
  $('modal').scrollTop=top
 }
}
quote=cachedFx();fx=quote?.value??null
render()
refreshFx()
setInterval(()=>{if(!document.hidden)refreshFx()},60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshFx()})
window.addEventListener('online',refreshFx)
