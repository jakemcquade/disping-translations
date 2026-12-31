# Embeds

Each notification can include an embed below the message. This page describes the embed settings.

## Show or hide the embed

In the account's settings, expand **Embed** and turn **Show embed** on or off. When it's off, Disping posts only the message, and the other embed settings are disabled.

## Embed settings

<table>
<thead><tr><th>Setting</th><th>Description</th><th>Limit</th></tr></thead>
<tbody>
<tr><td>Author Image URL</td><td>A small image next to the author text. Use <code>{author.avatar}</code> for the account's avatar.</td><td>256 characters</td></tr>
<tr><td>Author Username</td><td>Text at the top of the embed. Tags are supported.</td><td>256 characters</td></tr>
<tr><td>Embed Title</td><td>The embed title. It links to the post. Tags are supported.</td><td>256 characters</td></tr>
<tr><td>Embed Description</td><td>Text below the title. Tags are supported.</td><td>4096 characters</td></tr>
<tr><td>Thumbnail URL</td><td>A small image in the top-right corner of the embed. Use <code>{author.avatar}</code> for the account's avatar. Must start with <code>https://</code>.</td><td>512 characters</td></tr>
<tr><td>Footer</td><td>Text at the bottom of the embed. Tags are supported. If empty, the platform's name is shown.</td><td>1024 characters</td></tr>
<tr><td>Show post image</td><td>Shows the post's thumbnail or image as the large picture in the embed. Turn it off for a smaller notification.</td><td></td></tr>
<tr><td>Color</td><td>The color of the bar on the left of the embed.</td><td>See below</td></tr>
</tbody>
</table>

Fields left empty are not shown. For tags, see [Custom messages](/docs/notifications/messages#tags).

## Colors

Click one of the color swatches: Red, Orange, Yellow, Green, Blue, Purple, Crimson, Brown, Black, Dark Grey or White. For any other color, click **Custom** and pick a color. The selected color has a ring around it.

If no color is selected, Disping uses the platform's color: red for YouTube, purple for Twitch and Mastodon, crimson for TikTok, green for Kick and Rumble, blue for Bluesky, and near-black (<code>#0F1419</code>) for X.

**Preview in Discord**, below the settings, shows the embed with sample post data as you edit it.

## Parts you can't change

- **Footer icon**: the platform's icon, shown next to the footer text.
- **View button**: a button below the notification that opens the post.
