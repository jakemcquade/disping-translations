# Tracking an account

This page explains how to track an account, change where its notifications go, test them and stop tracking.

## Track an account

1. Open your server in the [dashboard](/dashboard).
2. Select the platform tab, for example **YouTube**.
3. Click **Track account** (on a phone: **Track**).
4. In **Username**, enter the account. Each [platform page](/docs/platforms/youtube) lists the accepted formats.
5. In **Channel**, select the channel to post notifications in. You can type to search the list.
6. Click **Submit**.

Disping looks up the account on the platform. If it cannot find it, the dialog shows an error and nothing is saved.

Channels where Disping lacks **View Channel** or **Send Messages** are marked in the channel list. See [Inviting Disping](/docs/getting-started/invite#channel-permissions).

## Limits

A server can track up to **12 accounts per platform** for free, **64** with [Disping Premium](/docs/premium), or **200** with Pro. Accounts added before the limit changed keep working; you just can't add more on that platform until it's below 12.

X has its own limits while it is in beta: it is Premium-only, with up to **12** accounts on Premium, **25** on Pro and **3** during a free trial. See [X (Twitter)](/docs/platforms/x#availability).

## Change the channel or role

1. Click the account in the accounts list.
2. Under **Where to post**, select a new **Channel** and, optionally, a **Role** to mention. Both lists can be searched by typing.
3. Click **Save changes** (on a phone: **Save**).

The role is inserted where the message contains `{role}`. The default message for every platform starts with `{role}`. If the selected role is the server's `@everyone` role, the notification mentions `@everyone`.

Roles that Disping cannot mention are marked "Missing Permissions". To mention them, enable "Allow anyone to @mention this role" on the role, or give Disping the **Mention @everyone, @here and All Roles** permission.

## Keyword filters

Expand **What to notify about** to limit which posts trigger a notification:

- **Only notify if it mentions**: Disping posts only when the post mentions at least one of these keywords.
- **Skip if it mentions**: Disping skips any post that mentions one of these keywords, even if it also matches a keyword above.

Separate keywords with commas. Disping checks the post's title and description and ignores upper and lower case. Leave both fields empty to get a notification for every post. Test messages ignore keyword filters.

## Send a test message

In the account's settings, click **Send test**. Disping posts a test notification in the selected channel.

- The test uses the account's most recent post or stream when one is available, and a sample post otherwise.
- Test messages don't ping anyone, even if the message contains a role, `@everyone` or `@here`.
- Sending a test requires a [vote for Disping on top.gg](/vote) within the last 12 hours, unless the server has [Premium](/docs/premium).
- You can send one test every 15 seconds.

Save your changes before testing. The test uses the saved settings, not unsaved edits.

## Account status

The accounts list shows each account as **Active**, **Paused** or **Not posting**. Disping does not post notifications for paused accounts.

**Not posting** means the last notification for the account couldn't be sent. Hover over the status to see why, for example "Missing Send Messages in #alerts" or "Channel was deleted or Disping can't see it". The account's settings panel shows the full reason. Fix the problem, then click **Save changes**: saving checks the channel again and clears the warning.

Hovering over **Active** shows when Disping last posted for the account.

When any account in a server is **Not posting**, the server page shows a red bar above the platform tabs with the number of failing accounts and the reason. Its button opens the first failing account. Platform tabs with failing accounts have a red dot, and the server's card on the server list shows a failing count.

## Reload an account

Reloading refreshes the account's display name and avatar from the platform. Select one or more accounts and click **Reload** in the selection bar. See [Selecting several accounts](/docs/getting-started/dashboard#selecting-several-accounts).

## Stop tracking

- One account: open its settings, click **Delete**, then **Stop tracking**.
- Several accounts: select them, click **Delete** in the selection bar, then **Stop tracking**.

Stopping tracking can't be undone. To track the account again, add it again.
