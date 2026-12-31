# Custom webhooks

By default, Disping posts notifications as itself. With a custom webhook, an account's notifications are posted through a Discord webhook instead, using the webhook's name and avatar. This is set per account.

## Create a webhook in Discord

1. In Discord, open the settings of the channel to post in.
2. Go to **Integrations** → **Webhooks** → **New Webhook**.
3. Set the webhook's name and avatar. Notifications use these.
4. Click **Copy Webhook URL**.

## Add the webhook to an account

1. In the dashboard, click the account.
2. Expand **Advanced** and paste the URL into **Webhook**. The URL is hidden as dots; click the eye icon to show it.
3. Make sure **Channel** is set to the same channel as the webhook.
4. Click **Save changes**.

To stop using the webhook, clear the field and save.

## Requirements

- The URL must start with `https://discord.com/api/webhooks/` and be at most 250 characters.
- Adding or changing a webhook requires [Disping Premium](/docs/premium).
- Webhooks added before they became a Premium feature keep working on free servers, and can still be removed. Changing one to a different webhook requires Premium.
- If Premium ends, webhooks that are already set up keep working.

## Behavior

- If the selected channel is a thread, the webhook posts in that thread.
- If posting through the webhook fails, for example because the webhook was deleted, Disping posts the notification in the selected channel as itself.
- Webhook notifications keep the webhook's name and avatar even when the server has a [custom identity](/docs/custom-identity).
- Disping edits YouTube notifications through the same webhook when a video's details change, so keep the webhook in place after posting.
