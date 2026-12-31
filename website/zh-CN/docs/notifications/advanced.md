# 高级选项

本页介绍账号设置中 **高级** 部分的选项。点击 **高级** 可将其展开。

关于 **Webhook** 字段，请参阅[自定义 Webhook](/docs/notifications/webhooks)。

## 跨频道发布 {#crosspost}

启用 **跨频道发布** 后，Disping 会推送每条新通知，关注该频道的服务器也会收到。

- 需要 [Disping Premium](/docs/premium)。Premium 结束后，通知将不再跨频道发布。
- 仅当所选频道是公告频道时可用。对于其他频道，该开关不可用。
- 通过[自定义 Webhook](/docs/notifications/webhooks) 发送的通知需要 **管理消息** 权限才能推送。

## 创建子区 {#create-thread}

启用 **创建子区** 后，Disping 会在每条新通知上创建一个名为“Discussion”的子区。子区在 60 分钟无活动后归档。

- 适用于所有平台。
- 适用于文字频道和公告频道。
- 需要 **创建公共子区** 权限。如果 Disping 没有该权限，通知仍会发布，但不会创建子区。

## 创建直播活动 {#create-live-event}

启用 **创建直播活动** 后，Disping 会在账号开播时创建一个 Discord 预定活动。活动名称为 `[LIVE]` 后接用户名，链接到直播，并使用直播缩略图作为图片。活动预定在开始两小时后结束。

- 适用于 YouTube、Twitch、Kick、TikTok 和 Rumble。在 YouTube 上，仅为首映和直播视频创建活动。在 Rumble 上，仅为直播创建活动。
- 需要 **管理活动** 权限。如果 Disping 没有该权限，通知仍会发布，但不会创建活动。

该选项仅在支持它的平台上显示。
