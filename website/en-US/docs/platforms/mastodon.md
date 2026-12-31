# Mastodon

Disping posts a notification when a tracked Mastodon account publishes or boosts a post.

## Accepted formats

Enter the full handle, including the server, with or without the leading `@`, for example `user@mastodon.social`. You can also paste the profile URL, for example `https://mastodon.social/@user`. A name without a server, such as `user`, is not accepted, because Disping needs to know which server the account is on.

## What triggers a notification

A new post or a boost. Replies don't trigger notifications, and posts older than 6 hours are skipped. Disping checks tracked Mastodon accounts one after another, so the delay depends on how many Mastodon accounts are tracked across all servers.

## Options

[Create thread](/docs/notifications/advanced#create-thread) is supported. Create live event is not supported for Mastodon.

## Tags

Mastodon supports the [tags for every platform](/docs/notifications/messages#tags-for-every-platform).
