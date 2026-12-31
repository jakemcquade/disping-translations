# TikTok

当追踪的 TikTok 创作者发布新视频或开始 LIVE 时，Disping 会发布通知。

## 可接受的格式 {#accepted-formats}

输入用户名，即 `tiktok.com/@` 之后的部分，带或不带 `@` 均可。完整的个人资料链接（例如 `https://www.tiktok.com/@username`）也可以。

用户名不一定与个人资料上显示的名称相同。如果 Disping 找不到账号，请从个人资料链接中复制用户名。

## 什么会触发通知 {#what-triggers-a-notification}

- **新视频**：过去 6 小时内发布的视频会通知一次。
- **开始 LIVE**：每场直播会通知一次，并附上标题和观众人数。

Disping 按计划检查 TikTok 账号，而不是即时接收更新。最近发过帖或直播过的账号每 1 到 3 分钟检查一次，长时间不活跃的账号检查频率较低。通知可能会在视频发布或直播开始几分钟后送达。在拥有 [Premium](/docs/premium) 的服务器上，每个 TikTok 账号大约每分钟检查一次。

## 筛选 {#filtering}

在账号设置中展开 **通知内容**。**视频** 和 **LIVE 直播** 开关决定哪些内容会发布通知。两项默认都开启，且至少要保留一项开启。

## 选项 {#options}

- 支持[创建直播活动](/docs/notifications/advanced#create-live-event)（适用于 LIVE 直播）。
- 支持[创建子区](/docs/notifications/advanced#create-thread)。

## 标签 {#tags}

TikTok 支持所有平台通用的标签，以及下列标签。请参阅[消息标签](/docs/notifications/messages#tiktok)。

<table>
<thead><tr><th>标签</th><th>替换为</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>视频说明的第一行，或 LIVE 标题</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> 或 <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> 或 <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>发出通知时的 LIVE 观众人数，例如 <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>简写的观众人数，例如 <code>1.5k</code></td></tr>
</tbody>
</table>
