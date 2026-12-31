# 故障排除

本页列出常见问题、原因及解决方法。如果 Disping 似乎对所有人都无法使用，请查看[状态页面](/status)。

## 收不到通知 {#notifications-dont-arrive}

请依次检查以下各项：

1. **账号处于活跃状态**：已暂停的账号不会发布通知。请参阅[账号状态](/docs/notifications#account-status)。
2. **Disping 可以在频道中发布**：如果账号显示 **未发帖**，将鼠标悬停在其上可查看原因。在账号设置中，频道不应显示“缺少权限：查看频道”或“缺少权限：发送消息”。请修正该频道中 Disping 的权限覆盖。请参阅[频道权限](/docs/getting-started/invite#channel-permissions)。
3. **频道仍然存在**：如果频道已被删除，请选择新频道并保存。
4. **帖子是最近发布的**：超过 6 小时的 YouTube 视频、Rumble 视频和 Mastodon 帖子不会触发通知。
5. **该平台是轮流检查的**：TikTok、Kick、Rumble 和 Mastodon 每次只检查一个账号或频道，因此通知可能会延迟。在 [Premium](/docs/premium) 服务器上，它们大约每分钟检查一次。请参阅[平台页面](/docs/platforms/youtube)。
6. **没有关键词过滤跳过该帖子**：请检查账号的[关键词过滤](/docs/notifications#keyword-filters)。
7. **测试可以正常发送**：点击 **发送测试**。如果能收到测试但收不到真实通知，问题很可能出在平台方面。请到[支持服务器](/support)询问。

## 没有提及身份组 {#the-role-isnt-mentioned}

- 消息必须包含 `{role}`。默认消息已包含。
- 身份组必须可被提及：在该身份组上启用“允许任何人 @提及此身份组”，或授予 Disping **提及 @everyone、@here 和所有身份组** 权限。控制面板会用“缺少权限”标记 Disping 无法提及的身份组。
- 测试消息从不通知任何人。请用真实通知来确认。

## 没有创建子区、活动或跨频道发布 {#the-thread-event-or-crosspost-isnt-created}

- 子区需要 **创建公共子区** 权限，以及文字频道或公告频道。
- 直播活动需要 **管理活动** 权限。支持 YouTube 首映和直播视频，以及 Twitch、Kick 和 Rumble 直播。
- 跨频道发布需要公告频道。对于通过自定义 Webhook 发送的通知，还需要 **管理消息** 权限。

请参阅[高级选项](/docs/notifications/advanced)。

## 自定义名称未生效 {#the-custom-name-isnt-applied}

Disping 需要 **更改昵称** 权限。缺少该权限时，“自定义机器人”页面会显示警告和 **修复权限** 按钮。头像和简介无需此权限即可应用。请参阅[自定义身份](/docs/custom-identity)。

## 通知使用了错误的名称或头像 {#notifications-use-the-wrong-name-or-avatar}

- 如果账号设置了[自定义 Webhook](/docs/notifications/webhooks)，通知会使用 Webhook 的名称和头像，而不是 Disping 或自定义身份的。
- 如果 Webhook 已被删除，通知会改为以 Disping 身份发布。请粘贴新的 Webhook URL 或清空该字段。

## 服务器没有出现在控制面板中 {#a-server-doesnt-appear-in-the-dashboard}

- 你需要是该服务器的所有者，或拥有 **管理服务器** 或 **管理员** 权限。
- Disping 必须在该服务器中。请参阅[邀请 Disping](/docs/getting-started/invite)。
- 点击服务器列表中的 **刷新列表** 进行刷新。

## 无法发送测试 {#send-test-doesnt-work}

- 发送测试需要在过去 12 小时内[在 top.gg 上为 Disping 投票](/vote)，除非服务器拥有 [Premium](/docs/premium)。
- 每 15 秒可以发送一次测试。
- 账号需要有已保存的频道。

## 添加账号失败 {#adding-an-account-fails}

- 请在[平台页面](/docs/platforms/youtube)上检查格式。
- 该平台可能已达到账号上限：每个平台 12 个，[Premium](/docs/premium) 为 64 个，Pro 为 200 个。
- X 在测试期间仅限 Premium，Premium 最多 12 个账号，Pro 最多 25 个，免费试用期间最多 3 个。请参阅 [X (Twitter)](/docs/platforms/x#availability)。
