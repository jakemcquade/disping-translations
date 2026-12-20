module.exports = {
    missing_access: "Përdoruesit i mungojnë lejet për të hyrë në server.",
    ratelimit: "Platforma po kufizon kërkesat tona për momentin. Ky është problem i brendshëm. Ju lutemi raportojeni.",
    vote_required: "Duhet të votosh për Disping që të përdorësh këtë veçori. Vizito https://disping.xyz/vote për të votuar.",
    test_cooldown: "Ke dërguar së fundmi një mesazh provë! Prit {cooldown} sekonda.",
    internal_error: "Gabim i brendshëm i serverit.",
    bad_request: "Kërkesë e pavlefshme.",
    user: {
        limit: "Ke arritur numrin maksimal të llogarive për këtë platformë. Bli Disping Premium për të shtuar më shumë.",
        not_found: "Përdoruesi \"{username}\" nuk ekziston.",
        already_added: "Përdoruesi \"{username}\" është shtuar tashmë.",
        private: "@{username} është llogari private, ndaj Disping nuk mund t'i shohë postimet. Mund të ndiqen vetëm llogaritë publike."
    },
    channel: {
        not_found: "Kanali nuk u gjet. Sigurohu që Disping mund ta shohë kanalin e zgjedhur dhe të dërgojë mesazhe aty.",
        no_channel: "Kësaj llogarie nuk i është shtuar asnjë kanal apo webhook.",
        gone: "Kanali u fshi ose Disping nuk mund ta shohë",
        missing: "Mungon leja {permissions} në #{channel}",
        missing_here: "Mungon leja {permissions} në këtë kanal",
        rejected: "Discord e refuzoi mesazhin"
    },
    permission: {
        ViewChannel: "Shiko kanalin",
        SendMessages: "Dërgo mesazhe"
    },
    test: {
        cooldown: "Ke dërguar së fundmi një mesazh provë! Prit {cooldown} sekonda.",
        failed: "Mesazhi provë nuk u dërgua. Sigurohu që Disping mund ta shohë kanalin e zgjedhur dhe të dërgojë mesazhe aty."
    },
    session: {
        not_found: "Sesioni nuk u gjet.",
        expired: "Sesioni nuk u gjet ose ka skaduar.",
        access_unconfirmed: "Nuk mundëm ta konfirmojmë qasjen tënde me Discord. Provo përsëri pas një minute.",
        access_denied: "Nuk ke qasje në këtë server."
    },
    login: {
        invalid_code: "Kod autorizimi i pavlefshëm ose i skaduar.",
        no_profile: "Discord nuk ktheu asnjë profil. Provo përsëri më vonë.",
        no_username: "Discord nuk ktheu emrin e përdoruesit. Provo përsëri më vonë.",
        no_guilds: "Discord nuk ktheu serverat. Provo përsëri më vonë."
    },
    guild: {
        missing_access: "Mungon qasja në server.",
        bot_missing_access: "Botit i mungon qasja në server.",
        banned: "Ky server është ndaluar nga përdorimi i shërbimit.",
        data_not_found: "Të dhënat e serverit nuk u gjetën.",
        data_failed: "Të dhënat nuk u gjetën dhe nuk u krijuan dot.",
        add_first: "Shto fillimisht Disping në këtë server."
    },
    premium: {
        identity: "Identiteti i personalizuar kërkon Disping Premium.",
        webhook: "Webhook-et e personalizuara kërkojnë Disping Premium.",
        crosspost: "Crossposting kërkon Disping Premium.",
        remove_owner_only: "Vetëm personi që aktivizoi Premium këtu mund ta heqë.",
        x_beta: "X është në beta, ndaj për momentin vetëm serverat Premium mund të ndjekin llogari X.",
        x_trial_limit: "Provat falas mund të ndjekin deri në {limit} llogari X. Do t'i marrësh të 12-at sapo të kalojë pagesa jote e parë.",
        slot_banned: "Ky server nuk mund të përdorë Disping.",
        slot_yours: "E ke aktivizuar tashmë Premium në këtë server.",
        slot_taken: "Ky server e ka tashmë Premium.",
        slot_full: "Të gjithë {slots} serverat e tu Premium janë në përdorim. Hiqe fillimisht Premium nga njëri prej tyre.",
        slot_none: "Ende nuk ke Disping Premium.",
        discord_unreachable: "Nuk arritëm të lidhemi me Discord për të kontrolluar abonimet e këtij serveri. Provo përsëri pas një minute."
    },
    billing: {
        card_unavailable: "Pagesat me kartë nuk janë ende të disponueshme. Për momentin mund të abonohesh në Discord.",
        plan_unavailable: "Ky plan nuk është ende i disponueshëm.",
        already_subscribed: "Ke tashmë një abonim. Ndrysho ose menaxho planin te Menaxho faturimin në panelin tënd.",
        checkout_failed: "Pagesa nuk mund të niste. Provo përsëri pas një minute.",
        no_card_billing: "Nuk u gjet faturim me kartë për këtë llogari.",
        portal_failed: "Faturimi nuk mund të hapej. Provo përsëri pas një minute.",
        cancel_before_delete: "Anulo abonimin Premium te Menaxho faturimin përpara se të fshish të dhënat e tua."
    },
    validation: {
        social_missing: "Zgjidh një platformë për të ndjekur.",
        social_invalid: "Platforma është e pavlefshme.",
        social_unknown: "Platformë e pavlefshme.",
        author_max: "Autori nuk mund të ketë më shumë se 256 karaktere.",
        author_url_invalid: "URL-ja e autorit duhet të jetë URL e vlefshme ose {author.avatar}.",
        author_url_max: "URL-ja e autorit nuk mund të ketë më shumë se 256 karaktere.",
        title_max: "Titulli nuk mund të ketë më shumë se 256 karaktere.",
        description_max: "Përshkrimi nuk mund të ketë më shumë se 4096 karaktere.",
        footer_max: "Fundfaqja nuk mund të ketë më shumë se 1024 karaktere.",
        thumbnail_invalid: "Miniatura duhet të jetë URL https:// ose {author.avatar}.",
        thumbnail_max: "URL-ja e miniaturës nuk mund të ketë më shumë se 512 karaktere.",
        keywords_max: "Fjalët kyçe nuk mund të kenë më shumë se 500 karaktere.",
        blocked_keywords_max: "Fjalët kyçe të bllokuara nuk mund të kenë më shumë se 500 karaktere.",
        color_invalid: "Ngjyrë e pavlefshme ose e pambështetur.",
        content_type_required: "Zgjidh të paktën një lloj përmbajtjeje për njoftime.",
        channel_invalid: "Zgjidh një kanal të vlefshëm ku të dërgohen postimet. Nëse përdor sistemin e ri të webhook-eve, ai shërben si opsion rezervë.",
        username_invalid: "Shkruaj një emër përdoruesi të vlefshëm, nga 1 deri në 50 karaktere.",
        role_invalid: "Zgjidh një rol të vlefshëm për ta përmendur.",
        message_min: "Mesazhi duhet të ketë të paktën 5 karaktere.",
        message_max: "Mesazhi nuk mund të ketë më shumë se 1500 karaktere.",
        webhook_url: "Webhook-u duhet të jetë URL e vlefshme.",
        webhook_max: "URL-ja e webhook-ut nuk mund të ketë më shumë se 250 karaktere.",
        webhook_discord: "URL-ja e webhook-ut duhet të jetë webhook i vlefshëm i Discord.",
        name_empty: "Emri nuk mund të jetë bosh.",
        name_max: "Emri nuk mund të ketë më shumë se {max} karaktere.",
        name_blocked: "Ky emër nuk lejohet.",
        avatar_type: "Avatari duhet të jetë imazh PNG, JPEG, WebP ose GIF.",
        avatar_size: "Avatari duhet të jetë 256 KB ose më i vogël.",
        bio_max: "Bio nuk mund të ketë më shumë se {max} karaktere."
    },
    identity: {
        ratelimit_retry: "Discord po e kufizon këtë ndryshim. Provo përsëri pas {seconds} sekondash.",
        ratelimit: "Discord po e kufizon këtë ndryshim. Provo përsëri më vonë.",
        too_fast: "Po e ndryshon këtë shumë shpejt. Provo përsëri pas disa sekondash.",
        rejected: "Discord e refuzoi ndryshimin. Provo përsëri.",
        missing_nickname_permission: "Disping ka nevojë për lejen Ndrysho pseudonimin në këtë server.",
        invalid_image: "Discord nuk mundi ta përdorte këtë imazh.",
        reset_partial: "Avatari dhe bio u hoqën. Disping ka nevojë për lejen Ndrysho pseudonimin për të hequr pseudonimin e tij, ose rivendose te Cilësimet e serverit."
    }
};
