# X (Twitter)

当追踪的 X 账号发布帖子时，Disping 会发布通知。X 正在测试中，属于 [Disping Premium](/docs/premium) 的一部分。

## 可用性 {#availability}

X 在测试期间仅适用于 Premium 和 Pro 服务器，因为 Disping 每读取一个帖子，X 都会收费。

- **Premium**：每个服务器最多 12 个 X 账号。
- **Pro**：每个服务器最多 25 个 X 账号。
- **免费试用**：每个服务器最多 3 个 X 账号。首次付款后解锁完整上限。

如果服务器失去 Premium，其 X 账号会保留，但会停止发帖，直到恢复 Premium。

## 可接受的格式 {#accepted-formats}

输入账号的用户名，带或不带 `@` 均可，或粘贴个人资料链接，例如 `example`、`@example` 或 `https://x.com/example`。来自 `twitter.com` 的链接也可以。

只能追踪公开账号。Disping 无法看到受保护（私密）账号的帖子，因此无法添加这些账号。

## 什么会触发通知 {#what-triggers-a-notification}

新帖子。回复和转帖不会触发通知。Disping 大约每 5 分钟检查一次新帖子。

## 选项 {#options}

X 默认关闭嵌入，因此通知会显示 Discord 自带的链接预览，包括图片和视频。如需改用自定义[嵌入](/docs/notifications/embeds)，请在账号设置中开启嵌入。

支持[创建子区](/docs/notifications/advanced#create-thread)。X 不支持创建直播活动。

## 标签 {#tags}

X 支持[所有平台通用的标签](/docs/notifications/messages#tags-for-every-platform)。
