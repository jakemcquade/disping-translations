module.exports = {
    missing_access: "L'utente non ha i permessi per accedere al server.",
    ratelimit: 'La piattaforma sta limitando le nostre richieste. È un problema interno. Per favore, segnalacelo.',
    vote_required: 'Devi votare per Disping per usare questa funzione. Visita https://disping.xyz/vote per votare.',
    test_cooldown: 'Hai già inviato un messaggio di prova di recente! Attendi {cooldown} secondi.',
    internal_error: 'Errore interno del server.',
    bad_request: 'Richiesta non valida.',
    user: {
        limit: 'Hai raggiunto il numero massimo di account per questo social. Passa a Disping Premium per aggiungerne altri.',
        not_found: 'L\'utente "{username}" non esiste.',
        already_added: 'L\'utente "{username}" è già stato aggiunto.',
        private:
            '@{username} è un account privato, quindi Disping non può vederne i post. Si possono seguire solo account pubblici.',
    },
    channel: {
        not_found: 'Canale non trovato. Assicurati che Disping possa vedere il canale selezionato e inviarvi messaggi.',
        no_channel: 'Nessun canale o webhook è stato aggiunto a questo account.',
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
        cooldown: 'Hai già inviato un messaggio di prova di recente! Attendi {cooldown} secondi.',
        failed: 'Impossibile inviare il messaggio di prova. Assicurati che Disping possa vedere il canale selezionato e inviarvi messaggi.',
    },
    session: {
        not_found: 'Sessione non trovata.',
        expired: 'Sessione non trovata o scaduta.',
        access_unconfirmed: 'Impossibile confermare il tuo accesso con Discord. Riprova tra un minuto.',
        access_denied: 'Non hai accesso a questo server.',
    },
    login: {
        invalid_code: 'Codice di autorizzazione non valido o scaduto.',
        no_profile: 'Discord non ha restituito alcun profilo. Riprova più tardi.',
        no_username: 'Discord non ha restituito il nome utente. Riprova più tardi.',
        no_guilds: 'Discord non ha restituito i server. Riprova più tardi.',
    },
    guild: {
        missing_access: 'Accesso al server mancante.',
        bot_missing_access: 'Il bot non ha accesso al server.',
        banned: 'Questo server è bandito dal servizio.',
        data_not_found: 'Dati del server non trovati.',
        data_failed: 'Impossibile trovare o creare i dati.',
        add_first: 'Aggiungi prima Disping a questo server.',
    },
    premium: {
        identity: "L'identità personalizzata richiede Disping Premium.",
        webhook: 'I webhook personalizzati richiedono Disping Premium.',
        crosspost: 'Il crossposting richiede Disping Premium.',
        remove_owner_only: 'Solo chi ha attivato Premium qui può rimuoverlo.',
        x_beta: 'X è in beta, quindi per ora solo i server Premium possono seguire account X.',
        x_trial_limit:
            'Le prove gratuite possono seguire fino a {limit} account X. Li avrai tutti e 12 non appena il primo pagamento andrà a buon fine.',
        slot_banned: 'Questo server non può usare Disping.',
        slot_yours: 'Hai già attivato Premium su questo server.',
        slot_taken: 'Questo server ha già Premium.',
        slot_full: 'Tutti i tuoi {slots} server Premium sono in uso. Rimuovi prima Premium da uno di essi.',
        slot_none: 'Non hai ancora Disping Premium.',
        discord_unreachable:
            'Impossibile contattare Discord per controllare gli abbonamenti di questo server. Riprova tra un minuto.',
    },
    billing: {
        card_unavailable: 'I pagamenti con carta non sono ancora disponibili. Per ora puoi abbonarti su Discord.',
        plan_unavailable: 'Questo piano non è ancora disponibile.',
        already_subscribed:
            'Hai già un abbonamento. Cambia o gestisci il tuo piano da Gestisci fatturazione nella tua dashboard.',
        checkout_failed: 'Impossibile avviare il pagamento. Riprova tra un minuto.',
        no_card_billing: 'Nessuna fatturazione con carta trovata per questo account.',
        portal_failed: 'Impossibile aprire la fatturazione. Riprova tra un minuto.',
        cancel_before_delete:
            'Annulla il tuo abbonamento Premium da Gestisci fatturazione prima di eliminare i tuoi dati.',
    },
    identity: {
        ratelimit_retry: 'Discord sta limitando questa modifica. Riprova tra {seconds} secondi.',
        ratelimit: 'Discord sta limitando questa modifica. Riprova più tardi.',
        too_fast: 'Stai cambiando questa impostazione troppo in fretta. Riprova tra qualche secondo.',
        rejected: 'Discord ha rifiutato la modifica. Riprova.',
    },
};
