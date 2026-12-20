module.exports = {
    missing_access: "Brukeren mangler tillatelse til å få tilgang til serveren.",
    ratelimit: "Plattformen begrenser forespørslene våre akkurat nå. Dette er et internt problem. Vennligst rapporter det.",
    vote_required: "Du må stemme på Disping for å bruke denne funksjonen. Gå til https://disping.xyz/vote for å stemme.",
    test_cooldown: "Du har nylig sendt en testmelding! Vent {cooldown} sekunder.",
    internal_error: "Intern serverfeil.",
    bad_request: "Ugyldig forespørsel.",
    user: {
        limit: "Du har nådd maks antall kontoer for denne plattformen. Kjøp Disping Premium for å legge til flere.",
        not_found: "Brukeren «{username}» finnes ikke.",
        already_added: "Brukeren «{username}» er allerede lagt til.",
        private: "@{username} er en privat konto, så Disping kan ikke se innleggene. Bare offentlige kontoer kan følges."
    },
    channel: {
        not_found: "Fant ikke kanalen. Sørg for at Disping kan se den valgte kanalen og sende meldinger der.",
        no_channel: "Ingen kanal eller webhook er lagt til for denne kontoen.",
        gone: "Kanalen er slettet, eller Disping kan ikke se den",
        missing: "Mangler {permissions} i #{channel}",
        missing_here: "Mangler {permissions} i denne kanalen",
        rejected: "Discord avviste meldingen"
    },
    permission: {
        ViewChannel: "Se kanal",
        SendMessages: "Send meldinger"
    },
    test: {
        cooldown: "Du har nylig sendt en testmelding! Vent {cooldown} sekunder.",
        failed: "Kunne ikke sende testmeldingen. Sørg for at Disping kan se den valgte kanalen og sende meldinger der."
    },
    session: {
        not_found: "Fant ikke økten.",
        expired: "Fant ikke økten, eller den er utløpt.",
        access_unconfirmed: "Kunne ikke bekrefte tilgangen din hos Discord. Prøv igjen om et minutt.",
        access_denied: "Du har ikke tilgang til denne serveren."
    },
    login: {
        invalid_code: "Ugyldig eller utløpt autorisasjonskode.",
        no_profile: "Discord returnerte ingen profil. Prøv igjen senere.",
        no_username: "Discord returnerte ikke brukernavnet. Prøv igjen senere.",
        no_guilds: "Discord returnerte ikke serverne. Prøv igjen senere."
    },
    guild: {
        missing_access: "Mangler tilgang til serveren.",
        bot_missing_access: "Boten mangler tilgang til serveren.",
        banned: "Denne serveren er utestengt fra tjenesten.",
        data_not_found: "Fant ikke serverdata.",
        data_failed: "Kunne ikke finne eller opprette data.",
        add_first: "Legg til Disping på denne serveren først."
    },
    premium: {
        identity: "Egen identitet krever Disping Premium.",
        webhook: "Egne webhooks krever Disping Premium.",
        crosspost: "Kryssposting krever Disping Premium.",
        remove_owner_only: "Bare personen som aktiverte Premium her, kan fjerne det.",
        x_beta: "X er i beta, så foreløpig kan bare Premium-servere følge X-kontoer.",
        x_trial_limit: "Gratis prøveperioder kan følge opptil {limit} X-kontoer. Du får alle 12 så snart den første betalingen går gjennom.",
        slot_banned: "Denne serveren kan ikke bruke Disping.",
        slot_yours: "Du har allerede aktivert Premium på denne serveren.",
        slot_taken: "Denne serveren har allerede Premium.",
        slot_full: "Alle de {slots} Premium-serverne dine er i bruk. Fjern Premium fra én først.",
        slot_none: "Du har ikke Disping Premium ennå.",
        discord_unreachable: "Kunne ikke nå Discord for å sjekke abonnementene til denne serveren. Prøv igjen om et minutt."
    },
    billing: {
        card_unavailable: "Kortbetaling er ikke tilgjengelig ennå. Foreløpig kan du abonnere i Discord.",
        plan_unavailable: "Denne planen er ikke tilgjengelig ennå.",
        already_subscribed: "Du har allerede et abonnement. Endre eller administrer planen din under Administrer fakturering i dashbordet.",
        checkout_failed: "Kunne ikke starte betalingen. Prøv igjen om et minutt.",
        no_card_billing: "Fant ingen kortfakturering for denne kontoen.",
        portal_failed: "Kunne ikke åpne fakturering. Prøv igjen om et minutt.",
        cancel_before_delete: "Avslutt Premium-abonnementet ditt under Administrer fakturering før du sletter dataene dine."
    },
    validation: {
        social_missing: "Velg en plattform du vil følge.",
        social_invalid: "Plattformen er ugyldig.",
        social_unknown: "Ugyldig plattform.",
        author_max: "Forfatter kan ikke være lengre enn 256 tegn.",
        author_url_invalid: "Forfatter-URL-en må være en gyldig URL eller {author.avatar}.",
        author_url_max: "Forfatter-URL-en kan ikke være lengre enn 256 tegn.",
        title_max: "Tittelen kan ikke være lengre enn 256 tegn.",
        description_max: "Beskrivelsen kan ikke være lengre enn 4096 tegn.",
        footer_max: "Bunnteksten kan ikke være lengre enn 1024 tegn.",
        thumbnail_invalid: "Miniatyrbildet må være en https://-URL eller {author.avatar}.",
        thumbnail_max: "URL-en til miniatyrbildet kan ikke være lengre enn 512 tegn.",
        keywords_max: "Nøkkelordene kan ikke være lengre enn 500 tegn.",
        blocked_keywords_max: "De blokkerte nøkkelordene kan ikke være lengre enn 500 tegn.",
        color_invalid: "Ugyldig eller ikke-støttet farge.",
        content_type_required: "Velg minst én type innhold å varsle om.",
        channel_invalid: "Velg en gyldig kanal å sende innlegg til. Hvis du bruker det nye webhook-systemet, fungerer den som reserve.",
        username_invalid: "Skriv inn et gyldig brukernavn på 1–50 tegn.",
        role_invalid: "Velg en gyldig rolle å pinge.",
        message_min: "Meldingen må være minst 5 tegn.",
        message_max: "Meldingen kan ikke være lengre enn 1500 tegn.",
        webhook_url: "Webhooken må være en gyldig URL.",
        webhook_max: "Webhook-URL-en kan ikke være lengre enn 250 tegn.",
        webhook_discord: "Webhook-URL-en må være en gyldig Discord-webhook.",
        name_empty: "Navnet kan ikke være tomt.",
        name_max: "Navnet kan ikke være lengre enn {max} tegn.",
        name_blocked: "Dette navnet er ikke tillatt.",
        avatar_type: "Avataren må være et PNG-, JPEG-, WebP- eller GIF-bilde.",
        avatar_size: "Avataren må være 256 KB eller mindre.",
        bio_max: "Bioen kan ikke være lengre enn {max} tegn."
    },
    identity: {
        ratelimit_retry: "Discord begrenser denne endringen. Prøv igjen om {seconds} sekunder.",
        ratelimit: "Discord begrenser denne endringen. Prøv igjen senere.",
        too_fast: "Du endrer dette for raskt. Prøv igjen om noen sekunder.",
        rejected: "Discord avviste endringen. Prøv igjen.",
        missing_nickname_permission: "Disping trenger tillatelsen Endre kallenavn på denne serveren.",
        invalid_image: "Discord kunne ikke bruke dette bildet.",
        reset_partial: "Avataren og bioen er fjernet. Disping trenger tillatelsen Endre kallenavn for å fjerne kallenavnet sitt, eller du kan tilbakestille det i serverinnstillingene."
    }
};
