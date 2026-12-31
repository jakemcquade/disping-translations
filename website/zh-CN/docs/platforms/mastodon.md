# Mastodon

当追踪的 Mastodon 账号发布或转嘟帖子时，Disping 会发布通知。

## 可接受的格式 {#accepted-formats}

输入包含服务器的完整标识名，开头带或不带 `@` 均可，例如 `user@mastodon.social`。你也可以粘贴个人资料 URL，例如 `https://mastodon.social/@user`。不接受不带服务器的名称（例如 `user`），因为 Disping 需要知道账号位于哪个服务器。

## 什么会触发通知 {#what-triggers-a-notification}

新帖子或转嘟。回复不会触发通知，超过 6 小时的帖子会被跳过。Disping 会逐个检查追踪的 Mastodon 账号，因此延迟取决于所有服务器共追踪了多少个 Mastodon 账号。

## 选项 {#options}

支持[创建子区](/docs/notifications/advanced#create-thread)。Mastodon 不支持创建直播活动。

## 标签 {#tags}

Mastodon 支持[所有平台通用的标签](/docs/notifications/messages#tags-for-every-platform)。
