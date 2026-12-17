(()=>{
 // 直投示例字段 name, copy, url, start, end。时间用带时区的 ISO 格式。
 const campaigns=[]
 const by=id=>document.getElementById(id)
 const secure=url=>{try{const u=new URL(url);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}}
 const ad=campaigns.find(c=>secure(c.url)&&Date.parse(c.start)<=Date.now()&&Date.now()<Date.parse(c.end))
 if(ad&&by('partner')){
  const a=document.createElement('a')
  a.href=ad.url;a.rel='sponsored nofollow noopener noreferrer';a.target='_blank'
  a.textContent=ad.name+' · '+ad.copy+' ↗'
  by('partner').replaceChildren('广告　',a)
 }
 for(const b of document.querySelectorAll('[data-copy]'))b.onclick=async()=>{
  const v=b.dataset.copy
  try{await navigator.clipboard.writeText(v);b.textContent='已复制';setTimeout(()=>b.textContent=b.title,2000)}
  catch{window.prompt('请复制以下内容',v)}
 }
})()
