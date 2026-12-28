// 单条记录依次为图标、名称、用途、简介、套餐（月费、年费）、官方页、建议、国区 iOS 编号、平台分类、核价日期（可选，缺省为 2026 年 12 月 16 日）
const items=[
['openai','ChatGPT','综合助手 写作 编程 绘图','写作润色、代码调试与多模态问答',[['Plus',20],['Go',8],['Pro 100',100],['Pro 200',200],['Pro 500',500]],'openai.com/index/introducing-chatgpt-go/','偶尔问答可先试免费版。Go 和 Plus 的用量及高级功能有差别。中国大陆未列入官方支持区域。个人档均为月付，暂无年付。',null,'ChatGPT','2026 年 12 月 28 日'],
['claude','Claude','综合助手 写作 编程','长文档分析、写作与代码协作',[['Pro',20,200],['Max',100],['Ultra',200]],'claude.com/pricing','一年使用超过 10 个月再考虑年付。代码工具和对话可能共享额度。Max、Ultra 仅月付。',null,'Claude','2026 年 12 月 28 日'],
['gemini','Gemini','综合助手 搜索 编程','多模态问答、长上下文与 Google 服务整合',[['AI Plus',4.99],['AI Pro',19.99],['AI Ultra 5x',99.99],['AI Ultra 20x',199.99]],'gemini.google/subscriptions/','原 Gemini Advanced 现为 Google AI Pro。中国大陆不在 Google One 支持地区，订阅前确认地区与支付方式。',null,'Gemini','2026 年 12 月 28 日'],
['deepseek','DeepSeek','综合助手 编程 写作','推理问答、数学解题与代码生成',[['基础使用',0]],'chat.deepseek.com/','日常推理先试网页助手，开发者 API 单独计费。',6737597349,'其他'],
['doubao','豆包','综合助手 写作 绘图','中文写作、语音对话与图片创作',[['标准版',68,688],['加强版',200,2048],['基础版',0]],'www.doubao.com/','标准版单买一个月 ¥80，连续包月 ¥68。轻度使用可以先选基础版。',6459478672,'其他','2026 年 12 月 28 日'],
['midjourney','Midjourney','绘图','风格化插画、海报与视觉概念设计',[['Basic',10,96],['Standard',30,288]],'docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans','先用 Basic 估算每月出图量，再比较更高档位的快速 GPU 时间和慢速模式。',null,'其他','2026 年 12 月 28 日'],
['perplexity','Perplexity','搜索 写作','联网检索、来源追溯与研究报告',[['Pro',20,200],['Max',200,2000]],'www.perplexity.ai/pro','年付折合约 $17/月，一次收取全年费用。学生与教育工作者经验证可享 Education Pro $10/月。',null,'其他','2026 年 12 月 28 日'],
['qwen','千问','综合助手 编程 写作','中文资料整理、文本创作与编程',[['Go! 高级',19,200],['Go! 精英',49],['创作标准',58]],'www.qianwen.com/','创作会员与 Go! 的权益不同，订阅前确认所需功能属于哪个套餐。',6466733523,'其他','2026 年 12 月 28 日'],
['kimi','Kimi','综合助手 搜索 写作','长文阅读、论文梳理与资料搜索',[['Go',null,468],['Plus',null,948]],'www.kimi.com/membership/pricing','价格仅收录年卡，月均金额不能按月购买。短期整理文档时先检查免费额度。',6474233312,'其他','2026 年 12 月 28 日'],
['grok','Grok','综合助手 搜索 编程','热点搜索、实时问答与编程辅助',[['Plus',8,80],['Premium',30,300],['Super',100,1000],['Ultra',200,2000]],'grok.com/pricing','Premium 为原 SuperGrok 对应档。需要编程辅助时先确认 Grok Build 的实际可用额度。',null,'Grok','2026 年 12 月 28 日'],
['elevenlabs','ElevenLabs','音视频','多语言配音、语音生成与声音设计',[['Starter',6,60],['Creator',22,220]],'elevenlabs.io/pricing','按常规续费价比较，未计入首月优惠。先估算每月配音字数，并核实商用许可。',null,'其他','2026 年 12 月 28 日'],
['yuanbao','腾讯元宝','搜索 写作 综合助手','中文搜索、材料整理与数据分析',[['基础使用',0]],'yuanbao.tencent.com/','基础入口免费，具体模型和每日次数以产品提示为准。',6480446430,'其他'],
['heygen','HeyGen','音视频','数字人口播、视频翻译与内容制作',[['Creator',29,null,24],['Pro',49]],'www.heygen.com/pricing','Creator 年付折合约 $24/月。核对导出清晰度、视频时长与高级功能点数后再订阅。',null,'其他','2026 年 12 月 28 日']
];
// 推广链接：仅在合作方批准后填写完整 https 网址，键为上方记录的图标 id（如 elevenlabs）。
// 填入后首页详情与详情页自动显示「官网 · 推广」并标注 sponsored，披露文案见 about 页。
// 未获批准前保持为空，不要填未经授权的邀请码或短链。
const referrals={};
const directGoods={openai:'ChatGPT',claude:'Claude',gemini:'Gemini',grok:'Grok',mail:'邮箱',sms:'接码',other:'其他',perplexity:'Perplexity'}
