module.exports = {
    missing_access: 'Dem Benutzer fehlen die Berechtigungen für diesen Server.',
    ratelimit: 'Die Plattform begrenzt gerade unsere Anfragen. Das ist ein internes Problem. Bitte melde es uns.',
    vote_required:
        'Du musst für Disping abstimmen, um diese Funktion zu nutzen. Stimme unter https://disping.xyz/vote ab.',
    test_cooldown: 'Du hast vor Kurzem schon eine Testnachricht gesendet! Bitte warte {cooldown} Sekunden.',
    internal_error: 'Interner Serverfehler.',
    bad_request: 'Ungültige Anfrage.',
    user: {
        limit: 'Du hast die maximale Anzahl an Konten für diese Plattform erreicht. Hol dir Disping Premium, um mehr hinzuzufügen.',
        not_found: 'Der Benutzer "{username}" existiert nicht.',
        already_added: 'Der Benutzer "{username}" wurde bereits hinzugefügt.',
        private:
            '@{username} ist ein privates Konto, daher kann Disping seine Beiträge nicht sehen. Nur öffentliche Konten können verfolgt werden.',
    },
    channel: {
        not_found:
            'Kanal nicht gefunden. Bitte stelle sicher, dass Disping den ausgewählten Kanal sehen und dort Nachrichten senden kann.',
        no_channel: 'Für dieses Konto wurde kein Kanal oder Webhook festgelegt.',
        gone: "Channel was deleted or Disping can't see it",
        missing: 'Missing {permissions} in #{channel}',
        missing_here: 'Missing {permissions} in this channel',
        rejected: 'Discord rejected the message',
    },
    permission: {
        ViewChannel: 'View Channel',
        SendMessages: 'Send Messages',
    },
    test: {
        cooldown: 'Du hast vor Kurzem schon eine Testnachricht gesendet! Bitte warte {cooldown} Sekunden.',
        failed: 'Die Testnachricht konnte nicht gesendet werden. Bitte stelle sicher, dass Disping den ausgewählten Kanal sehen und dort Nachrichten senden kann.',
    },
    session: {
        not_found: 'Sitzung nicht gefunden.',
        expired: 'Sitzung nicht gefunden oder abgelaufen.',
        access_unconfirmed:
            'Dein Zugriff konnte nicht bei Discord bestätigt werden. Bitte versuche es in einer Minute erneut.',
        access_denied: 'Du hast keinen Zugriff auf diesen Server.',
    },
    login: {
        invalid_code: 'Ungültiger oder abgelaufener Autorisierungscode.',
        no_profile: 'Discord hat kein Profil zurückgegeben. Bitte versuche es später erneut.',
        no_username: 'Discord hat keinen Benutzernamen zurückgegeben. Bitte versuche es später erneut.',
        no_guilds: 'Discord hat keine Server zurückgegeben. Bitte versuche es später erneut.',
    },
    guild: {
        missing_access: 'Kein Zugriff auf den Server.',
        bot_missing_access: 'Der Bot hat keinen Zugriff auf den Server.',
        banned: 'Dieser Server ist von der Nutzung des Dienstes ausgeschlossen.',
        data_not_found: 'Serverdaten nicht gefunden.',
        data_failed: 'Daten konnten nicht gefunden oder erstellt werden.',
        add_first: 'Füge Disping zuerst zu diesem Server hinzu.',
    },
    premium: {
        identity: 'Eine eigene Identität erfordert Disping Premium.',
        webhook: 'Eigene Webhooks erfordern Disping Premium.',
        crosspost: 'Crossposting erfordert Disping Premium.',
        remove_owner_only: 'Nur die Person, die Premium hier aktiviert hat, kann es entfernen.',
        x_beta: 'X ist in der Beta, daher können derzeit nur Premium-Server X-Konten verfolgen.',
        x_trial_limit:
            'Mit der kostenlosen Testversion kannst du bis zu {limit} X-Konten verfolgen. Alle 12 bekommst du, sobald deine erste Zahlung eingegangen ist.',
        slot_banned: 'Dieser Server kann Disping nicht nutzen.',
        slot_yours: 'Du hast Premium bereits auf diesem Server aktiviert.',
        slot_taken: 'Dieser Server hat bereits Premium.',
        slot_full: 'Alle {slots} deiner Premium-Server sind belegt. Entferne Premium zuerst von einem Server.',
        slot_none: 'Du hast noch kein Disping Premium.',
        discord_unreachable:
            'Discord war nicht erreichbar, um die Abos dieses Servers zu prüfen. Bitte versuche es in einer Minute erneut.',
    },
    billing: {
        card_unavailable: 'Kartenzahlungen sind noch nicht verfügbar. Du kannst vorerst in Discord abonnieren.',
        plan_unavailable: 'Dieser Tarif ist noch nicht verfügbar.',
        already_subscribed:
            'Du hast bereits ein Abo. Ändere oder verwalte deinen Tarif unter „Abrechnung verwalten“ in deinem Dashboard.',
        checkout_failed: 'Der Bezahlvorgang konnte nicht gestartet werden. Bitte versuche es in einer Minute erneut.',
        no_card_billing: 'Für dieses Konto wurde keine Kartenabrechnung gefunden.',
        portal_failed: 'Die Abrechnung konnte nicht geöffnet werden. Bitte versuche es in einer Minute erneut.',
        cancel_before_delete: 'Kündige dein Premium-Abo unter „Abrechnung verwalten“, bevor du deine Daten löschst.',
    },
    identity: {
        ratelimit_retry: 'Discord begrenzt diese Änderung gerade. Versuche es in {seconds} Sekunden erneut.',
        ratelimit: 'Discord begrenzt diese Änderung gerade. Versuche es später erneut.',
        too_fast: 'Du änderst das zu schnell. Versuche es in ein paar Sekunden erneut.',
        rejected: 'Discord hat die Änderung abgelehnt. Bitte versuche es erneut.',
    },
};
