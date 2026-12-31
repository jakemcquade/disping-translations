# 自定义 Webhook

默认情况下，Disping 以自己的身份发布通知。使用自定义 Webhook 后，账号的通知会改为通过 Discord Webhook 发布，并使用该 Webhook 的名称和头像。此项按账号设置。

## 在 Discord 中创建 Webhook {#create-a-webhook-in-discord}

1. 在 Discord 中，打开要发布到的频道的设置。
2. 前往 **整合** → **Webhook** → **新 Webhook**。
3. 设置 Webhook 的名称和头像。通知会使用它们。
4. 点击 **复制 Webhook URL**。

## 将 Webhook 添加到账号 {#add-the-webhook-to-an-account}

1. 在控制面板中点击该账号。
2. 展开 **高级**，并将 URL 粘贴到 **Webhook** 中。URL 会以圆点隐藏；点击眼睛图标可显示。
3. 确保 **频道** 设置为与 Webhook 相同的频道。
4. 点击 **保存更改**。

如需停止使用 Webhook，请清空该字段并保存。

## 要求 {#requirements}

- URL 必须以 `https://discord.com/api/webhooks/` 开头，且最多 250 个字符。
- 添加或更改 Webhook 需要 [Disping Premium](/docs/premium)。
- 在 Webhook 成为 Premium 功能之前添加的 Webhook 会在免费服务器上继续有效，也仍可移除。更换为其他 Webhook 需要 Premium。
- Premium 结束后，已设置的 Webhook 会继续有效。

## 行为 {#behavior}

- 如果所选频道是子区，Webhook 会在该子区中发布。
- 如果通过 Webhook 发布失败，例如 Webhook 已被删除，Disping 会以自己的身份在所选频道发布通知。
- 即使服务器设置了[自定义身份](/docs/custom-identity)，Webhook 通知仍会使用 Webhook 的名称和头像。
- 当视频信息发生变化时，Disping 会通过同一个 Webhook 编辑 YouTube 通知，因此发布后请保留该 Webhook。
