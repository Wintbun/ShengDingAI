const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const js=fs.readFileSync('edge-functions/api/goods.js','utf8').split('export async function onRequestGet')[0]
const {shops,normalize}=vm.runInNewContext(js+'\n;({shops,normalize})')
assert.equal(new Set(shops).size,49)
const check=name=>normalize({name,price:2,goods_no:'G00000000',stock_available_quantity:0},shops[0])
for(const [name,category] of [
 ['Outlook 邮箱','邮箱'],['企业邮箱续费','邮箱'],['iCloud 邮箱','邮箱'],['教育邮箱月租','邮箱'],
 ['企业短信套餐','接码'],['短信接收测试','接码'],['Gmail 短效接马邮箱','接码'],
 ['即梦高级会员年卡','其他'],['剪映会员三天卡','其他'],['Notion 商业订阅','其他'],['多邻国会员','其他']
]){
 assert.equal(check(name)?.category,category,name)
 assert(check(name).out)
}
assert.equal(check('iCloud 短效接马邮箱').facet,'iCloud 邮箱 收件')
for(const name of ['Gmail 注册方法','团队月卡 邀请自己邮箱','未接码成品号','邮箱令牌','KYC 代过','Grok 三合一 Cursor 月卡','邮箱风控教程'])assert.equal(check(name),undefined,name)
console.log('Category tests passed')
