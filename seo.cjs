const fs=require('node:fs')
const {models,sources}=require('./dist/api-prices/pricing.js')
const repo='https://github.com/Wintbun/ShengDingAI'
const root='https://aibij.top/'
const custom={
 '':['省订 AI｜ChatGPT、Claude、Gemini 订阅价格与 API 比价','比较 ChatGPT Plus、Claude Pro、Gemini 等 AI 订阅的官方价格、渠道库存和年付成本，按 Token 用量估算 API 费用。'],
 'channels/':['AI 订阅渠道报价与库存查询｜省订 AI','分批查询 16688 店铺公开报价，按平台、套餐规格、库存与预算筛选。支持商品编号直查及浏览器本机价格走势。'],
 'guides/':['AI 订阅比价指南：官方套餐、库存、汇率与 API 预算 | 省订 AI'],
 'about/':[null,'联系省订 AI 维护者，报告失效报价、查看服务说明、交易风险和推广披露。']
}
module.exports=paths=>{
 const titles=new Set()
 for(const path of paths){
  const file=path+'index.html'
  let html=fs.readFileSync(file,'utf8').replace(/<!--seo-->[\s\S]*?<!--endseo-->/g,'')
  const title=custom[path]?.[0]||html.match(/<title>(.*?)<\/title>/)[1]
  const desc=custom[path]?.[1]||html.match(/<meta name="description" content="([^"]*)"/)[1]
  if(titles.has(title))throw Error('Duplicate title: '+path)
  titles.add(title)
  const url=root+path
  const site={'@type':'WebSite','@id':root+'#website',name:'省订 AI',alternateName:'ShengDingAI',url:root,inLanguage:'zh-CN'}
  const page={'@type':path==='about/'?'AboutPage':'WebPage','@id':url+'#page',url,name:title,description:desc,inLanguage:'zh-CN',isPartOf:{'@id':site['@id']},relatedLink:repo}
  const faq=path==='guides/'?{'@type':'FAQPage',mainEntity:[
   {'@type':'Question',name:'ChatGPT Plus 多少钱一个月？',acceptedAnswer:{'@type':'Answer',text:'截至2026年12月23日，ChatGPT Plus 官方价为每月20美元，Go为每月8美元，Pro分每月100、200、500美元三档，个人档均为月付。'}},
   {'@type':'Question',name:'Gemini 会员多少钱一个月？',acceptedAnswer:{'@type':'Answer',text:'截至2026年12月23日，Google AI Plus每月4.99美元，AI Pro（原Gemini Advanced）每月19.99美元，AI Ultra为每月99.99或199.99美元，美国区价格。'}},
   {'@type':'Question',name:'为什么没有看到近 7 天走势？',acceptedAnswer:{'@type':'Answer',text:'走势由当前浏览器观察到的同类最低有货价生成，记录不足时不绘图。'}}
  ]}:null
  const graph=path?[page,...(faq?[faq]:[]),{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'省订 AI',item:root},{'@type':'ListItem',position:2,name:title.split(/[｜|]/)[0].trim(),item:url}]}]:[site,page,{'@type':'SoftwareSourceCode',name:'ShengDingAI',codeRepository:repo,programmingLanguage:'JavaScript',url:repo}]
  const tags='<!--seo--><meta property="og:type" content="website"><meta property="og:site_name" content="省订 AI"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+desc+'"><meta property="og:url" content="'+url+'"><meta name="twitter:card" content="summary"><script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script><!--endseo-->'
  html=html.replace(/<meta name="description" content="[^"]*">/g,'').replace(/<title>.*?<\/title>/,'<title>'+title+'</title><meta name="description" content="'+desc+'">'+tags)
  if(path==='api-prices/'){
   const rows=models.map(m=>{
    const symbol=m.currency==='CNY'?'¥':'$'
    return '<tr><td>'+m.name+'<small><a href="'+sources[m.provider]+'">'+m.provider+'</a></small></td><td data-label="输入 / 百万 ">'+symbol+m.input+'</td><td data-label="输出 / 百万 ">'+symbol+m.output+'</td><td>按用量计算</td><td>查看下方说明</td></tr>'
   }).join('')
   html=html.replace(/<tbody id="rows">[\s\S]*?<\/tbody>/,'<tbody id="rows">'+rows+'</tbody>')
  }
  fs.writeFileSync(file,html)
 }
}
