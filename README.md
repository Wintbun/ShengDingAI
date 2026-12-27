<div align="center">

# 省订 AI · ShengDingAI

**AI 订阅比价与 API 费用计算器 · AI subscription comparison & LLM cost calculator**

[在线比价](https://aibij.top/) · [月付年付计算器](https://aibij.top/monthly/?utm_source=github&utm_medium=readme&utm_campaign=annual&utm_content=top) · [API 计算器](https://aibij.top/api-prices/) · [使用指南](https://aibij.top/guides/) · [价格纠错](https://github.com/Wintbun/ShengDingAI/issues/new?template=price.md) · [交流社区](https://aibij.top/about/#qq)

</div>

省订 AI 是一个中文 AI 价格比较工具。可以查询 ChatGPT、Claude、Gemini 等产品的公开订阅价格，核对渠道库存，也可以用自己的用量账单估算模型调用成本。无需注册或填写 API 密钥。

## AI 会员用几个月，年付才省钱？

年付打了七五折，只用半年却会多花 60 元。为什么？假设月付 20 元，全年一次付 180 元，套餐权益相同，月付可随时停订。

| 一年内实际使用 | 按月付费 | 一次付全年 | 怎么选 |
| ---: | ---: | ---: | --- |
| 6 个月 | 120 元 | 180 元 | 月付省 60 元 |
| 9 个月 | 180 元 | 180 元 | 两种方式同价 |
| 10 个月 | 200 元 | 180 元 | 年付省 20 元 |
| 12 个月 | 240 元 | 180 元 | 年付省 60 元 |

年费除以月费，`180 ÷ 20 = 9`。用满 9 个月刚好打平，**从第 10 个月起，年付才更省**。如果月费固定且大于零，只有实际付费月数超过这个比值，年付才有价格优势。

**[打开月付年付计算器，拖动滑块试算 →](https://aibij.top/monthly/?utm_source=github&utm_medium=readme&utm_campaign=annual)** 以上是工具默认示例。换成自己的价格时，请用同一币种的含税结算价，并确认续费规则。

## 从哪里开始

| 我想做什么 | 入口 | 看哪些信息 |
| --- | --- | --- |
| 给个人账号选套餐 | [官方套餐](https://aibij.top/#official) | 月付、年付总额、免费方案和人民币估价 |
| 比较不同店铺 | [渠道报价](https://aibij.top/channels/) | 同规格报价、库存、质保标注、快照更新时间 |
| 查询某一件商品 | [编号直查](https://aibij.top/channels/#query) | 输入 G 和八位数字组成的完整 16688 编号 |
| 给开发项目做预算 | [官方 API](https://aibij.top/api-prices/) | OpenAI、Anthropic、Google、DeepSeek 的文本输入和输出价 |
| 看懂充值优惠 | [中转成本](https://aibij.top/api-prices/#relay) | 自填充值金额、到账额度和扣费倍率 |
| 查 Codex 公告 | [重置动态](https://aibij.top/#resetBox) | 北京时间、原文和历史公告，个人额度以账号显示为准 |

## 分类查询

[邮箱](https://aibij.top/channels/?platform=邮箱) · [接码](https://aibij.top/channels/?platform=接码) · [其他](https://aibij.top/channels/?platform=其他)

仓库公开版从 49 家指定店铺分 10 批读取商品。线上站点使用公开报价快照并分批刷新，覆盖范围和更新时间以页面为准。按品牌和收件方式筛选，链接可保留所选类型。店铺匹配数按实时响应去重计数。短信按段资费和邮箱官方价目单独展示，不参与店铺报价和库存统计。

## 示例 · 一次对账

假设一段时间内输入 100 万、输出 20 万 Token，单价分别为每百万 2 美元和 10 美元。官方费用为 `1 × 2 + 0.2 × 10 = 4` 美元。

若中转商实收 60 元，到账 10 美元额度，统一按官方定价的 0.8 倍扣费，则消耗 3.2 美元额度，折合 19.20 元。此例只用于说明算法。输入输出倍率不同、按次收费、缓存折扣等情形需要另外核算。

## 本地运行

使用 Node.js 24，无需安装第三方依赖。

```sh
git clone https://github.com/Wintbun/ShengDingAI.git
cd ShengDingAI
node build.cjs
node tests/pricing.cjs
node tests/categories.cjs
node preview.cjs
```

打开 [http://127.0.0.1:4173/](http://127.0.0.1:4173/)。预览服务只监听本机。访问首页时会请求公开报价、公告与汇率服务。离线时可以运行单元测试，查看本地价目表并按原币测算。

## 数据与时效

- 订阅和 API 标价按页面标明的日期人工核对。模型名旁的来源链接可用于复核。API 费率见 [pricing.js](dist/api-prices/pricing.js)。
- 16688 查询按店铺分批返回。部分店铺超时不代表商品售罄。质保字样来自商家标题，不能替代售后协议。
- 美元兑人民币优先查询 Coinbase。API 比价页请求失败时保留原币，订阅页还可使用注明来源的缓存或 Frankfurter 日参考价。
- [TIBO](https://tibo.cc/) 和 [Codex Resets](https://codex-resets.com/) 提供公开动态。公告时间不等于每个账户的到账时间。

## 项目结构

| 路径 | 用途 |
| --- | --- |
| [dist/index.html](dist/index.html) | 首页模板，由构建脚本更新目录和工具卡片 |
| [dist/data.js](dist/data.js) | 订阅套餐及官方链接 |
| [dist/api-prices](dist/api-prices) | API 费率、对比与中转计算 |
| [edge-functions/api](edge-functions/api) | 渠道查询与重置公告接口 |
| [build.cjs](build.cjs) | 生成渠道、详情、站点地图 |
| [tests](tests) | 成本计算回归用例 |

公开版保留核心功能。运营联系页使用官网链接，不含生产部署脚本、账号配置、收款图或历史发布文件。已有项目的域名和 canonical 指向 aibij.top。

## How to use

Compare ChatGPT, Claude and Gemini subscription plans or estimate OpenAI, Anthropic, Google and DeepSeek API costs from token usage. The calculators run locally in the browser and require no API key. See the [pricing logic](dist/api-prices/pricing.js) and [tests](tests/pricing.cjs).

## 反馈与使用边界

请先看[贡献说明](CONTRIBUTING.md)。反馈价格请注明公开来源、商品编号、币种、时间和规格。请勿公开账号、支付记录或 API 密钥。

线上站点单独标注省订自营和推广链接，自营订单在链动结算，部分推广链接可能带来佣金。本站不为第三方渠道担保。优先选择官方订阅。欢迎通过[支持页面](https://aibij.top/about/#support)参与维护。

图标遵循 [LobeHub MIT 许可](dist/icons-license.txt)。各品牌归其权利人所有。项目其余代码保留权利，未另行授予商业再发布许可。
