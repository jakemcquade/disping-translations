# Inviting Disping

This page explains how to add Disping to a Discord server and which permissions it uses.

## Invite steps

You need the **Manage Server** permission in the server.

1. Open the [dashboard](/dashboard) and log in with Discord.
2. Click **Invite Disping**.
3. In the Discord window, choose the server and click **Continue**.
4. Review the permissions and click **Authorize**.
5. Back on the dashboard, click **Refresh list** if the server does not appear yet.

From a server's page, you can also open the server switcher and choose **Invite Disping**. This is the same flow.

## Permissions requested

The invite link requests these permissions for Disping's role.

<table>
<thead><tr><th>Permission</th><th>Used for</th></tr></thead>
<tbody>
<tr><td>View Channels</td><td>Seeing the channel a notification is posted in. Required.</td></tr>
<tr><td>Send Messages</td><td>Posting notifications. Required.</td></tr>
<tr><td>Send Messages in Threads</td><td>Posting notifications in threads and forum posts.</td></tr>
<tr><td>Embed Links</td><td>Showing the embed attached to each notification.</td></tr>
<tr><td>Use External Emojis</td><td>Showing Disping's emojis in messages and buttons.</td></tr>
<tr><td>Mention @everyone, @here and All Roles</td><td>Mentioning <code>@everyone</code>, <code>@here</code>, or a role that is not set to "Allow anyone to @mention this role".</td></tr>
<tr><td>Create Public Threads</td><td><a href="/docs/notifications/advanced#create-thread">Create thread</a>.</td></tr>
<tr><td>Manage Events</td><td><a href="/docs/notifications/advanced#create-live-event">Create live event</a>.</td></tr>
<tr><td>Change Nickname</td><td>Applying a <a href="/docs/custom-identity">custom name</a>.</td></tr>
<tr><td>Attach Files</td><td>Included in the invite link.</td></tr>
</tbody>
</table>

To crosspost notifications sent through a [custom webhook](/docs/notifications/webhooks), also give Disping's role **Manage Messages** in that announcement channel.

If Disping was added to your server before these permissions were part of the invite link, its role may be missing some of them. Grant them to Disping's role in **Server Settings** → **Roles**, or invite Disping again from the dashboard to update them.

## Channel permissions

Channel overrides apply after role permissions. If a channel denies **View Channel** or **Send Messages** to Disping, it cannot post there, even when its role allows it. The dashboard marks such channels with "Missing View Channel" or "Missing Send Messages".

If permissions change after setup, see [Troubleshooting](/docs/troubleshooting).
