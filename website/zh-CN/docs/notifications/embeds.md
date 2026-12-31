# 嵌入

每条通知都可以在消息下方包含一个嵌入。本页介绍嵌入的设置。

## 显示或隐藏嵌入 {#show-or-hide-the-embed}

在账号设置中展开 **嵌入**，然后打开或关闭 **显示嵌入**。关闭后，Disping 只发布消息，其他嵌入设置将不可用。

## 嵌入设置 {#embed-settings}

<table>
<thead><tr><th>设置</th><th>说明</th><th>上限</th></tr></thead>
<tbody>
<tr><td>作者图片 URL</td><td>作者文字旁的小图片。使用 <code>{author.avatar}</code> 可显示账号头像。</td><td>256 个字符</td></tr>
<tr><td>作者名称</td><td>嵌入顶部的文字。支持标签。</td><td>256 个字符</td></tr>
<tr><td>嵌入标题</td><td>嵌入的标题，链接到帖子。支持标签。</td><td>256 个字符</td></tr>
<tr><td>嵌入描述</td><td>标题下方的文字。支持标签。</td><td>4096 个字符</td></tr>
<tr><td>缩略图 URL</td><td>嵌入右上角的小图片。使用 <code>{author.avatar}</code> 可显示账号头像。必须以 <code>https://</code> 开头。</td><td>512 个字符</td></tr>
<tr><td>页脚文字</td><td>嵌入底部的文字。支持标签。如果留空，则显示平台名称。</td><td>1024 个字符</td></tr>
<tr><td>显示帖子图片</td><td>在嵌入中以大图显示帖子的缩略图或图片。关闭后通知会更小。</td><td></td></tr>
<tr><td>嵌入颜色</td><td>嵌入左侧竖条的颜色。</td><td>见下文</td></tr>
</tbody>
</table>

留空的字段不会显示。关于标签，请参阅[自定义消息](/docs/notifications/messages#tags)。

## 颜色 {#colors}

点击一个色块：红色, 橙色, 黄色, 绿色, 蓝色, 紫色, 深红色, 棕色, 黑色, 深灰色 或 白色。如需其他颜色，请点击 **自定义** 并选择颜色。选中的颜色周围会有一个圆环。

如果未选择颜色，Disping 会使用平台的颜色：YouTube 为红色，Twitch 和 Mastodon 为紫色，TikTok 为深红色，Kick 和 Rumble 为绿色，Bluesky 为蓝色，X 为接近黑色（<code>#0F1419</code>）。

编辑时，设置下方的 **在 Discord 中预览** 会使用示例数据显示嵌入。

## 无法更改的部分 {#parts-you-cant-change}

- **页脚图标**：平台的图标，显示在页脚文字旁。
- **查看按钮**：通知下方用于打开帖子的按钮。
