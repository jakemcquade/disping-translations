module.exports = {
    missing_access: "L'utente non ha i permessi per accedere al server.",
    ratelimit:
        'La piattaforma è attualmente soggetta a limitazioni di velocità. Questo è un problema interno. Segnalalo per favore.',
    vote_required: 'Devi votare per Disping per usare questa funzione. Visita https://disping.xyz/vote per votare.',
    test_cooldown: 'Hai già inviato un messaggio di test di recente! Attendi {cooldown} secondi.',
    internal_error: 'Internal server error.',
    bad_request: 'Bad request.',
    user: {
        limit: 'Hai raggiunto il numero massimo di utenti che puoi aggiungere per questo social. Acquista Disping premium per aggiungerne altri.',
        not_found: 'L\'utente "{username}" non esiste.',
        already_added: 'L\'utente "{username}" è già stato aggiunto.',
        private:
            "@{username} is a private account, so Disping can't see its posts. Only public accounts can be tracked.",
    },
    channel: {
        not_found:
            'Impossibile trovare il canale. Assicurati che Disping possa inviare messaggi e visualizzare il canale selezionato.',
        no_channel: 'Nessun canale/webhook è stato aggiunto a questo utente.',
    },
    test: {
        cooldown: 'Hai già inviato un messaggio di test di recente! Attendi {cooldown} secondi.',
        failed: 'Impossibile inviare il messaggio di test. Assicurati che Disping possa inviare messaggi e visualizzare il canale selezionato.',
    },
    session: {
        not_found: 'Session not found.',
        expired: 'Session not found or expired.',
        access_unconfirmed: "Couldn't confirm your access with Discord. Please try again in a minute.",
        access_denied: "You don't have access to this server.",
    },
    login: {
        invalid_code: 'Invalid or expired authorization code.',
        no_profile: 'No profile returned from Discord. Please try again later.',
        no_username: 'Username not returned from Discord. Please try again later.',
        no_guilds: 'Guilds not returned from Discord. Please try again later.',
    },
    guild: {
        missing_access: 'Missing access to server.',
        bot_missing_access: 'Bot missing access to server.',
        banned: 'Guild is banned from using the service.',
        data_not_found: 'Failed to find server data.',
        data_failed: 'Failed to find/create data.',
        add_first: 'Add Disping to this server first.',
    },
    premium: {
        identity: 'Custom identity requires Disping Premium.',
        webhook: 'Custom webhooks require Disping Premium.',
        crosspost: 'Crossposting requires Disping Premium.',
        remove_owner_only: 'Only the person who enabled Premium here can remove it.',
        x_beta: 'X is in beta, so only Premium servers can track X accounts right now.',
        x_trial_limit:
            "Free trials can track up to {limit} X accounts. You'll get all 12 once your first payment goes through.",
        slot_banned: "This server can't use Disping.",
        slot_yours: 'You already put Premium on this server.',
        slot_taken: 'This server already has Premium.',
        slot_full: 'All {slots} of your Premium servers are in use. Remove Premium from one first.',
        slot_none: "You don't have Disping Premium yet.",
        discord_unreachable:
            "Couldn't reach Discord to check this server's subscriptions. Please try again in a minute.",
    },
    billing: {
        card_unavailable: "Card payments aren't available yet. You can subscribe in Discord for now.",
        plan_unavailable: "This plan isn't available yet.",
        already_subscribed:
            'You already have a subscription. Change or manage your plan from Manage billing in your dashboard.',
        checkout_failed: "Couldn't start checkout. Please try again in a minute.",
        no_card_billing: 'No card billing found for this account.',
        portal_failed: "Couldn't open billing. Please try again in a minute.",
        cancel_before_delete: 'Cancel your Premium subscription from Manage billing before deleting your data.',
    },
    identity: {
        ratelimit_retry: 'Discord is rate limiting this change. Try again in {seconds} seconds.',
        ratelimit: 'Discord is rate limiting this change. Try again later.',
        too_fast: "You're changing this too fast. Try again in a few seconds.",
        rejected: 'Discord rejected the change. Please try again.',
    },
};
