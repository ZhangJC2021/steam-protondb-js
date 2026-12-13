# Steam Game ProtonDB Compatibility

在 Steam 商店游戏页显示该游戏的 [ProtonDB](https://www.protondb.com/) 兼容性等级，方便 Linux / Steam Deck 用户快速判断游戏能否通过 Proton 运行。

## 功能

- 自动从当前 Steam 游戏页 URL 提取 AppID
- 调用 ProtonDB 公开 API 获取兼容性摘要
- 在页面右侧栏（`#glanceMidCtn`）注入一个等级徽章
- 按等级配色：白金 / 黄金 / 白银 / 无法运行
- 请求失败时静默降级（仅控制台输出错误，不影响页面）
