module.exports = {
    missing_access: "User missing permissions to access the server.",
    ratelimit: "Platform is currently being ratelimited. This is an internal issue. Please report this.",
    vote_required: "You must vote for Disping to use this feature. Please visit https://disping.xyz/vote to vote.",
    test_cooldown: "You've already sent a test message recently! Please wait {cooldown} seconds.",
    internal_error: "Internal server error.",
    bad_request: "Bad request.",
    user: {
        limit: "You have reached the maximum number of users you can add for this social. Buy Disping premium to add more.",
        not_found: "User \"{username}\" does not exist.",
        already_added: "User \"{username}\" has already been added.",
        private: "@{username} is a private account, so Disping can't see its posts. Only public accounts can be tracked."
    },
    channel: {
        not_found: "Failed to find channel. Please make sure Disping can send messages and view the selected channel.",
        no_channel: "No channel/webhook was added to this user.",
        gone: "Channel was deleted or Disping can't see it",
        missing: "Missing {permissions} in #{channel}",
        missing_here: "Missing {permissions} in this channel",
        rejected: "Discord rejected the message"
    },
    permission: {
        ViewChannel: "View Channel",
        SendMessages: "Send Messages"
    },
    test: {
        cooldown: "You have already sent a test message recently! Please wait {cooldown} seconds.",
        failed:  "Failed to send test message. Please make sure Disping can send messages and view the selected channel."
    },
    session: {
        not_found: "Session not found.",
        expired: "Session not found or expired.",
        access_unconfirmed: "Couldn't confirm your access with Discord. Please try again in a minute.",
        access_denied: "You don't have access to this server."
    },
    login: {
        invalid_code: "Invalid or expired authorization code.",
        no_profile: "No profile returned from Discord. Please try again later.",
        no_username: "Username not returned from Discord. Please try again later.",
        no_guilds: "Guilds not returned from Discord. Please try again later."
    },
    guild: {
        missing_access: "Missing access to server.",
        bot_missing_access: "Bot missing access to server.",
        banned: "Guild is banned from using the service.",
        data_not_found: "Failed to find server data.",
        data_failed: "Failed to find/create data.",
        add_first: "Add Disping to this server first."
    },
    premium: {
        identity: "Custom identity requires Disping Premium.",
        webhook: "Custom webhooks require Disping Premium.",
        crosspost: "Crossposting requires Disping Premium.",
        remove_owner_only: "Only the person who enabled Premium here can remove it.",
        x_beta: "X is in beta, so only Premium servers can track X accounts right now.",
        x_trial_limit: "Free trials can track up to {limit} X accounts. You'll get all 12 once your first payment goes through.",
        slot_banned: "This server can't use Disping.",
        slot_yours: "You already put Premium on this server.",
        slot_taken: "This server already has Premium.",
        slot_full: "All {slots} of your Premium servers are in use. Remove Premium from one first.",
        slot_none: "You don't have Disping Premium yet.",
        discord_unreachable: "Couldn't reach Discord to check this server's subscriptions. Please try again in a minute."
    },
    billing: {
        card_unavailable: "Card payments aren't available yet. You can subscribe in Discord for now.",
        plan_unavailable: "This plan isn't available yet.",
        already_subscribed: "You already have a subscription. Change or manage your plan from Manage billing in your dashboard.",
        checkout_failed: "Couldn't start checkout. Please try again in a minute.",
        no_card_billing: "No card billing found for this account.",
        portal_failed: "Couldn't open billing. Please try again in a minute.",
        cancel_before_delete: "Cancel your Premium subscription from Manage billing before deleting your data."
    },
    validation: {
        social_missing: "Please select a social to track.",
        social_invalid: "Social is not a string or is invalid.",
        social_unknown: "Invalid social.",
        author_max: "Author cannot be more than 256 characters.",
        author_url_invalid: "Author URL must be a valid URL or {author.avatar}.",
        author_url_max: "Author URL cannot be more than 256 characters.",
        title_max: "Title cannot be more than 256 characters.",
        description_max: "Description cannot be more than 4096 characters.",
        footer_max: "Footer cannot be more than 1024 characters.",
        thumbnail_invalid: "Thumbnail must be an https:// URL or {author.avatar}.",
        thumbnail_max: "Thumbnail URL cannot be more than 512 characters.",
        keywords_max: "Keywords cannot be more than 500 characters.",
        blocked_keywords_max: "Blocked keywords cannot be more than 500 characters.",
        color_invalid: "Invalid or unsupported color.",
        content_type_required: "Select at least one type of content to notify about.",
        channel_invalid: "Please select a valid channel to send posts to. If you are using the new webhook system, this acts as a fallback option.",
        username_invalid: "Please enter a valid username, between 1-50 characters.",
        role_invalid: "Please select a valid role to ping.",
        message_min: "The message must be at least 5 characters.",
        message_max: "The message cannot be more than 1500 characters.",
        webhook_url: "Webhook must be a valid url.",
        webhook_max: "The webhook URL cannot be more than 250 characters.",
        webhook_discord: "Webhook URL must be a valid Discord webhook.",
        name_empty: "Name can't be empty.",
        name_max: "Name can't be more than {max} characters.",
        name_blocked: "This name isn't allowed.",
        avatar_type: "Avatar must be a PNG, JPEG, WebP or GIF image.",
        avatar_size: "Avatar must be 256 KB or smaller.",
        bio_max: "Bio can't be more than {max} characters."
    },
    identity: {
        ratelimit_retry: "Discord is rate limiting this change. Try again in {seconds} seconds.",
        ratelimit: "Discord is rate limiting this change. Try again later.",
        too_fast: "You're changing this too fast. Try again in a few seconds.",
        rejected: "Discord rejected the change. Please try again.",
        missing_nickname_permission: "Disping needs the Change Nickname permission in this server.",
        invalid_image: "Discord couldn't use this image.",
        reset_partial: "Removed the avatar and bio. Disping needs the Change Nickname permission to remove its nickname, or reset it in Server Settings."
    }
}
