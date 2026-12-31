# Twitch

当追踪的 Twitch 主播开播时，Disping 会发布通知。

## 可接受的格式 {#accepted-formats}

输入主播的 Twitch 用户名，即 `twitch.tv/` 之后的部分，带或不带 `@` 均可。

## 什么会触发通知 {#what-triggers-a-notification}

开始直播。通知实时发送：直播一开始，Twitch 就会通知 Disping，Disping 随即发布。

## 直播进行中 {#while-the-stream-is-live}

刚开始的直播通常显示 0 名观众。大约 5 分钟后，Disping 会更新一次通知，填入当前的观众人数、标题和游戏。

## 直播结束时 {#when-the-stream-ends}

直播结束时，Disping 会编辑通知，显示直播时长和最高观众人数，例如“🔴 Was live for 3h 12m · peak 1.4k viewers”。直播预览图会被移除。编辑不会通知任何人。Disping 会在几分钟内发现直播已结束。

## 选项 {#options}

- 支持[创建子区](/docs/notifications/advanced#create-thread)。
- 支持[创建直播活动](/docs/notifications/advanced#create-live-event)。

## 标签 {#tags}

Twitch 支持所有平台通用的标签，以及 `{title}`、`{game}`、`{category}`、`{formattedCategory}`、`{formattedCategoryBold}`、`{viewers}` 和 `{formattedViewers}`。请参阅 [Twitch 和 Kick 标签](/docs/notifications/messages#twitch-and-kick)。
