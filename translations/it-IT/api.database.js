module.exports = {
    missing_access: "L'utente non ha i permessi per accedere al server.",
    ratelimit: "La piattaforma sta limitando le nostre richieste. È un problema interno. Per favore, segnalacelo.",
    vote_required: "Devi votare per Disping per usare questa funzione. Visita https://disping.xyz/vote per votare.",
    test_cooldown: "Hai già inviato un messaggio di prova di recente! Attendi {cooldown} secondi.",
    internal_error: "Errore interno del server.",
    bad_request: "Richiesta non valida.",
    user: {
        limit: "Hai raggiunto il numero massimo di account per questo social. Passa a Disping Premium per aggiungerne altri.",
        not_found: "L'utente \"{username}\" non esiste.",
        already_added: "L'utente \"{username}\" è già stato aggiunto.",
        private: "@{username} è un account privato, quindi Disping non può vederne i post. Si possono seguire solo account pubblici."
    },
    channel: {
        not_found: "Canale non trovato. Assicurati che Disping possa vedere il canale selezionato e inviarvi messaggi.",
        no_channel: "Nessun canale o webhook è stato aggiunto a questo account.",
        gone: "Il canale è stato eliminato o Disping non può vederlo",
        missing: "Permesso mancante: {permissions} in #{channel}",
        missing_here: "Permesso mancante: {permissions} in questo canale",
        rejected: "Discord ha rifiutato il messaggio"
    },
    permission: {
        ViewChannel: "Visualizzare il canale",
        SendMessages: "Inviare messaggi"
    },
    test: {
        cooldown: "Hai già inviato un messaggio di prova di recente! Attendi {cooldown} secondi.",
        failed: "Impossibile inviare il messaggio di prova. Assicurati che Disping possa vedere il canale selezionato e inviarvi messaggi."
    },
    session: {
        not_found: "Sessione non trovata.",
        expired: "Sessione non trovata o scaduta.",
        access_unconfirmed: "Impossibile confermare il tuo accesso con Discord. Riprova tra un minuto.",
        access_denied: "Non hai accesso a questo server."
    },
    login: {
        invalid_code: "Codice di autorizzazione non valido o scaduto.",
        no_profile: "Discord non ha restituito alcun profilo. Riprova più tardi.",
        no_username: "Discord non ha restituito il nome utente. Riprova più tardi.",
        no_guilds: "Discord non ha restituito i server. Riprova più tardi."
    },
    guild: {
        missing_access: "Accesso al server mancante.",
        bot_missing_access: "Il bot non ha accesso al server.",
        banned: "Questo server è bandito dal servizio.",
        data_not_found: "Dati del server non trovati.",
        data_failed: "Impossibile trovare o creare i dati.",
        add_first: "Aggiungi prima Disping a questo server."
    },
    premium: {
        identity: "L'identità personalizzata richiede Disping Premium.",
        webhook: "I webhook personalizzati richiedono Disping Premium.",
        crosspost: "Il crossposting richiede Disping Premium.",
        remove_owner_only: "Solo chi ha attivato Premium qui può rimuoverlo.",
        x_beta: "X è in beta, quindi per ora solo i server Premium possono seguire account X.",
        x_trial_limit: "Le prove gratuite possono seguire fino a {limit} account X. Li avrai tutti e 12 non appena il primo pagamento andrà a buon fine.",
        slot_banned: "Questo server non può usare Disping.",
        slot_yours: "Hai già attivato Premium su questo server.",
        slot_taken: "Questo server ha già Premium.",
        slot_full: "Tutti i tuoi {slots} server Premium sono in uso. Rimuovi prima Premium da uno di essi.",
        slot_none: "Non hai ancora Disping Premium.",
        discord_unreachable: "Impossibile contattare Discord per controllare gli abbonamenti di questo server. Riprova tra un minuto."
    },
    billing: {
        card_unavailable: "I pagamenti con carta non sono ancora disponibili. Per ora puoi abbonarti su Discord.",
        plan_unavailable: "Questo piano non è ancora disponibile.",
        already_subscribed: "Hai già un abbonamento. Cambia o gestisci il tuo piano da Gestisci fatturazione nella tua dashboard.",
        checkout_failed: "Impossibile avviare il pagamento. Riprova tra un minuto.",
        no_card_billing: "Nessuna fatturazione con carta trovata per questo account.",
        portal_failed: "Impossibile aprire la fatturazione. Riprova tra un minuto.",
        cancel_before_delete: "Annulla il tuo abbonamento Premium da Gestisci fatturazione prima di eliminare i tuoi dati."
    },
    validation: {
        social_missing: "Seleziona un social da seguire.",
        social_invalid: "Il social non è valido.",
        social_unknown: "Social non valido.",
        author_max: "L'autore non può superare i 256 caratteri.",
        author_url_invalid: "L'URL dell'autore deve essere un URL valido o {author.avatar}.",
        author_url_max: "L'URL dell'autore non può superare i 256 caratteri.",
        title_max: "Il titolo non può superare i 256 caratteri.",
        description_max: "La descrizione non può superare i 4096 caratteri.",
        footer_max: "Il piè di pagina non può superare i 1024 caratteri.",
        thumbnail_invalid: "La miniatura deve essere un URL https:// o {author.avatar}.",
        thumbnail_max: "L'URL della miniatura non può superare i 512 caratteri.",
        keywords_max: "Le parole chiave non possono superare i 500 caratteri.",
        blocked_keywords_max: "Le parole chiave bloccate non possono superare i 500 caratteri.",
        color_invalid: "Colore non valido o non supportato.",
        content_type_required: "Seleziona almeno un tipo di contenuto per le notifiche.",
        channel_invalid: "Seleziona un canale valido a cui inviare i post. Se usi il nuovo sistema di webhook, funge da opzione di riserva.",
        username_invalid: "Inserisci un nome utente valido, tra 1 e 50 caratteri.",
        role_invalid: "Seleziona un ruolo valido da menzionare.",
        message_min: "Il messaggio deve contenere almeno 5 caratteri.",
        message_max: "Il messaggio non può superare i 1500 caratteri.",
        webhook_url: "Il webhook deve essere un URL valido.",
        webhook_max: "L'URL del webhook non può superare i 250 caratteri.",
        webhook_discord: "L'URL del webhook deve essere un webhook Discord valido.",
        name_empty: "Il nome non può essere vuoto.",
        name_max: "Il nome non può superare i {max} caratteri.",
        name_blocked: "Questo nome non è consentito.",
        avatar_type: "L'avatar deve essere un'immagine PNG, JPEG, WebP o GIF.",
        avatar_size: "L'avatar deve pesare al massimo 256 KB.",
        bio_max: "La bio non può superare i {max} caratteri."
    },
    identity: {
        ratelimit_retry: "Discord sta limitando questa modifica. Riprova tra {seconds} secondi.",
        ratelimit: "Discord sta limitando questa modifica. Riprova più tardi.",
        too_fast: "Stai cambiando questa impostazione troppo in fretta. Riprova tra qualche secondo.",
        rejected: "Discord ha rifiutato la modifica. Riprova.",
        missing_nickname_permission: "Disping ha bisogno del permesso Cambiare nickname in questo server.",
        invalid_image: "Discord non è riuscito a usare questa immagine.",
        reset_partial: "Avatar e bio rimossi. Disping ha bisogno del permesso Cambiare nickname per rimuovere il suo nickname, oppure puoi reimpostarlo nelle impostazioni del server."
    }
};
