# Custom identity

Requires Disping Premium.

A custom identity gives Disping its own name, avatar and bio in one server. All messages Disping posts in that server use it, including notifications.

## Set up a custom identity

1. Open the server in the [dashboard](/dashboard).
2. Click **Customize bot** in the header.
3. Under **Avatar**, click **Upload** or drop an image onto the avatar, or click **Use server icon**.
4. In the **Crop avatar** dialog, drag the image to position it and use **Zoom** to scale it. Click **Apply**.
5. Enter a **Name** and, optionally, a **Bio**.
6. Check the preview on the **Message** and **Profile** tabs.
7. Click **Save changes**.

The change is visible in Discord within a few seconds.

## Requirements and limits

<table>
<thead><tr><th>Field</th><th>Limit</th></tr></thead>
<tbody>
<tr><td>Avatar</td><td>PNG, JPEG, WebP or GIF, up to 8 MB. Disping crops it to a square and compresses it. GIFs use their first frame.</td></tr>
<tr><td>Name</td><td>Up to 32 characters. Names containing "discord", "clyde", "system", "@everyone" or "@here", or made only of blank characters, are not allowed.</td></tr>
<tr><td>Bio</td><td>Up to 190 characters.</td></tr>
</tbody>
</table>

- Without Premium, the page can still be used to try out an identity and see the preview. The save button reads **Unlock with Premium** and opens the purchase page. If you can still start a free trial, it reads **Try 14 days free** and opens checkout instead.
- A custom name needs the **Change Nickname** permission. If it's missing, the page shows a warning with a **Fix permission** button. The avatar and bio can be saved without it.
- Changes can be saved once every 30 seconds.

## Reset or remove the identity

- **Reset to default** under the avatar clears the custom avatar. Leaving **Name** or **Bio** empty uses the default name or no bio. Save to apply.
- **Reset** in the footer discards unsaved changes.
- **Remove identity** returns Disping to its default name, avatar and bio and deletes the saved identity.

## Notes

- Notifications sent through a [custom webhook](/docs/notifications/webhooks) keep the webhook's name and avatar.
- If Premium ends, Disping returns to its default look. The identity stays saved and is applied again when Premium is renewed. See [When Premium ends](/docs/premium#when-premium-ends).
