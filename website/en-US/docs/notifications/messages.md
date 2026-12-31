# Custom messages

Each tracked account has its own notification message. This page explains how to edit it and lists the tags you can use.

## Edit the message

1. Click the account in the accounts list.
2. Edit the text in the **Message** section.
3. Click **Save changes**.

The message must be between **5 and 1500 characters**. After tags are filled in, messages longer than 2000 characters, Discord's limit, are shortened to fit. The preview below the settings updates as you type.

## Default messages

If you don't change the message, Disping uses the platform's default:

<table>
<thead><tr><th>Platform</th><th>Default message</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code> followed by <code>{post.link}</code> on a new line</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code> followed by <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code> followed by <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code> followed by <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code> followed by <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code> followed by <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code> followed by <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code> followed by <code>{post.link}</code></td></tr>
</tbody>
</table>

## Formatting

The message is posted as a normal Discord message, so Discord's Markdown applies: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` and links.

While typing in the message field, these characters open suggestions next to the cursor:

- `@` at the start of a word suggests roles. Type part of a role name to narrow the list. Selecting one inserts a role mention.
- `#` at the start of a word suggests channels. Selecting one inserts a channel mention.
- `{` suggests tags, even right after other text, for example `**{`.

Use **↑** and **↓** to move through the suggestions, **Enter** or **Tab** to insert one, and **Esc** to close the list. You can also click a suggestion.

**Preview in Discord**, below the settings, shows the message as it will look, with each tag replaced by sample data.

## Tags

Tags are placeholders in curly braces. When a notification is sent, Disping replaces each tag with its value. Tags that don't exist for the platform are left in the message unchanged.

Tags also work in the embed's author text, title and description. See [Embeds](/docs/notifications/embeds).

### Tags for every platform

<table>
<thead><tr><th>Tag</th><th>Replaced with</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>A mention of the role selected for the account, or nothing if no role is selected</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>The account's username</td></tr>
<tr><td><code>{author.username}</code></td><td>The account's username</td></tr>
<tr><td><code>{author.name}</code></td><td>The account's display name, or its username if it has none</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>The display name followed by the username, for example <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>The URL of the account's avatar</td></tr>
<tr><td><code>{post.title}</code></td><td>The title of the post, video or stream</td></tr>
<tr><td><code>{post.description}</code></td><td>The description of the post, video or stream</td></tr>
<tr><td><code>{post.link}</code></td><td>The link to the post, video or stream</td></tr>
<tr><td><code>{link}</code></td><td>Same as <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Tag</th><th>Replaced with</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>The video title</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> for a premiere or live video, <code>post</code> otherwise</td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> for a premiere or live video, <code>just posted</code> otherwise</td></tr>
</tbody>
</table>

### Twitch and Kick

<table>
<thead><tr><th>Tag</th><th>Replaced with</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>The stream title</td></tr>
<tr><td><code>{game}</code></td><td>The stream category, or <code>Just Chatting</code> if none is set</td></tr>
<tr><td><code>{category}</code></td><td>Same as <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code> followed by the category, or <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>Same as <code>{formattedCategory}</code>, with the category in bold</td></tr>
<tr><td><code>{viewers}</code></td><td>The viewer count, for example <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>The viewer count in short form, for example <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Tag</th><th>Replaced with</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>The first line of the video caption, or the LIVE title</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> or <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> or <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>The LIVE viewer count, for example <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>The viewer count in short form, for example <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X has no tags beyond the ones for every platform.

### Bluesky

Bluesky has no tags beyond the ones for every platform.

### Rumble

<table>
<thead><tr><th>Tag</th><th>Replaced with</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>The video or stream title</td></tr>
</tbody>
</table>

### Mastodon

Mastodon has no tags beyond the ones for every platform.
