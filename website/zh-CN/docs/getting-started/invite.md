# 邀请 Disping

本页说明如何将 Disping 添加到 Discord 服务器，以及它使用哪些权限。

## 邀请步骤 {#invite-steps}

你需要在该服务器拥有 **管理服务器** 权限。

1. 打开[控制面板](/dashboard)并使用 Discord 登录。
2. 点击 **邀请 Disping**。
3. 在 Discord 窗口中选择服务器，然后点击 **继续**。
4. 查看权限，然后点击 **授权**。
5. 回到控制面板后，如果服务器尚未出现，请点击 **刷新列表**。

你也可以在服务器页面打开服务器切换器并选择 **邀请 Disping**，流程相同。

## 请求的权限 {#permissions-requested}

邀请链接会为 Disping 的身份组请求以下权限。

<table>
<thead><tr><th>权限</th><th>用途</th></tr></thead>
<tbody>
<tr><td>查看频道</td><td>查看发布通知的频道。必需。</td></tr>
<tr><td>发送消息</td><td>发布通知。必需。</td></tr>
<tr><td>在子区内发送消息</td><td>在子区和论坛帖子中发布通知。</td></tr>
<tr><td>嵌入链接</td><td>显示每条通知附带的嵌入。</td></tr>
<tr><td>使用外部表情符号</td><td>在消息和按钮中显示 Disping 的表情符号。</td></tr>
<tr><td>提及 @everyone、@here 和所有身份组</td><td>提及 <code>@everyone</code>、<code>@here</code>，或未启用“允许任何人 @提及此身份组”的身份组。</td></tr>
<tr><td>创建公共子区</td><td><a href="/docs/notifications/advanced#create-thread">创建子区</a>。</td></tr>
<tr><td>管理活动</td><td><a href="/docs/notifications/advanced#create-live-event">创建直播活动</a>。</td></tr>
<tr><td>更改昵称</td><td>应用<a href="/docs/custom-identity">自定义名称</a>。</td></tr>
<tr><td>附加文件</td><td>包含在邀请链接中。</td></tr>
</tbody>
</table>

如需跨频道发布通过[自定义 Webhook](/docs/notifications/webhooks) 发送的通知，还要在该公告频道中为 Disping 的身份组授予 **管理消息** 权限。

如果 Disping 在邀请链接包含这些权限之前就已加入你的服务器，它的身份组可能缺少其中一些。请在 **服务器设置** → **身份组** 中为 Disping 的身份组授予这些权限，或从控制面板重新邀请 Disping 以更新权限。

## 频道权限 {#channel-permissions}

频道权限覆盖在身份组权限之后生效。如果某个频道拒绝了 Disping 的 **查看频道** 或 **发送消息** 权限，即使身份组允许，它也无法在那里发布。控制面板会用“缺少权限：查看频道”或“缺少权限：发送消息”标记这些频道。

如果设置后权限发生变化，请参阅[故障排除](/docs/troubleshooting)。
