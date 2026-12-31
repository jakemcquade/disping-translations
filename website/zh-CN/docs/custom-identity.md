# 自定义身份

需要 Disping Premium。

自定义身份可让 Disping 在某个服务器中拥有自己的名称、头像和简介。Disping 在该服务器发布的所有消息都会使用它，包括通知。

## 设置自定义身份 {#set-up-a-custom-identity}

1. 在[控制面板](/dashboard)中打开服务器。
2. 点击顶部栏中的 **自定义机器人**。
3. 在 **头像** 下点击 **上传**，或将图片拖放到头像上，或点击 **使用服务器图标**。
4. 在 **裁剪头像** 对话框中，拖动图片调整位置，并使用 **缩放** 调整大小。点击 **应用**。
5. 填写 **名称**，并可选择填写 **简介**。
6. 在 **消息** 和 **个人资料** 标签页中查看预览。
7. 点击 **保存更改**。

更改会在几秒内显示在 Discord 中。

## 要求和上限 {#requirements-and-limits}

<table>
<thead><tr><th>字段</th><th>上限</th></tr></thead>
<tbody>
<tr><td>头像</td><td>PNG、JPEG、WebP 或 GIF，最大 8 MB。Disping 会将其裁剪为正方形并压缩。GIF 使用第一帧。</td></tr>
<tr><td>名称</td><td>最多 32 个字符。不允许名称包含“discord”、“clyde”、“system”、“@everyone”或“@here”，也不允许仅由空白字符组成。</td></tr>
<tr><td>简介</td><td>最多 190 个字符。</td></tr>
</tbody>
</table>

- 没有 Premium 时，仍可使用该页面试用身份并查看预览。保存按钮会显示 **使用 Premium 解锁**，并打开购买页面。如果你仍可开始免费试用，按钮会显示 **开始 14 天免费试用**，并直接打开结账页面。
- 自定义名称需要 **更改昵称** 权限。如果缺少该权限，页面会显示警告和 **修复权限** 按钮。没有该权限也可以保存头像和简介。
- 每 30 秒可保存一次更改。

## 重置或移除身份 {#reset-or-remove-the-identity}

- 头像下方的 **恢复默认** 会清除自定义头像。将 **名称** 或 **简介** 留空则使用默认名称或不显示简介。保存后生效。
- 页脚中的 **重置** 会放弃未保存的更改。
- **移除身份** 会让 Disping 恢复默认的名称、头像和简介，并删除已保存的身份。

## 说明 {#notes}

- 通过[自定义 Webhook](/docs/notifications/webhooks) 发送的通知会保留 Webhook 的名称和头像。
- Premium 结束后，Disping 会恢复默认外观。该身份会保留，续订 Premium 后会重新应用。请参阅 [Premium 结束时](/docs/premium#when-premium-ends)。
