const groups={openai:'ChatGPT',claude:'Claude',gemini:'Gemini',grok:'Grok',mail:'邮箱',sms:'接码',other:'其他'}
function render(key,category){
 return '<div class="market" id="'+key+'"><h2>'+category+'</h2><div data-goods="'+category+'">正在查询…</div></div>'
}
const note='<p class="disclose">直查 16688 指定店铺，每分钟刷新。报价按件展示，请核对订阅时长、购买数量和售后条款。请勿提供密码、验证码或登录令牌。</p><small id="directStatus" role="status"></small><noscript>请开启 JavaScript 查看报价。</noscript><script defer src="../radar.js"></script>'
module.exports={groups,render,note}
