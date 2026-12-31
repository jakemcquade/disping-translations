# Advanced options

This page describes the options in the **Advanced** section of an account's settings. Click **Advanced** to expand it.

For the **Webhook** field, see [Custom webhooks](/docs/notifications/webhooks).

## Crosspost

When **Crosspost** is on, Disping publishes each new notification, so servers that follow the channel receive it too.

- Requires [Disping Premium](/docs/premium). If Premium ends, notifications are no longer crossposted.
- Available only when the selected channel is an announcement channel. The toggle is disabled for other channels.
- Notifications sent through a [custom webhook](/docs/notifications/webhooks) need the **Manage Messages** permission to be published.

## Create thread

When **Create thread** is on, Disping starts a thread named "Discussion" on each new notification. The thread archives after 60 minutes without activity.

- Available for every platform.
- Works in text channels and announcement channels.
- Requires the **Create Public Threads** permission. If Disping doesn't have it, the notification is still posted, without a thread.

## Create live event

When **Create live event** is on, Disping creates a Discord scheduled event when the account goes live. The event is named `[LIVE]` followed by the username, links to the stream and uses the stream thumbnail as its image. It is scheduled to end two hours after it starts.

- Available for YouTube, Twitch, Kick, TikTok and Rumble. On YouTube, events are created for premieres and live videos only. On Rumble, events are created for live streams only.
- Requires the **Manage Events** permission. If Disping doesn't have it, the notification is still posted, without an event.

The option appears only on platforms that support it.
