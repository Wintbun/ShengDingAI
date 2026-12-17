function marketIcon(cat){
 const img={ChatGPT:'openai',Claude:'claude',Grok:'grok'}[cat]
 if(img)return '<img alt="" width="19" height="19" src="/'+img+'.svg">'
 const path={'全部':'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5','其他':'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','邮箱':'M2 5h20v14H2zM2 5l10 8L22 5','接码':'M5 18 2 21l1-6A9 9 0 1 1 5 18M8 11h1m3 0h1m3 0h1',Gemini:'M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1'}[cat]
 return '<svg aria-hidden="true" viewBox="0 0 24 24" '+(cat==='Gemini'?'fill="#4483ee"':'stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"')+'><path d="'+path+'"/></svg>'
}
;(()=>{
 const id=x=>document.getElementById(x), root=id('directResults'),stock=id('onlyStock')
 const names={S686646:'XIAOQING',S569657:'KOTORI',S294441:'MDLCARD'}
 const shop=g=>g.store||names[g.shop]||g.shop
 const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const price=g=>'¥'+g.price.toFixed(2),key=g=>[g.category,g.label,g.spec].join(' / ')
 const avail=g=>g.out?2:g.qty==null?1:0
 const rank=(a,b)=>avail(a)-avail(b)||a.price-b.price
 const group=(all,fn)=>{
  const m=new Map()
  all.forEach(g=>{const k=fn(g);if(!m.has(k))m.set(k,[]);m.get(k).push(g)})
  return [...m.values()].map(gs=>gs.sort(rank))
 }
 let view=0,opened='',last=[],history={}
 try{history=JSON.parse(localStorage.aibijTrends||'{}')||{}}catch{}
 function observe(d){
  const bucket=Math.floor(d.at/3600000)
  for(const gs of group(d.goods,key)){
   const g=gs[0]
   if(avail(g))continue
   const k=key(g)
   const points=Array.isArray(history[k])?history[k].filter(x=>Array.isArray(x)&&x[0]>bucket-168&&x[0]<bucket&&Number.isFinite(x[1])):[]
   history[k]=[...points,[bucket,g.price]]
  }
  try{localStorage.aibijTrends=JSON.stringify(history)}catch{}
 }
 function trend(g){
  const pts=history[key(g)]
  if(!pts||pts.length<2||avail(g))return '<small>记录不足</small>'
  const nums=pts.map(x=>x[1]),lo=Math.min(...nums),span=Math.max(...nums)-lo
  const points=pts.map(([hour,v])=>[2+90*(hour-pts[0][0])/(pts.at(-1)[0]-pts[0][0]),span?25-20*(v-lo)/span:15])
  const pct=100*(nums.at(-1)/nums[0]-1)
  return '<div class="spark"><svg viewBox="0 0 96 30" role="img" aria-label="本机记录的最低价变化"><polyline fill="none" stroke="currentColor" stroke-width="2" points="'+points.join(' ')+'"/><circle r="3" cx="92" cy="'+points.at(-1)[1]+'" fill="currentColor"/></svg>'+(pct?(pct>0?'↑':'↓')+Math.abs(pct).toFixed(1)+'%':'持平')+'</div>'
 }
 function details(gs){
  return gs.map(g=>'<div class="merchant"><div>'+esc(g.name)+'<small>'+esc(shop(g))+' · '+esc(g.no)+' · '+(g.out?'缺货':g.qty===null?'库存未披露':'库存 '+Number(g.qty))+(g.limit>1?' · 数量限制 '+Number(g.limit)+' 件':'')+'</small></div><b>'+price(g)+'</b><a href="https://www.16688.com.cn/goods/'+esc(g.no)+'" target="_blank" rel="noopener noreferrer nofollow">查看商品 ↗</a></div>').join('')
 }
 const quick=root.querySelector(".quickList")
 let activePanel,observed,activeData,activeKey,pageSize=30,lastFilter='',cache=new Map()
 const clock=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',hour12:false,hour:'2-digit',minute:'2-digit',second:'2-digit'})
 function draw(d,s,busy,number){
  last=[d,s,busy,number]
  const facet=window.drawServiceFilters?.(d,s,number,()=>draw(...last))||''
  if(!d){cache.clear();activeKey=null;root.onclick=null;if(busy&&quick&&!number&&view===0&&!stock.checked&&s.budget===9999){
     if(root.firstChild!==quick)root.replaceChildren(quick)
     for(const row of quick.children)row.hidden=(s.cat!=='全部'&&row.dataset.cat!==s.cat)||!row.textContent.toLowerCase().includes(s.q)
     if(!quick.querySelector('div:not([hidden])'))root.textContent='正在核对店铺…'
     return
   }root.textContent=busy?'正在查询 16688…':'报价暂不可用，请稍后刷新。';return}
  if(d!==activeData){cache.clear();activeKey=null;activeData=d;root.replaceChildren()}
  const filter=JSON.stringify([s,view,stock.checked,number,facet])
  if(filter!==lastFilter){pageSize=30;opened='';lastFilter=filter}
  const token=filter+':'+pageSize
  if(token===activeKey)return
  activeKey=token
  const saved=cache.get(token)
  if(saved){if(activePanel!==saved.node){if(activePanel)activePanel.hidden=true;saved.node.hidden=false;activePanel=saved.node}root.onclick=saved.click;id('directStatus').textContent=saved.status;return}
  if(!number&&d.checked===d.total&&observed!==d){observed=d;observe(d)}
  const stamp=clock.format(d.at)
  const offers=d.goods.filter(g=>(!facet||(g.facet||g.label)===facet)&&(s.cat==='全部'||g.category===s.cat)&&(!stock.checked||!avail(g))&&(s.budget===9999||g.price<=s.budget)&&(!s.q||[g.category,g.label,g.spec,g.no,g.shop,shop(g),g.name].join(' ').toLowerCase().includes(s.q)))
  const groups=group(offers,view===0?key:view===1?g=>g.no:g=>g.shop)
  if(!s.sort&&view!==2){const order=['ChatGPT','Claude','Gemini','Grok','邮箱','接码','其他'];groups.sort(([a],[b])=>order.indexOf(a.category)-order.indexOf(b.category)||avail(a)-avail(b)||a.price-b.price)}
  if(s.sort)groups.sort((a,b)=>(a[0].price-b[0].price)*s.sort)
  id('directStatus').textContent='更新于 '+stamp+' · '+group(offers,key).length+' 种商品 · '+offers.length+' 条报价 · '+new Set(offers.map(g=>g.shop)).size+' 家匹配商家 · '+(number?'商品编号直查':'已查 '+d.checked+'/'+d.total+' 家店铺')+(d.pending?' · 正在加载更多店铺…':' · 每分钟刷新')
  if(!groups.length&&d.pending){cache.clear();root.textContent='正在核对其余店铺…';root.onclick=null;return}
  if(!groups.length){root.onclick=null;cache.clear();root.innerHTML='<div class="noOffers">'+(number?'未找到匹配的订阅商品。':facet||s.q||stock.checked||s.budget!==9999?'暂无匹配报价，请调整筛选条件。':'已查店铺暂无'+esc(({邮箱:'邮箱订阅',接码:'收件或短信服务'})[s.cat]||'此类商品')+'。')+' 可输入 16688 商品编号直查。</div>';return}
  const headers=view===2?['卡网商家','平台数','最低价','有货 / 报价','最低价商品','最近更新']:view===1?['商品报价','平台','单价','质保标注','库存','商家','最近更新']:['标准商品','平台','最低价','质保最低价','近 7 天走势','有货 / 报价','最低渠道','最近更新']
  const body=groups.slice(0,pageSize).map((gs,i)=>{
   const g=gs[0],n=gs.filter(x=>!avail(x)).length,w=gs.find(x=>x.warranty&&avail(x)===avail(g)&&!x.out)
   const linekey=view+':'+(view===0?key(g):view===1?g.no:g.shop),open=opened===linekey
   const first='<button class="itemTitle" data-i="'+i+'" aria-expanded="'+open+'"><span class="medal">'+marketIcon(view===2?'其他':g.category)+'</span><span>'+esc(view===2?shop(g):g.label)+'<small>'+esc(view===2?g.shop:view===1?g.spec+' · '+g.no:g.spec)+'</small></span></button>'
   const cost='<b>'+price(g)+'</b><small class="badge b'+avail(g)+'">'+['有货','库存未知','缺货'][avail(g)]+'</small>'
   const count=n+' / '+gs.length+'<span class="meter"><span style="width:'+n*100/gs.length+'%"></span></span>'
   const source=esc(shop(g))+'<small class="clip" title="'+esc(g.name)+'">'+esc(g.name)+'</small>'
   const cells=view===2?[first,new Set(gs.map(x=>x.category)).size,cost,count,esc(g.label),stamp]:view===1?[first,esc(g.category),cost,g.warranty?'商家标注':'—',g.out?'缺货':g.qty??'未披露',source,stamp]:[first,esc(g.category),cost,w?'<b class="protected">'+price(w)+'</b><small class="badge blue">质保</small>':'—',trend(g),count,source,stamp]
   return '<tr data-i="'+i+'">'+cells.map((v,j)=>'<td data-title="'+headers[j]+'">'+v+'</td>').join('')+'</tr>'+(open?'<tr class="subrow"><td colspan="'+cells.length+'">'+details(gs)+'</td></tr>':'')
  }).join('')
  if(activePanel)activePanel.hidden=true
  if(!root.childElementCount||root.querySelector('.noOffers'))root.textContent=''
  const panel=document.createElement('div');root.append(panel);activePanel=panel
  panel.innerHTML='<table class="quotes"><thead><tr>'+headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>'
  if(groups.length>pageSize){
   const more=document.createElement('button');more.className='moreQuotes';more.textContent='继续加载'+['商品','报价','商家'][view]+'（'+pageSize+'/'+groups.length+'）'
   more.onclick=()=>{pageSize+=30;draw(...last)};panel.append(more)
  }
  root.onclick=e=>{
   const row=e.target.closest('tr[data-i]')
   if(!row)return
   const i=+row.dataset.i,g=groups[i][0],k=view+':'+(view===0?key(g):view===1?g.no:g.shop)
   const old=panel.querySelector('.subrow'),btn=row.querySelector('button'),expanded=btn.getAttribute('aria-expanded')==='true'
   if(old){old.previousElementSibling.querySelector('button').setAttribute('aria-expanded','false');old.remove()}
   opened=expanded?'':k
   if(!expanded){btn.setAttribute('aria-expanded','true');row.insertAdjacentHTML('afterend','<tr class="subrow"><td colspan="'+headers.length+'">'+details(groups[i])+'</td></tr>')}
  }
  cache.set(token,{node:panel,click:root.onclick,status:id('directStatus').textContent})
  if(cache.size>10){const first=cache.keys().next().value;cache.get(first).node.remove();cache.delete(first)}
 }
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
  view=+b.dataset.view;opened=''
  document.querySelectorAll('[data-view]').forEach(t=>t.classList.toggle('active',t===b))
  if(last.length)draw(...last)
 })
 stock.onchange=()=>{if(last.length)draw(...last)}
 window.marketDraw=draw
})()
