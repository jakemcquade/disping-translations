module.exports = {
    missing_access: 'Korisnik nema dopuštenja za pristup poslužitelju.',
    ratelimit: 'Platforma trenutačno ograničava naše zahtjeve. Ovo je interni problem. Molimo prijavi ga.',
    vote_required: 'Moraš glasati za Disping kako bi koristio ovu značajku. Glasaj na https://disping.xyz/vote.',
    test_cooldown: 'Nedavno si već poslao testnu poruku! Pričekaj {cooldown} s.',
    internal_error: 'Interna pogreška poslužitelja.',
    bad_request: 'Neispravan zahtjev.',
    user: {
        limit: 'Dosegnuo si najveći broj računa za ovu platformu. Kupi Disping Premium da dodaš više.',
        not_found: 'Korisnik "{username}" ne postoji.',
        already_added: 'Korisnik "{username}" je već dodan.',
        private:
            '@{username} je privatan račun pa Disping ne može vidjeti njegove objave. Mogu se pratiti samo javni računi.',
    },
    channel: {
        not_found: 'Kanal nije pronađen. Provjeri može li Disping vidjeti odabrani kanal i slati poruke u njemu.',
        no_channel: 'Ovom računu nije dodan nijedan kanal ni webhook.',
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
        cooldown: 'Nedavno si već poslao testnu poruku! Pričekaj {cooldown} s.',
        failed: 'Slanje testne poruke nije uspjelo. Provjeri može li Disping vidjeti odabrani kanal i slati poruke u njemu.',
    },
    session: {
        not_found: 'Sesija nije pronađena.',
        expired: 'Sesija nije pronađena ili je istekla.',
        access_unconfirmed: 'Nije moguće potvrditi tvoj pristup putem Discorda. Pokušaj ponovno za minutu.',
        access_denied: 'Nemaš pristup ovom poslužitelju.',
    },
    login: {
        invalid_code: 'Neispravan ili istekao autorizacijski kod.',
        no_profile: 'Discord nije vratio profil. Pokušaj ponovno kasnije.',
        no_username: 'Discord nije vratio korisničko ime. Pokušaj ponovno kasnije.',
        no_guilds: 'Discord nije vratio poslužitelje. Pokušaj ponovno kasnije.',
    },
    guild: {
        missing_access: 'Nema pristupa poslužitelju.',
        bot_missing_access: 'Bot nema pristup poslužitelju.',
        banned: 'Ovom poslužitelju zabranjeno je korištenje usluge.',
        data_not_found: 'Podaci poslužitelja nisu pronađeni.',
        data_failed: 'Nije moguće pronaći ni stvoriti podatke.',
        add_first: 'Najprije dodaj Disping na ovaj poslužitelj.',
    },
    premium: {
        identity: 'Prilagođeni identitet zahtijeva Disping Premium.',
        webhook: 'Prilagođeni webhookovi zahtijevaju Disping Premium.',
        crosspost: 'Crossposting zahtijeva Disping Premium.',
        remove_owner_only: 'Premium može ukloniti samo osoba koja ga je ovdje uključila.',
        x_beta: 'X je u beta fazi, pa zasad samo Premium poslužitelji mogu pratiti X račune.',
        x_trial_limit:
            'Besplatna proba može pratiti do {limit} X računa. Svih 12 dobit ćeš čim prođe tvoja prva uplata.',
        slot_banned: 'Ovaj poslužitelj ne može koristiti Disping.',
        slot_yours: 'Već si uključio Premium na ovom poslužitelju.',
        slot_taken: 'Ovaj poslužitelj već ima Premium.',
        slot_full: 'Svi tvoji Premium poslužitelji ({slots}) su zauzeti. Najprije ukloni Premium s jednoga.',
        slot_none: 'Još nemaš Disping Premium.',
        discord_unreachable:
            'Nije moguće doći do Discorda radi provjere pretplata ovog poslužitelja. Pokušaj ponovno za minutu.',
    },
    billing: {
        card_unavailable: 'Plaćanje karticom još nije dostupno. Zasad se možeš pretplatiti na Discordu.',
        plan_unavailable: 'Ovaj paket još nije dostupan.',
        already_subscribed:
            'Već imaš pretplatu. Promijeni paket ili upravljaj njime u odjeljku Upravljanje naplatom na nadzornoj ploči.',
        checkout_failed: 'Nije moguće pokrenuti plaćanje. Pokušaj ponovno za minutu.',
        no_card_billing: 'Za ovaj račun nije pronađena naplata karticom.',
        portal_failed: 'Nije moguće otvoriti naplatu. Pokušaj ponovno za minutu.',
        cancel_before_delete:
            'Otkaži Premium pretplatu u odjeljku Upravljanje naplatom prije brisanja svojih podataka.',
    },
    identity: {
        ratelimit_retry: 'Discord ograničava ovu promjenu. Pokušaj ponovno za {seconds} s.',
        ratelimit: 'Discord ograničava ovu promjenu. Pokušaj ponovno kasnije.',
        too_fast: 'Prebrzo ovo mijenjaš. Pokušaj ponovno za nekoliko sekundi.',
        rejected: 'Discord je odbio promjenu. Pokušaj ponovno.',
    },
};
