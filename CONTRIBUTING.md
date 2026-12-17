# 如何参与

提交报价问题前，先用公开来源核对币种、周期、促销条件和核对时间。价格变动请走 [价格纠错](https://github.com/Wintbun/ShengDingAI/issues/new?template=price.md)，页面问题请走 [功能问题](https://github.com/Wintbun/ShengDingAI/issues/new?template=bug.md)。

## 提交修改

1. 使用 Node.js 24，执行 `node build.cjs`，再运行 `node tests/pricing.cjs`。
2. 修改 API 费率时同时更新来源、核价日期、适用范围和边界用例。不要把短期折扣写成长期费率。
3. 执行 `node preview.cjs`，核对 320px 手机宽度和桌面布局。检查汇率不可用时是否保留原币。
4. 提交 PR 时写明变更依据、测试步骤和影响范围。请勿提交凭据、订单信息、支付码、采集日志、引流参数或第三方受限源码。

如果问题涉及敏感数据，请先通过[网站技术支持](https://aibij.top/about/#tech)联系维护者，不要公开个人信息。
