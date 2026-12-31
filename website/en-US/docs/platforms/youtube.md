# YouTube

Disping posts a notification when a tracked YouTube channel uploads a video or Short, starts a premiere or goes live. You can choose which of these to be notified about.

## Accepted formats

Enter one of the following in **Username**:

- The channel handle, with or without `@`, for example `@example`
- The channel ID, which starts with `UC`
- A legacy custom URL name, the part after `youtube.com/c/`

## What triggers a notification

- A new video upload or Short.
- A premiere or live video. The default message then reads "is premiering" instead of "just posted". By default this happens when it's scheduled. See [Scheduled streams and premieres](/docs/platforms/youtube#scheduled-streams-and-premieres).

You can turn each of these off under [Filtering](/docs/platforms/youtube#filtering).

Notifications are sent in real time: YouTube pushes each new video to Disping as soon as it's published, and Disping posts it right away. Only videos published in the last 6 hours trigger a notification.

If YouTube sends an update for a video that already has a notification, for example after a title change, Disping edits the existing notification instead of posting a new one. Notifications for deleted videos are not edited.

## Filtering

In the account's settings, expand **What to notify about**. The **Videos**, **Live streams** and **Shorts** toggles choose which uploads post a notification. All three are on by default, and at least one must stay on.

<table>
<thead><tr><th>Setting</th><th>Includes</th></tr></thead>
<tbody>
<tr><td>Videos</td><td>Regular uploads and premieres.</td></tr>
<tr><td>Live streams</td><td>Live streams, including scheduled ones. The recording of a finished stream counts as a live stream, so it doesn't trigger a second notification.</td></tr>
<tr><td>Shorts</td><td>Videos posted as YouTube Shorts.</td></tr>
</tbody>
</table>

For example, turn off **Shorts** to get videos and live streams only, or turn off **Videos** and **Shorts** to get live streams only. If Disping can't tell whether an upload is a Short, it treats it as a regular video.

## Scheduled streams and premieres

By default, Disping posts a scheduled stream or premiere as soon as the creator schedules it. To post it when it starts instead, turn on **Wait until it starts** under **What to notify about**.

With this setting on, Disping starts checking 10 minutes before the scheduled time and posts within a few minutes of the stream going live. If the stream is cancelled, or hasn't started 12 hours after its scheduled time, no notification is posted.

## Options

- [Create thread](/docs/notifications/advanced#create-thread) is supported.
- [Create live event](/docs/notifications/advanced#create-live-event) is supported for premieres and live videos.

## Tags

YouTube supports the tags for every platform plus `{title}`, `{postType}` and `{postTypeWithGrammar}`. See [YouTube tags](/docs/notifications/messages#youtube).
