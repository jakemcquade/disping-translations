# YouTube

当追踪的 YouTube 频道上传视频或 Short、开始首映或开播时，Disping 会发布通知。你可以选择要接收哪些通知。

## 可接受的格式 {#accepted-formats}

在 **用户名** 中输入以下任一内容：

- 频道标识名，带或不带 `@` 均可，例如 `@example`
- 以 `UC` 开头的频道 ID
- 旧版自定义 URL 名称，即 `youtube.com/c/` 之后的部分

## 什么会触发通知 {#what-triggers-a-notification}

- 新上传的视频或 Short。
- 首映或直播视频。此时默认消息会显示“is premiering”，而不是“just posted”。默认情况下，在预定时就会通知。请参阅[预定的直播和首映](/docs/platforms/youtube#scheduled-streams-and-premieres)。

你可以在[筛选](/docs/platforms/youtube#filtering)中分别关闭它们。

通知实时发送：YouTube 会在新视频发布后立即推送给 Disping，Disping 随即发布。只有过去 6 小时内发布的视频才会触发通知。

如果 YouTube 为已有通知的视频发送更新，例如标题更改后，Disping 会编辑现有通知，而不是发布新通知。已删除视频的通知不会被编辑。

## 筛选 {#filtering}

在账号设置中展开 **通知内容**。**视频**、**直播** 和 **Shorts** 开关决定哪些内容会发布通知。三项默认全部开启，且至少要保留一项开启。

<table>
<thead><tr><th>设置</th><th>包含</th></tr></thead>
<tbody>
<tr><td>视频</td><td>普通上传和首映。</td></tr>
<tr><td>直播</td><td>直播，包括预定的直播。已结束直播的录像也算作直播，因此不会触发第二条通知。</td></tr>
<tr><td>Shorts</td><td>以 YouTube Shorts 形式发布的视频。</td></tr>
</tbody>
</table>

例如，关闭 **Shorts** 可只接收视频和直播，关闭 **视频** 和 **Shorts** 可只接收直播。如果 Disping 无法判断上传内容是否为 Short，会将其视为普通视频。

## 预定的直播和首映 {#scheduled-streams-and-premieres}

默认情况下，创作者一预定直播或首映，Disping 就会发布。如需改为在开始时发布，请在 **通知内容** 下开启 **等到开始时**。

开启此设置后，Disping 会从预定时间前 10 分钟开始检查，并在开播后几分钟内发布。如果直播被取消，或在预定时间 12 小时后仍未开始，则不会发布通知。

## 选项 {#options}

- 支持[创建子区](/docs/notifications/advanced#create-thread)。
- 支持[创建直播活动](/docs/notifications/advanced#create-live-event)（适用于首映和直播视频）。

## 标签 {#tags}

YouTube 支持所有平台通用的标签，以及 `{title}`、`{postType}` 和 `{postTypeWithGrammar}`。请参阅 [YouTube 标签](/docs/notifications/messages#youtube)。
