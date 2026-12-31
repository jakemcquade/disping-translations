# The dashboard

The [dashboard](/dashboard) is where you configure Disping. This page describes its layout.

## Logging in

Click **Login** and authorize with Discord. Disping requests the `identify` and `guilds` scopes. These let it read your Discord profile and the list of servers you are in. It does not read your messages or email address.

## Server list

The dashboard lists the servers where Disping is present and where you are the owner or have the **Manage Server** or **Administrator** permission.

Each server card shows your role in the server, how many accounts it tracks (or **Not set up yet**), a **Premium** badge if the server has [Premium](/docs/premium), and a red **failing** count if some accounts can't post.

If you have a Premium subscription, server cards show **Enable Premium** while you have Premium servers left. The ⋯ menu has **Remove Premium** on a server you enabled it on. Moving Premium to another server frees the slot. See [Using Premium on a server](/docs/premium#using-premium-on-a-server).

Your profile menu, at the top right, has **Manage billing** when you subscribe by card.

- Click a server to open it. It opens on the first platform that has tracked accounts.
- Click **Refresh list** to refresh the list, for example after inviting Disping or changing your permissions.
- Click **Invite Disping** to add Disping to another server. See [Inviting Disping](/docs/getting-started/invite).

On narrow screens, **Refresh list** and **Invite Disping** show as icon buttons.

## Server page

The server page has these parts:

- **Header**: a back arrow to the server list, the server switcher, **Customize bot** and **Track account**. The server switcher lists your other servers and also has **Invite Disping** and **All servers**.
- **Failing accounts**: if any account can't post, a red bar shows how many and why, with a button that opens the first one. See [Account status](/docs/notifications#account-status).
- **Platform tabs**: one tab per platform, with the number of tracked accounts. A red dot marks platforms with failing accounts. X has a **Beta** badge; on servers without Premium, tracking an X account shows that X is Premium-only while in beta. On a phone, swipe the tabs or tap the arrows at the edges to see more platforms.
- **Accounts list**: each row shows the account, the channel it posts in, the role it mentions and its status. Accounts are sorted by name. Use the search field to filter the list; press **Esc** or click **×** to clear it.

## Account settings

Click an account to open its settings. On a wide screen they open in a side panel next to the list; on a phone they open in a full-screen sheet with **Settings** and **Preview** tabs.

The settings are grouped into sections:

- **Where to post**: the channel and the role to mention. See [Tracking an account](/docs/notifications#change-the-channel-or-role).
- **Message**: the message text. See [Custom messages](/docs/notifications/messages).
- **What to notify about**: content types (YouTube only) and keyword filters. See [Keyword filters](/docs/notifications#keyword-filters).
- **Embed**: the embed below the message. See [Embeds](/docs/notifications/embeds).
- **Advanced**: webhook, crosspost, threads and live events. See [Advanced options](/docs/notifications/advanced).

**Where to post** and **Message** are always open. Click the other section names to expand or collapse them. A blue dot next to a section name means it has unsaved changes; a red dot means it has an error, and that section opens automatically. Hover over or focus the ⓘ icon next to a setting to see what it does.

The channel and role lists are searchable: open the list and type, or focus it and start typing.

Below the settings (on a phone, in the **Preview** tab), **Preview in Discord** shows the notification as it will look, using sample post data for tags such as `{post.title}`. Click **Send test** to post a real one.

When you click another account while the panel is open, the panel keeps its scroll position and which sections are expanded, so you can compare the same setting across accounts. Closing the panel resets it.

## Selecting several accounts

On a wide screen, use the checkboxes in the accounts list. On a phone, tap **Select** first. With accounts selected, a bar appears with:

- **Reload**: refreshes each account's name and avatar from the platform.
- **Delete**: stops tracking each account, after confirmation.
- **Clear**: clears the selection.

## Unsaved changes

If you change an account's settings or the [custom identity](/docs/custom-identity) and try to leave the page, the dashboard asks whether to discard the changes. Click **Keep editing** to stay, or **Discard** to leave without saving.
