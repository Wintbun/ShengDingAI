(()=>{
 const by=id=>document.getElementById(id)
 const clock=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 const time=v=>Number.isFinite(Date.parse(v))?clock.format(new Date(v)):'时间未提供'
 async function load(history){
  const r=await fetch('/api/resets'+(history?'?history=1':''),{priority:'low',signal:AbortSignal.timeout(9500)})
  if(!r.ok)throw Error()
  return r.json()
 }
 function entry(row){
  const p=document.createElement('p')
  p.textContent=time(row.at)+'　'+row.text.replace(/https:\/\/t\.co\/\w+/g,'').trim()
  if(/^https:\/\/(x\.com|twitter\.com)\//i.test(row.url)){
   const a=document.createElement('a')
   a.href=row.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=' 阅读原文 ↗'
   p.append(a)
  }
  return p
 }
 let data,busy=false,last=0
 function paint(){
  if(!data)return
  const row=data.rows[0],now=Date.now(),gap=Math.floor((now-Date.parse(row.at))/3600000)
  const stale=data.stale||Date.parse(data.expires)<=now
  const notice=data.notice
  const upcoming=stale?'预告待核实':!notice?'暂无预告':Date.parse(notice.until)<=now?'预告时间已过，待核实':'有重置预告'
  by('resetLine').textContent=(stale?'数据已过期 · ':'')+'上次公告 '+time(row.at)+(gap>=0?'（'+Math.floor(gap/24)+' 天 '+gap%24+' 小时前）':'')+' · '+upcoming
  by('resetNews').replaceChildren(entry(row))
  if(!stale&&notice)by('resetNews').append(entry(notice))
  by('resetStamp').textContent='数据更新于 '+time(data.updated)+' · 北京时间'
 }
 async function refresh(){
  if(document.hidden||busy)return
  if(Date.now()-last<300000){paint();return}
  busy=true
  try{data=await load(false);paint();last=Date.now()}
  catch{data=null;by('resetLine').textContent='暂时无法获取公告，展开查看来源';by('resetStamp').textContent='';by('resetNews').replaceChildren()}
  finally{busy=false}
 }
 by('historyButton').onclick=async function(){
  this.disabled=true;this.textContent='正在读取…'
  try{
   const h=await load(true)
   by('resetList').replaceChildren(...h.rows.map(entry))
   by('resetList').hidden=false
   this.textContent=(h.stale?'历史缓存 · ':'')+'共 '+h.rows.length+' 条记录'
  }catch{this.textContent='读取失败，点击重试';this.disabled=false}
 }
 refresh();setInterval(refresh,60000)
 document.addEventListener('visibilitychange',refresh)
})()
