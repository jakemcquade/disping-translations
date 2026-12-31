# 自定义消息

每个追踪的账号都有自己的通知消息。本页说明如何编辑消息，并列出可用的标签。

## 编辑消息 {#edit-the-message}

1. 在账号列表中点击该账号。
2. 在 **消息** 部分编辑文本。
3. 点击 **保存更改**。

消息长度必须在 **5 到 1500 个字符** 之间。填入标签后，超过 2000 个字符（Discord 的上限）的消息会被缩短。设置下方的预览会随输入实时更新。

## 默认消息 {#default-messages}

如果你不更改消息，Disping 会使用该平台的默认消息：

<table>
<thead><tr><th>平台</th><th>默认消息</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code>，后接另起一行的 <code>{post.link}</code></td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code>，后接 <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code>，后接 <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code>，后接 <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code>，后接 <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code>，后接 <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code>，后接 <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code>，后接 <code>{post.link}</code></td></tr>
</tbody>
</table>

## 格式 {#formatting}

消息会作为普通 Discord 消息发布，因此可使用 Discord 的 Markdown：`**bold**`、`*italic*`、`__underline__`、`~~strikethrough~~` 和链接。

在消息框中输入时，以下字符会在光标旁打开建议：

- 单词开头的 `@` 会建议身份组。输入身份组名称的一部分可缩小范围。选择后会插入该身份组的提及。
- 单词开头的 `#` 会建议频道。选择后会插入该频道的提及。
- `{` 会建议标签，即使紧跟在其他文字之后，例如 `**{`。

使用 **↑** 和 **↓** 在建议中移动，按 **Enter** 或 **Tab** 插入，按 **Esc** 关闭列表。你也可以直接点击建议。

设置下方的 **在 Discord 中预览** 会显示消息的实际效果，每个标签都会替换为示例数据。

## 标签 {#tags}

标签是花括号中的占位符。发送通知时，Disping 会将每个标签替换为对应的值。该平台不存在的标签会原样保留在消息中。

标签也可用于嵌入的作者文字、标题和描述。请参阅[嵌入](/docs/notifications/embeds)。

### 所有平台通用的标签 {#tags-for-every-platform}

<table>
<thead><tr><th>标签</th><th>替换为</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>为该账号选择的身份组的提及；如果未选择身份组则为空</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>账号的用户名</td></tr>
<tr><td><code>{author.username}</code></td><td>账号的用户名</td></tr>
<tr><td><code>{author.name}</code></td><td>账号的显示名称；如果没有则为用户名</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>显示名称后接用户名，例如 <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>账号头像的 URL</td></tr>
<tr><td><code>{post.title}</code></td><td>帖子、视频或直播的标题</td></tr>
<tr><td><code>{post.description}</code></td><td>帖子、视频或直播的描述</td></tr>
<tr><td><code>{post.link}</code></td><td>帖子、视频或直播的链接</td></tr>
<tr><td><code>{link}</code></td><td>与 <code>{post.link}</code> 相同</td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>标签</th><th>替换为</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>视频标题</td></tr>
<tr><td><code>{postType}</code></td><td>首映或直播视频为 <code>premiere</code>，其他情况为 <code>post</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td>首映或直播视频为 <code>is premiering</code>，其他情况为 <code>just posted</code></td></tr>
</tbody>
</table>

### Twitch 和 Kick {#twitch-and-kick}

<table>
<thead><tr><th>标签</th><th>替换为</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>直播标题</td></tr>
<tr><td><code>{game}</code></td><td>直播分类；如果未设置则为 <code>Just Chatting</code></td></tr>
<tr><td><code>{category}</code></td><td>与 <code>{game}</code> 相同</td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code> 后接分类，或 <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>与 <code>{formattedCategory}</code> 相同，但分类以粗体显示</td></tr>
<tr><td><code>{viewers}</code></td><td>观众人数，例如 <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>简写的观众人数，例如 <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>标签</th><th>替换为</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>视频说明的第一行，或 LIVE 标题</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> 或 <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> 或 <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>LIVE 观众人数，例如 <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>简写的观众人数，例如 <code>1.5k</code></td></tr>
</tbody>
</table>

### X

除所有平台通用的标签外，X 没有其他标签。

### Bluesky

除所有平台通用的标签外，Bluesky 没有其他标签。

### Rumble

<table>
<thead><tr><th>标签</th><th>替换为</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>视频或直播的标题</td></tr>
</tbody>
</table>

### Mastodon

除所有平台通用的标签外，Mastodon 没有其他标签。
