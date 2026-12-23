const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert')
process.chdir(__dirname+'/dist')
const read=f=>fs.readFileSync(f,'utf8'),write=(f,s)=>fs.writeFileSync(f,s)
const base='https://aibij.top/'
const items=vm.runInNewContext(read('data.js')+'\nitems')
const directGoods=vm.runInNewContext(read('data.js')+'\ndirectGoods')
const referrals=vm.runInNewContext(read('data.js')+'\nreferrals')
const referralUrl=id=>{try{const u=new URL(referrals[id]);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}}
const paths=['']
function head(title,description,path){
return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><meta name="description" content="'+description+'"><link rel="canonical" href="'+base+path+'"><link rel="stylesheet" href="../style.css"><style>main.wrap{max-width:850px;padding:34px 0}article{margin:24px 0;padding:clamp(18px,4vw,42px)}article p{font-size:16px}h1{font-size:30px}h2{margin-top:22px}td{font-size:16px}td:first-child{font-weight:bold}article a{color:#6743e6}article .primary{color:white}small{display:block;margin-top:16px}</style><main class="wrap"><a href="../index.html"><strong><i>%</i>省订 AI</strong></a>'
}
let cards=''
for(const [id,name,tags,desc,plans,site,tip,ios,cat,checked] of items){
const dir=id==='openai'?'chatgpt':id,path=dir+'/',currency=ios?'¥':'$',src=ios?'https://apps.apple.com/cn/app/id'+ios:'https://'+site
assert(/^[a-z]+$/.test(dir)&&!paths.includes(path))
paths.push(path)
fs.mkdirSync(dir,{recursive:true})
const details=plans.map(([plan,m,y,avg])=>{
assert(m===0||m>0||y>0||avg>0)
const month=m===0?'免费':m?currency+m+(ios?' 连续包月':' / 月'):avg?'年付月均约 $'+avg:'仅收录年卡'
const annual=y?currency+y+' / 年，月均 '+currency+Number((y/12).toFixed(2)):'未收录'
return '<tr><td>'+plan+'</td><td>'+month+'</td><td>'+annual+'</td></tr>'
}).join('')
const math=plans.filter(p=>p[1]&&p[2]).map(([plan,m,y])=>'<p>'+plan+' 按月连续订阅一年共 '+currency+(12*m)+'，年付节省 '+currency+(m*12-y)+'。预计使用 '+(Math.floor(y/m)+1)+' 个月或更久，年付更划算。</p>').join('')
const title=name+' 套餐价格与订阅建议'
const page=head(title+' | 省订 AI',desc+'。'+tip,path)+'<article><h1>'+title+'</h1><p>'+desc+' · '+(ios?'中国区 iOS':'海外官网')+'</p><div class="scroll"><table><tr><th>套餐</th><th>月费</th><th>年费</th></tr>'+details+'</table></div><h2>怎么选</h2>'+math+'<p>'+tip+'</p><small>'+(checked||'2026 年 12 月 16 日')+'核价。年付为一次性支付，价格及地区限制以官方结算页为准。</small><p><a href="'+src+'">核对官方价格</a>　<a href="https://'+site+'">访问官网</a>'+(referralUrl(id)?'　<a href="'+referralUrl(id)+'" target="_blank" rel="sponsored nofollow noopener noreferrer">官网 · 推广</a></p><p><small>「官网 · 推广」为推广链接，经此订阅本站可能获得佣金，不影响你的价格，报价排名不售卖。</small>':'')+'</p><a class="primary" href="../index.html">对比其他工具</a></article><footer><a href="/monthly/">月付年付计算器</a>　<a href="/api-prices/">API 比价</a>　<a href="/guides/">使用指南</a>　<a href="/about/#tech">微信支持</a>　<a href="/about/#qq">QQ 群</a>　<a href="/about/#feedback">反馈建议</a>　<a href="/about/#terms">免责声明</a>　<a href="/about/#support">打赏与支持</a>　<a href="/about/#sponsor">广告与赞助</a><a href="https://github.com/Wintbun/ShengDingAI" target="_blank" rel="noopener">GitHub ↗</a></footer></main></html>'
const {render,note}=require('./channels.cjs')
const block=directGoods[id]?'<h2>第三方购买渠道</h2>'+note+render(id,directGoods[id])+'<p><a href="../channels/index.html">全部购买渠道</a></p>':''
write(path+'index.html',page.replace('<a class="primary" href="../index.html">',block+'<a class="primary" href="../index.html">'))
cards+='<article><h3><a href="'+path+'index.html">'+name+'</a></h3><p>'+desc+'</p><div class="scroll"><table>'+details+'</table></div></article>'
}
const catalog=JSON.parse(read('../edge-functions/api/goods.js').split('const types=')[1].split('const selected')[0].trim())
const directory=catalog.map(([cat,title,spec])=>'<div data-cat="'+cat+'"><b>'+title+'</b><small>'+spec+'</small><span>正在查价…</span></div>').join('')
const home=read('index.html').replace(/<div id="directResults">[\s\S]*?<\/div><\/div>\s*<div id="servicePrices"/,'<div id="directResults"><div class="quickList">'+directory+'</div></div></div>\n<div id="servicePrices"').replace(/<div id="cards">[\s\S]*?<footer>/,'<div id="cards">'+cards+'</div><footer>').replace(/<link rel="canonical"[^>]*>/g,'').replace('<title>','<link rel="canonical" href="'+base+'"><title>')
write('index.html',home)
const {render,note,groups}=require('./channels.cjs')
paths.push('channels/','about/','guides/','api-prices/','monthly/')
fs.mkdirSync('channels',{recursive:true})
write('channels/index.html',home.replace('<title>','<base href="/"><title>').replace(/<title>.*?<\/title>/,'<title>卡网订阅比价 · 省订 AI</title>').replace('href="'+base+'"','href="'+base+'channels/"'))
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+base+p+'</loc><lastmod>2026-12-23</lastmod></url>').join('\n')+'</urlset>')
require('./seo.cjs')(paths)
console.log(paths.length,'pages')
