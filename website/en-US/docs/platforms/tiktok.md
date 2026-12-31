# TikTok

Disping posts a notification when a tracked TikTok creator posts a new video or goes LIVE.

## Accepted formats

Enter the username, the part after `tiktok.com/@`, with or without `@`. A full profile link such as `https://www.tiktok.com/@username` also works.

The username is not always the same as the name shown on the profile. If Disping can't find an account, copy the username from the profile link.

## What triggers a notification

- **A new video.** Videos posted in the last 6 hours are announced once.
- **Going LIVE.** Each stream is announced once, with its title and viewer count.

Disping checks TikTok accounts on a schedule rather than receiving updates instantly. Accounts that posted or streamed recently are checked every 1 to 3 minutes, and accounts that have been quiet for a long time are checked less often. A notification can arrive a few minutes after the video or stream starts. Servers with [Premium](/docs/premium) get every TikTok account checked about once a minute.

## Filtering

In the account's settings, expand **What to notify about**. The **Videos** and **LIVE streams** toggles choose what posts a notification. Both are on by default, and at least one must stay on.

## Options

- [Create live event](/docs/notifications/advanced#create-live-event) is supported for LIVE streams.
- [Create thread](/docs/notifications/advanced#create-thread) is supported.

## Tags

TikTok supports the tags for every platform plus the ones below. See [Message tags](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Tag</th><th>Replaced with</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>The first line of the video caption, or the LIVE title</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> or <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> or <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>The LIVE viewer count when the stream was announced, for example <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>The viewer count in short form, for example <code>1.5k</code></td></tr>
</tbody>
</table>
