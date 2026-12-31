# Kick

Disping posts a notification when a tracked Kick streamer goes live.

## Accepted formats

Enter the channel name, the part after `kick.com/`, with or without `@`.

## What triggers a notification

A stream going live. Disping checks tracked Kick channels one after another, so the delay depends on how many Kick channels are tracked across all servers.

## While the stream is live

A stream that just started often shows 0 viewers. About 5 minutes in, Disping updates the notification once with the current viewer count, title and game.

## When the stream ends

When the stream ends, Disping edits the notification to show how long the stream lasted and its peak viewer count, for example "🔴 Was live for 3h 12m · peak 1.4k viewers". The stream preview image is removed. Editing doesn't ping anyone. Disping notices the end within a few minutes.

## Options

- [Create live event](/docs/notifications/advanced#create-live-event) is supported.
- [Create thread](/docs/notifications/advanced#create-thread) is supported.

## Tags

Kick supports the tags for every platform plus `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` and `{formattedViewers}`. See [Twitch and Kick tags](/docs/notifications/messages#twitch-and-kick).
