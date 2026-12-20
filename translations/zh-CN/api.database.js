module.exports = {
    missing_access: "该用户没有访问此服务器的权限。",
    ratelimit: "平台目前正在限制我们的请求。这是内部问题，请向我们反馈。",
    vote_required: "你需要为 Disping 投票才能使用此功能。请访问 https://disping.xyz/vote 投票。",
    test_cooldown: "你最近已经发送过测试消息了！请等待 {cooldown} 秒。",
    internal_error: "服务器内部错误。",
    bad_request: "请求无效。",
    user: {
        limit: "此平台可添加的账号数量已达上限。购买 Disping Premium 即可添加更多。",
        not_found: "用户“{username}”不存在。",
        already_added: "用户“{username}”已被添加。",
        private: "@{username} 是私密账号，Disping 无法查看其帖子。只能追踪公开账号。"
    },
    channel: {
        not_found: "找不到频道。请确认 Disping 可以查看所选频道并在其中发送消息。",
        no_channel: "此账号尚未添加频道或 Webhook。",
        gone: "频道已被删除，或 Disping 无法查看该频道",
        missing: "在 #{channel} 中缺少 {permissions} 权限",
        missing_here: "在此频道中缺少 {permissions} 权限",
        rejected: "Discord 拒绝了该消息"
    },
    permission: {
        ViewChannel: "查看频道",
        SendMessages: "发送消息"
    },
    test: {
        cooldown: "你最近已经发送过测试消息了！请等待 {cooldown} 秒。",
        failed: "测试消息发送失败。请确认 Disping 可以查看所选频道并在其中发送消息。"
    },
    session: {
        not_found: "未找到会话。",
        expired: "未找到会话或会话已过期。",
        access_unconfirmed: "无法通过 Discord 确认你的访问权限。请一分钟后重试。",
        access_denied: "你无权访问此服务器。"
    },
    login: {
        invalid_code: "授权码无效或已过期。",
        no_profile: "Discord 未返回个人资料。请稍后重试。",
        no_username: "Discord 未返回用户名。请稍后重试。",
        no_guilds: "Discord 未返回服务器列表。请稍后重试。"
    },
    guild: {
        missing_access: "无法访问该服务器。",
        bot_missing_access: "机器人无法访问该服务器。",
        banned: "此服务器已被禁止使用本服务。",
        data_not_found: "找不到服务器数据。",
        data_failed: "无法找到或创建数据。",
        add_first: "请先将 Disping 添加到此服务器。"
    },
    premium: {
        identity: "自定义身份需要 Disping Premium。",
        webhook: "自定义 Webhook 需要 Disping Premium。",
        crosspost: "跨频道发布需要 Disping Premium。",
        remove_owner_only: "只有在此启用 Premium 的人才能将其移除。",
        x_beta: "X 目前处于测试阶段，因此暂时只有 Premium 服务器可以追踪 X 账号。",
        x_trial_limit: "免费试用最多可追踪 {limit} 个 X 账号。首次付款成功后即可使用全部 12 个。",
        slot_banned: "此服务器无法使用 Disping。",
        slot_yours: "你已经在此服务器上启用了 Premium。",
        slot_taken: "此服务器已拥有 Premium。",
        slot_full: "你的 {slots} 个 Premium 服务器名额都已用完。请先从其中一个服务器移除 Premium。",
        slot_none: "你还没有 Disping Premium。",
        discord_unreachable: "无法连接 Discord 来检查此服务器的订阅。请一分钟后重试。"
    },
    billing: {
        card_unavailable: "暂不支持银行卡付款。你目前可以在 Discord 中订阅。",
        plan_unavailable: "此方案暂不可用。",
        already_subscribed: "你已经有订阅了。请在控制面板的“管理账单”中更改或管理你的方案。",
        checkout_failed: "无法开始结账。请一分钟后重试。",
        no_card_billing: "未找到此账号的银行卡账单。",
        portal_failed: "无法打开账单页面。请一分钟后重试。",
        cancel_before_delete: "删除数据前，请先在“管理账单”中取消你的 Premium 订阅。"
    },
    validation: {
        social_missing: "请选择要追踪的平台。",
        social_invalid: "平台无效。",
        social_unknown: "无效的平台。",
        author_max: "作者不能超过 256 个字符。",
        author_url_invalid: "作者 URL 必须是有效的 URL 或 {author.avatar}。",
        author_url_max: "作者 URL 不能超过 256 个字符。",
        title_max: "标题不能超过 256 个字符。",
        description_max: "描述不能超过 4096 个字符。",
        footer_max: "页脚不能超过 1024 个字符。",
        thumbnail_invalid: "缩略图必须是 https:// 开头的 URL 或 {author.avatar}。",
        thumbnail_max: "缩略图 URL 不能超过 512 个字符。",
        keywords_max: "关键词不能超过 500 个字符。",
        blocked_keywords_max: "屏蔽关键词不能超过 500 个字符。",
        color_invalid: "颜色无效或不受支持。",
        content_type_required: "请至少选择一种需要通知的内容类型。",
        channel_invalid: "请选择一个有效的频道来发送帖子。如果你使用新的 Webhook 系统，它将作为备用选项。",
        username_invalid: "请输入 1–50 个字符的有效用户名。",
        role_invalid: "请选择一个有效的提及身份组。",
        message_min: "消息至少需要 5 个字符。",
        message_max: "消息不能超过 1500 个字符。",
        webhook_url: "Webhook 必须是有效的 URL。",
        webhook_max: "Webhook URL 不能超过 250 个字符。",
        webhook_discord: "Webhook URL 必须是有效的 Discord Webhook。",
        name_empty: "名称不能为空。",
        name_max: "名称不能超过 {max} 个字符。",
        name_blocked: "不允许使用此名称。",
        avatar_type: "头像必须是 PNG、JPEG、WebP 或 GIF 图片。",
        avatar_size: "头像不能超过 256 KB。",
        bio_max: "简介不能超过 {max} 个字符。"
    },
    identity: {
        ratelimit_retry: "Discord 正在限制此更改。请 {seconds} 秒后重试。",
        ratelimit: "Discord 正在限制此更改。请稍后重试。",
        too_fast: "你的更改太频繁了。请几秒后重试。",
        rejected: "Discord 拒绝了此更改。请重试。",
        missing_nickname_permission: "Disping 需要在此服务器中拥有“更改昵称”权限。",
        invalid_image: "Discord 无法使用这张图片。",
        reset_partial: "已移除头像和简介。Disping 需要“更改昵称”权限才能移除其昵称，或者你可以在服务器设置中重置。"
    }
};
