const shops=["S686646","S482826","S569657","S534856","S294441","S652516","S511970","S402946","S624028","S169269","S673812","S198243","S741986","S603222","S974686","S692880","S747438","S851313","S728287","S340751","S382980","S122191","S335138","S969433","S837672","S545395","S764490","S162540","S571979","S494609","S576110","S696903","S470186","S237447","S557052","S939963","S706355","S783117","S909910","S873149","S677698","S981664","S120443","S914046","S396961","S885510","S665466","S532328","S819399"]
const storeNames={"S652516":"AI24h","S511970":"小阳ai","S402946":"凌创","S624028":"AI-Club","S169269":"小火车AI","S673812":"橙子卡网","S198243":"鲸鱼","S741986":"SIMON的AI小铺","S603222":"勇闯AI","S974686":"小久","S692880":"商家2222","S747438":"AI源头小铺","S851313":"Tiger AI","S728287":"AI渠道供货商","S340751":"ai 智能","S382980":"an的小铺","S122191":"源头Ai供应","S335138":"AI贝贝","S969433":"Gemini 小当家","S837672":"逐梦AI","S545395":"土豆AI小铺","S764490":"小北AI","S162540":"低价AI代冲","S571979":"小小杂货铺","S494609":"开放ai","S576110":"星生智充小铺","S696903":"顾德曼AI","S470186":"ai小余","S237447":"有求必应的打工人","S557052":"极客AI小店","S939963":"棱镜","S706355":"小沈AI","S783117":"小猫AI工作室","S909910":"S909910","S873149":"谷邮超市","S677698":"大个儿","S981664":"AI客栈","S120443":"AI小小店","S914046":"lzz_Codex小铺","S396961":"AI小墨","S885510":"星星Ai","S665466":"金刚AI","S532328":"Moming AI","S819399":"极客AI数字小铺"}
const types=[["ChatGPT","Codex 额度充值","250 点","81299674","250"],
["ChatGPT","Codex 额度充值","500 点","10681612","500"],
["ChatGPT","Codex 额度充值","1,000 点","79153780 73148493 65697132","1000"],
["ChatGPT","Codex 额度充值","2,000 点","22925695","2000"],
["ChatGPT","ChatGPT Go","埃区 · 兑换卡","23806377 95654444 13138705","go"],
["ChatGPT","ChatGPT Go","月卡 · 代充","92526341 61103561","go"],
["ChatGPT","ChatGPT Plus 正价代充","本人账号 · 30 天","74884541 24324524 34760192 85471221 29754567 22708827 42380140 70401085 11790145 96870084 17957663 95393402","plus"],
["ChatGPT","ChatGPT Plus 直充","本人账号 · 常规充值","15496527 35046787 83528424 13880127 26985215 51876926 57484222 47450363 73166546 23748744","plus"],
["ChatGPT","ChatGPT Plus 月卡","iOS 渠道","75807103 61972301 20137715 77032507 87094678 93060423 59436742 20624482 18483622 25885738 95524697 30134828 17804821 18954163 35180035 40847587","plus"],
["ChatGPT","ChatGPT Plus 月卡","菲律宾区 · 卡充","22859682 60383155 44952464 70234503 40558468 50693070 51168334 29659226 16161156 11257999 31620221 19135232 76280335 37715215 40521768 55566428 68795052 99865491 77967579 44588110 32425872 90707935 89177893 56963824 57212649 24336962 43846257 50490729 22530367 29141183 11923530","菲"],
["ChatGPT","ChatGPT Team / Business","团队版 · 席位代充","55201931 63091793 23044226","business"],
["ChatGPT","ChatGPT Pro 100 刀档","5× · 代充","48579114 33746589 17577816 80846398 66462699","5x"],
["ChatGPT","ChatGPT Pro 100 刀档","10× · 代充","11866161 69027379","10[x×]"],
["ChatGPT","ChatGPT Pro 200 刀档","20× · 代充","75387439 57945158 70068120 79179629 74809638 95584728 18363725 17403109","20x"],
["ChatGPT","ChatGPT Pro 500 刀档","25× · 代充","53366730","25x"],
["ChatGPT","ChatGPT Pro 500 刀档","50× · 代充","57274506 21250355 88275656 77251889 63483967 87952566 43131727","50[x×]"],
["Claude","Claude Pro","月卡 · iOS 充值","24210548 39805216 21809661 85925628 77340031","claude"],
["Claude","Claude Pro","月付代充","38288614 11007919 65301528 17280741 25432355 80448863","claude"],
["Claude","Claude Max 5X","iOS 直充","34106262 42030174 40602142 75380804 57670662 93718139 68577123 88238464","5x"],
["Claude","Claude Max 20X","iOS 直充","42330906","20x"],
["Gemini","Gemini Pro","iOS 直充","24091556","gemini"],
["Gemini","Gemini Ultra 5X","iOS 直充","48576838 84964312 24643333 79002149 92358640","5x"],
["Gemini","Gemini Ultra 20X","iOS 直充","82488034 31159711 22569024 62709657","20x"],
["Grok","Grok Plus","美区 · 1 个月","10755257 16122481 15677897 48700192 90617110","plus"],
["Grok","Grok Premium","美区 · 1 个月","23903294 10076142 24265670 23171090 20683819 56206163","premium"],
["Grok","Grok Super","美区 · 1 个月","57539047 12507083 28893654 83386108 95316965 18234928","super"],
["Grok","Grok Ultra","美区 · 1 个月","89576883 83091909 12850223 47822523","ultra"],
["其他","即梦 AI","基础会员 · 7 天","27303442 25349162","即梦"],
["其他","Perplexity Pro","年卡 · 兑换码","28033582","perplexity"],
["其他","即梦 AI","基础会员 · 月卡","16162452 66709578","即梦"],
["其他","Notion Business","三个月 · 兑换链接","75109154 68830402 19438380 83172442 88839176","notion"],
["Gemini","Gemini Pro","3 个月 · 充值或兑换","45997601 31922253 97249811 53133514 60569463 75836008 98443579 80107787","gemini"]]
const selected={}
for(const [cat,title,spec,ids,pattern] of types)for(const id of ids.split(' '))selected['G'+id]=[cat,title,new RegExp(pattern,'i'),spec]
function serviceRule(title){
 const name=title.normalize('NFKC').replace(/[\u200b-\u200f]/g,'').trim()
 if(/教程|注册方法|改区方法|扫码解决|邀请自己|邀请邮箱|手工创建|直登号|靓号|普呺|普号|新号|新呺|批量管理|风控|代扫|扫码登录|卡验证|过验证|已验证|代注册|解限|一验|二验|白号|账号买卖|成品|代过|解封|实名|人脸|绕过|批量注册|养号|盗号|密保|令牌|密码|首登|手搓|改绑|解锁|KYC|2FA|oauth|cookie|access.token|refresh.token|未接码|未接马/i.test(name))return
 const sms=/接[码碼马]|接收短信|短信接收|短信测试|短信通知包|企业短信|短信服务|短信套餐|SMS\s*(?:收|测试|服务|inbound)/i.test(name)
 const mail=/邮箱|邮件服务|gmail|outlook|hotmail|icloud\s*mail|proton\s*mail|zoho\s*mail|fastmail|gmx\./i.test(name)
 if(sms||mail){
  if(/批发|代验|代收验证码|注册专用|已注册|老号|出售|账[户号]|封号|绑卡|接码平台|接码号|拉新|送邮箱|带邮箱|自备邮箱|自带邮箱|含邮箱/.test(name))return
  const platforms=[['OpenAI / ChatGPT',/openai|chatgpt|codex/i],['Google / Gemini',/google|谷歌|gemini/i],['Claude / Anthropic',/claude|anthropic/i],['Cursor',/cursor/i],['Instagram / Threads',/instagram|threads/i],['Meta / Muse',/meta|muse/i],['Telegram',/telegram/i],['WhatsApp',/whatsapp/i],['Microsoft',/microsoft|微软/i]]
  const emails=[['Gmail',/gmail|谷歌邮箱|google mail/i],['Outlook / Hotmail',/outlook|hotmail|微软/i],['iCloud 邮箱',/icloud/i],['教育邮箱',/教育|edu\b/i],['企业邮箱',/企业|域名|workspace/i],['Proton Mail',/proton/i],['QQ 邮箱',/qq邮箱/i],['网易邮箱',/163|126|网易/]]
  if(!sms&&!/邮箱|邮件|mail\s*(?:plus|pro|订阅|续费)|扩容/i.test(name))return
  if(!sms&&/chatgpt|claude|gemini|codex|grok|antigravity/i.test(name)&&!/邮箱订阅|邮箱续费|邮箱扩容/i.test(name))return
  const target=sms&&mail?name.split(/[（(]/)[0]:name
  const platform=!sms&&/教育|edu\b/i.test(name)?'教育邮箱':(sms?platforms:emails).find(([,pattern])=>pattern.test(target))?.[0]
  if(sms){
   const method=mail&&!/短信|手机|手机号/.test(name)?'邮箱收件':/短信|手机/.test(name)?'短信接收':'接码服务'
   const box=/icloud/i.test(name)?'iCloud 邮箱':emails.find(([,pattern])=>pattern.test(name))?.[0]
   const spec=method==='邮箱收件'&&box&&/短效|长效/.test(name)?box+' · '+name.match(/短效|长效/)[0]:name.slice(0,80)
   return ['接码',(platform||'通用')+' · '+method,/./,spec,method==='邮箱收件'&&box?box+' 收件':(platform||'通用')+' '+method]
  }
  if(/kiro|team|github|席位|刷量|买号|独立环境|[0-9]+个|号源|教育认证/i.test(name))return
  return ['邮箱',platform||'其他邮箱',/./,name.slice(0,80)]
 }
 if(/账号|注册|转让|登录|共享号|永久号|g.?rok|谷歌号|gpt|gemini|claude/i.test(name))return
 const tools=[['即梦 AI',/即梦|dreamina/i],['剪映',/剪映|capcut/i],['Suno',/\bsuno\b/i],['Cursor',/cursor/i],['Kiro',/\bkiro\b/i],['Windsurf',/windsurf/i],['Perplexity',/perplexity/i],['Notion',/notion/i],['多邻国',/duolingo|多邻国/i],['Midjourney',/midjourney/i],['Canva',/canva|可画/i],['可灵 AI',/可灵|kling/i],['豆包',/豆包/],['Kimi',/kimi/i],['千问',/千问|qwen/i],['MiniMax',/minimax/i],['Qoder',/qoder/i],['Copilot',/copilot/i],['Figma',/figma/i],['ElevenLabs',/elevenlabs/i],['HeyGen',/heygen/i],['Spotify',/spotify/i],['YouTube',/youtube/i],['Telegram Premium',/telegram premium|电报会员/i],['礼品卡',/礼品卡|gift card/i]]
 if(/三合一|gork|捆绑/i.test(name))return
 const tool=tools.find(([,pattern])=>pattern.test(name))?.[0]
 if(!tool||!/会员|订阅|充值|直充|续费|月卡|季卡|年卡|兑换|礼品卡|gift card|套餐|积分|点数|额度|premium/i.test(name))return
 const plan=name.match(/(基础|标准|高级)会员/),term=name.match(/年卡|月卡|周卡|7天/)
 const spec=tool==='即梦 AI'&&plan&&term&&!/\d+个月|\d+年|季度|半年|\d+月卡|积分|点数/.test(name)?plan[0]+' · '+({'周卡':'7 天','7天':'7 天'}[term[0]]||term[0]):name.slice(0,70)
 return ['其他',tool,/./,spec]
}
function normalize(g,shop,single=false){
 const no=g.goods_no,name=String(g.name||''),price=Number(g.price)
 if(!/^G\d{8}$/.test(no)||!Number.isFinite(price)||price<=0||/成品号|登录凭|令牌|白号|代过|绕过|接码平台|账号出售|批量注册/.test(name))return
 let rule=selected[no]||serviceRule(name)
 if(!rule&&single&&/订阅|月卡|年卡|会员|充值|续费|套餐/i.test(name)){
   const category=['ChatGPT','Claude','Gemini','Grok','邮箱','接码'].find(c=>name.toLowerCase().includes(c.toLowerCase()))||'其他'
   if(!/邮箱|接码|验证码|收码|成品|账[号户]|注册|密保|短信|解封|解锁|2FA|oauth/i.test(name))rule=[category,name.slice(0,48),/./]
 }
 if(!rule||!rule[2].test(name))return
 const n=g.stock_available_quantity,qty=Number.isInteger(n)&&n>=0?n:null
 return {no,shop,store:storeNames[shop],category:rule[0],facet:rule[4]||(rule[1]==='Notion Business'?'Notion':rule[1]),label:rule[1],spec:rule[3]||"按商品说明",warranty:/质保订阅|订阅质保|质保\s*(一个月|\d+天)|月卡质保|[（(]保订阅/.test(name)&&!/不质保订阅|无质保/.test(name),name:name.slice(0,160),price,qty,out:g.stock_available_status==='out'||qty===0,limit:Math.max(1,Number(g.limit_quantity)||1)}
}
const priority=new Map(Object.keys(selected).map((n,i)=>[n,i]))
async function list(shop_no){
 const res=await fetch('https://www.16688.com.cn/shopApi/goods/list',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({shop_no})})
 if(!res.ok)throw Error()
 const d=await res.json()
 if(d.code!==1||!Array.isArray(d.data?.list)||!d.data.list.length)throw Error()
 return d.data.list.map(g=>normalize(g,shop_no)).filter(Boolean)
}
export async function onRequestGet({request}){
 const id=new URL(request.url).searchParams.get('no')
 if(id!==null){
   if(!/^G[0-9]{8}$/.test(id))return new Response('Invalid ID',{status:400})
   try{
     const r=await fetch('https://www.16688.com.cn/shopApi/goods/detail',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({goods_no:id})})
     if(!r.ok)throw Error()
     const d=await r.json(),g=d.data
     const item=d.code===1&&g?.goods_no===id&&/^S[0-9]+$/.test(g.shop_no)&&normalize(g,g.shop_no,true)
     return new Response(JSON.stringify({at:Date.now(),checked:1,total:1,goods:item?[item]:[]}),{headers:{'Content-Type':'application/json','Cache-Control':'public, max-age=10'}})
   }catch{return new Response('Unavailable',{status:502})}
 }
 const page=new URL(request.url).searchParams.get('batch')||'0'
 if(!/^[0-9]$/.test(page)||+page*5>=shops.length)return new Response('Invalid batch',{status:400})
 const subset=shops.slice(page*5,page*5+5)
 const batches=await Promise.all(subset.map(s=>list(s).catch(()=>null)))
 const ok=batches.filter(Boolean)
 return new Response(JSON.stringify({at:Date.now(),batch:+page,pages:Math.ceil(shops.length/5),checked:ok.length,total:shops.length,goods:ok.flat().sort((a,b)=>(priority.get(a.no)??999)-(priority.get(b.no)??999))}),{status:ok.length?200:502,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':ok.length?'public, max-age=25, s-maxage=40':'no-store'}})
}
