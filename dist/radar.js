(() => {
 const id=x=>document.getElementById(x)
 const status=id('directStatus'), refresh=id('directRefresh'), home=id('directResults')
 let state={cat:'全部',q:'',sort:0,budget:9999},data,busy=false,number='',seq=0
 function el(tag,text,cls=''){
   const e=document.createElement(tag)
   e.className=cls;e.textContent=text;return e
 }
 function row(g,compact){
   const box=el('div','','quoteLine')
   const title=el('div','','quoteName')
   title.append(el('strong',g.label+' · '+g.spec))
   if(!compact)title.append(el('small',g.name))
   const stock=g.out?'缺货':g.qty==null?'库存未披露':'库存 '+g.qty
   title.append(el('small',g.shop+' · '+stock+(g.limit>1?' · 数量限制 '+g.limit+' 件':'')+(compact?'':' · '+g.no)))
   box.append(title,el('b',g.out?'缺货':'¥'+g.price.toFixed(2)))
   const link=el('a',g.out?'查看商品 ↗':'去 16688 ↗')
   Object.assign(link,{href:'https://www.16688.com.cn/goods/'+g.no,target:'_blank',rel:'noopener noreferrer nofollow'})
   box.append(link)
   return box
 }
 function show(box,category,q='',budget=9999,sort=0){
   if(!data){box.replaceChildren();return}
   let offers=data.goods.filter(g=>(category==='全部'||category===g.category||category==='Perplexity'&&g.label.startsWith('Perplexity'))&&
     (budget===9999||g.price<=budget)&&[g.category,g.label,g.name,g.no,g.shop].join(' ').toLowerCase().includes(q))
   offers.sort((a,b)=>Number(a.out)-Number(b.out)||(sort||1)*(a.price-b.price))
   const compact=box===home&&category==='全部'&&!q&&!sort
   if(compact)offers=offers.filter((g,i,all)=>all.findIndex(o=>o.category===g.category)===i)
   const empty=category==='邮箱'?'邮箱订阅':category==='接码'?'短信接收测试服务':'商品'
   box.replaceChildren(...(offers.length?offers.map(g=>row(g,compact)):[el('p',number?'未找到符合当前分类和预算的公开订阅商品。':q||budget!==9999?'没有符合搜索和预算条件的报价。':'已查店铺暂无匹配的'+empty+'。'+(home?'可在上方输入 16688 商品编号（G 加 8 位数字）直查。':''),'quoteEmpty')]))
 }
 function render(){
   if(data&&Date.now()-data.at>180000)data=null
   const time=!home&&data&&new Date(data.at).toLocaleTimeString('zh-CN',{hour12:false,timeZone:'Asia/Shanghai'})
   if(!home||!data)status.textContent=data&&number?'商品 '+number+' · 北京时间 '+time:data?'北京时间 '+time+' · 已查 '+data.checked+'/'+data.total+' 家店铺 · 每分钟刷新 · '+(home&&state.cat==='全部'&&!state.q&&!state.sort?'每类展示一条报价':'按件报价')+'，请核对时长和库存。':busy?'正在直查 16688…':'暂时无法读取 16688 报价，稍后将自动重试。'
   if(home)window.marketDraw(data,state,busy,number)
   for(const box of document.querySelectorAll('[data-goods]'))show(box,box.dataset.goods)
 }
 let recent=null,received=0,controller
 const storageKey='aibij:shops:v49'
 function valid(d){
   return d&&Number.isFinite(d.at)&&d.checked>0&&Array.isArray(d.goods)&&d.goods.every(g=>/^G\d{8}$/.test(g.no)&&/^S\d+$/.test(g.shop)&&Number.isFinite(g.price)&&g.price>0)
 }
 try{
   const saved=JSON.parse(sessionStorage.getItem(storageKey))
   if(saved&&valid(saved.d)&&Date.now()-saved.time>=0&&Date.now()-saved.time<60000){
     recent=data=saved.d;received=saved.time
   }
 }catch{}
 async function get(path,signal,force){
   const cancel=new AbortController()
   const abort=()=>cancel.abort()
   signal.addEventListener('abort',abort,{once:true})
   const timeout=setTimeout(abort,8500)
   try{
     const r=await fetch('/api/goods?'+path,{signal:cancel.signal,cache:force?'reload':'default'})
     if(!r.ok)return
     const d=await r.json()
     if(valid(d)&&Date.now()-d.at<150000)return d
   }catch{}finally{clearTimeout(timeout);signal.removeEventListener('abort',abort)}
 }
 async function load(force=false){
   if(busy)return
   const current=++seq,requested=number,signal=(controller=new AbortController()).signal
   busy=true
   if(refresh){refresh.disabled=true;refresh.textContent='查询中…'}
   if(requested){
     const result=await get('no='+requested,signal,force)
     if(seq!==current)return
     data=result||null
   }else{
     const parts=[],pages=10
     let next=0,painted=!!data,timer=0
     const warm=!!data
     function merge(pending){
       const good=parts.filter(Boolean)
       if(!good.length)return null
       const unique=new Map()
       for(const part of good)for(const g of part.goods)unique.set(g.no,g)
       return {at:Math.min(...good.map(p=>p.at)),checked:good.reduce((a,d)=>a+d.checked,0),total:good[0].total,pending,goods:[...unique.values()]}
     }
     async function worker(){
       while(next<pages&&current===seq){
         const i=next++
         let part=await get('batch='+i,signal,force)
         if(current!==seq)return
         if(!part||part.batch!==i){
           part=await get('batch='+i,signal,true)
           if(current!==seq)return
         }
         if(part&&part.batch===i)parts[i]=part
         if(!painted&&parts[i]?.goods.length){painted=true;data=merge(true);render()}
         else if(!warm&&!timer&&parts[i])timer=setTimeout(()=>{timer=0;if(current===seq&&busy){data=merge(true);render()}},600)
       }
     }
     await Promise.all(Array.from({length:pages},worker))
     clearTimeout(timer)
     if(seq!==current)return
     data=recent=merge(false)
     received=Date.now()
     try{
       if(data)sessionStorage.setItem(storageKey,JSON.stringify({d:data,time:received}))
       else sessionStorage.removeItem(storageKey)
     }catch{}
   }
   busy=false
   if(refresh){refresh.disabled=false;refresh.textContent='刷新报价'}
   render()
 }
 window.__radarRender=filters=>{
   state=filters
   const next=/^g[0-9]{8}$/.test(state.q)?state.q.toUpperCase():''
   if(next!==number){
     controller?.abort();seq++;number=next;busy=false
     data=!number&&Date.now()-received<60000?recent:null
     if(!data)load()
     else if(refresh){refresh.disabled=false;refresh.textContent='刷新报价'}
   }
   render()
 }
 if(refresh)refresh.onclick=()=>load(true)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){render();if(number||Date.now()-received>=30000)load()}})
 setInterval(()=>{if(!document.hidden)load()},60000)
 load()
 render()
})()
