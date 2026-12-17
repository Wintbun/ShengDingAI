(()=>{
 const box=document.getElementById('serviceFilters'),reference=document.getElementById('servicePrices')
 const mail=[
 ['Google Workspace','Starter · 年约常规价 / 人月',7,'https://workspace.google.com/pricing.html','Gmail 谷歌 企业邮箱'],
 ['Microsoft Exchange','Online Plan 1 · 年付 / 人月',4,'https://www.microsoft.com/en-us/microsoft-365/exchange/compare-microsoft-exchange-online-plans','微软 Outlook Hotmail 企业邮箱'],
 ['iCloud+','50 GB · 美区共享存储 / 月',0.99,'https://www.apple.com/icloud/','苹果'],
 ['iCloud+','200 GB · 美区共享存储 / 月',2.99,'https://www.apple.com/icloud/','苹果'],
 ['Proton Mail','Mail Plus · 年付月均',3.99,'https://proton.me/mail/pricing','加密邮箱'],
 ['Fastmail','Individual · 月付',6,'https://www.fastmail.com/pricing/','个人邮箱'],
 ['Fastmail','Individual · 年付月均',5,'https://www.fastmail.com/pricing/','个人邮箱'],
 ['Zoho Mail','Workplace Standard · 年付 / 人月',3,'https://www.zoho.com/mail/zohomail-pricing.html','企业邮箱'],
 ['Zoho Mail','Mail Premium · 年付 / 人月',4,'https://www.zoho.com/mail/zohomail-pricing.html','企业邮箱']
 ]
 const inbound=[['美国','us'],['加拿大','ca'],['英国','gb'],['澳大利亚','au'],['德国','de'],['法国','fr'],['荷兰','nl'],['波兰','pl'],['瑞典','se']].map(([country,code],i)=>[country,(i<2?'长号码':i===5||i===6?'国际号码':'手机号码')+' · 每短信段',i<2?0.0083:0.0075,'https://www.twilio.com/en-us/sms/pricing/'+code,'Twilio SMS 短信'])
 const notes={
  邮箱:'核对邮箱归属、可用期限和找回方式。请勿用临时或共享邮箱绑定重要账号。',
  接码:'邮箱收件与短信接收分开标注。收件不保证验证成功，请使用本人有权使用的号码或邮箱，切勿向商家转发验证码。',
  其他:'请核对会员等级、时长和兑换地区。礼品卡面额与商品售价分开看。'
 }
 const el=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node}
 let previous='',lastSection=''
 window.drawServiceFilters=(d,s,number,repaint)=>{
  const active=Object.hasOwn(notes,s.cat)&&!number
  box.hidden=!active
  if(!active){reference.hidden=true;previous='';lastSection='';return ''}
  const url=new URL(location.href)
  const selected=url.searchParams.get('type')||''
  const kinds=new Map()
  for(const g of d?.goods||[]){
   if(g.category!==s.cat)continue
   const label=g.facet||g.label
   kinds.set(label,(kinds.get(label)||0)+1)
  }
  const signature=JSON.stringify([s.cat,selected,...kinds])
  if(signature!==previous){
   previous=signature
   const buttons=el('div','');buttons.className='facets'
   function button(value,title){
    const b=el('button',title)
    b.setAttribute('aria-pressed',String(value===selected))
    b.onclick=()=>{
     const next=new URL(location.href)
     next.searchParams.set('platform',s.cat)
     if(value)next.searchParams.set('type',value);else next.searchParams.delete('type')
     history.replaceState(null,'',next);repaint()
    }
    buttons.append(b)
   }
   button('','全部类型')
   if(selected&&!kinds.has(selected))button(selected,selected.slice(0,50)+' · 0')
   for(const [k,n] of [...kinds].sort((a,b)=>b[1]-a[1]))button(k,k+' · '+n)
   box.replaceChildren(buttons,el('p',notes[s.cat]))
  }
  const rate=typeof fx==='number'?fx:null
  const current=JSON.stringify([s.cat,s.q,rate,rate?rateLabel():null])
  if(current!==lastSection){
   lastSection=current
   const sms=s.cat==='接码'
   const list=(sms?inbound:s.cat==='邮箱'?mail:[]).filter(r=>!s.q||r.join(' ').toLowerCase().includes(s.q))
   reference.hidden=!list.length
   if(list.length){
    const label=sms?'短信接收资费 · Twilio':'邮箱官方套餐'
    const grid=el('div','');grid.className='referenceGrid'
    for(const [title,term,price,url] of list){
     const a=el('a','');a.href=url;a.target='_blank';a.rel='noopener noreferrer'
     a.append(el('b',title+' ↗'),el('span',term),el('strong','$'+price+(rate?' ≈ ¥'+(rate*price).toFixed(sms?4:2):'')))
     grid.append(a)
    }
    reference.replaceChildren(el('h2',label+' · '+list.length+' 档'),el('p',(sms?'企业短信接收按段计费，另有号码月租及运营商费用，不代表指定平台的验证服务。':'企业邮箱与个人存储套餐计费不同，年付通常一次扣款。')+'2026-12-17 核价，点开查看官网。独立参考，不参与店铺排名和库存筛选。'+(rate?' '+rateLabel():'')),grid)
   }
  }
  return selected
 }
})()
