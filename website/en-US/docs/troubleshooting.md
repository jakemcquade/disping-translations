# Troubleshooting

This page lists common problems, their causes and how to fix them. If Disping seems to be down for everyone, check the [status page](/status).

## Notifications don't arrive

Check the following, in order:

1. **The account is Active.** Paused accounts don't post notifications. See [Account status](/docs/notifications#account-status).
2. **Disping can post in the channel.** If the account shows **Not posting**, hover over it to see why. In the account's settings, the channel must not show "Missing View Channel" or "Missing Send Messages". Fix the channel's permission overrides for Disping. See [Channel permissions](/docs/getting-started/invite#channel-permissions).
3. **The channel still exists.** If the channel was deleted, select a new one and save.
4. **The post is recent.** YouTube videos, Rumble videos and Mastodon posts older than 6 hours don't trigger notifications.
5. **The platform is checked in turn.** TikTok, Kick, Rumble and Mastodon are checked one account or channel at a time, so their notifications can be delayed. [Premium](/docs/premium) servers get these checked about once a minute. See the [platform pages](/docs/platforms/youtube).
6. **No keyword filter is skipping the post.** Check the account's [keyword filters](/docs/notifications#keyword-filters).
7. **A test works.** Click **Send test**. If the test arrives but real notifications don't, the problem is likely on the platform side. Ask in the [support server](/support).

## The role isn't mentioned

- The message must contain `{role}`. The default messages do.
- The role must be mentionable: enable "Allow anyone to @mention this role" on the role, or give Disping the **Mention @everyone, @here and All Roles** permission. The dashboard marks roles Disping can't mention with "Missing Permissions".
- Test messages never ping. Check with a real notification.

## The thread, event or crosspost isn't created

- Threads need the **Create Public Threads** permission and a text or announcement channel.
- Live events need the **Manage Events** permission. They are supported for YouTube premieres and live videos, Twitch, Kick and Rumble live streams.
- Crossposting needs an announcement channel. For notifications sent through a custom webhook, it also needs **Manage Messages**.

See [Advanced options](/docs/notifications/advanced).

## The custom name isn't applied

Disping needs the **Change Nickname** permission. The Customize bot page shows a warning with a **Fix permission** button when it's missing. The avatar and bio are applied without this permission. See [Custom identity](/docs/custom-identity).

## Notifications use the wrong name or avatar

- If the account has a [custom webhook](/docs/notifications/webhooks), notifications use the webhook's name and avatar, not Disping's or the custom identity's.
- If the webhook was deleted, notifications are posted as Disping instead. Paste a new webhook URL or clear the field.

## A server doesn't appear in the dashboard

- You need to be the owner, or have **Manage Server** or **Administrator**, in that server.
- Disping must be in the server. See [Inviting Disping](/docs/getting-started/invite).
- Click **Refresh list** on the server list to refresh it.

## Send test doesn't work

- Sending a test requires a [vote on top.gg](/vote) within the last 12 hours, unless the server has [Premium](/docs/premium).
- You can send one test every 15 seconds.
- The account needs a saved channel.

## Adding an account fails

- Check the format on the [platform page](/docs/platforms/youtube).
- The platform may have reached the account limit: 12 per platform, 64 with [Premium](/docs/premium), or 200 with Pro.
- X is Premium-only while it is in beta, with up to 12 accounts on Premium, 25 on Pro and 3 during a free trial. See [X (Twitter)](/docs/platforms/x#availability).
