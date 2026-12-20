module.exports = {
    missing_access: 'Użytkownik nie ma uprawnień dostępu do serwera.',
    ratelimit: 'Platforma obecnie ogranicza nasze zapytania. To problem wewnętrzny. Prosimy, zgłoś go.',
    vote_required: 'Musisz zagłosować na Disping, aby korzystać z tej funkcji. Zagłosuj na https://disping.xyz/vote.',
    test_cooldown: 'Niedawno wysłano już wiadomość testową! Poczekaj {cooldown} s.',
    internal_error: 'Wewnętrzny błąd serwera.',
    bad_request: 'Nieprawidłowe żądanie.',
    user: {
        limit: 'Osiągnięto maksymalną liczbę kont dla tej platformy. Kup Disping Premium, aby dodać więcej.',
        not_found: 'Użytkownik „{username}” nie istnieje.',
        already_added: 'Użytkownik „{username}” został już dodany.',
        private:
            '@{username} to konto prywatne, więc Disping nie widzi jego postów. Śledzić można tylko konta publiczne.',
    },
    channel: {
        not_found:
            'Nie znaleziono kanału. Upewnij się, że Disping widzi wybrany kanał i może na nim wysyłać wiadomości.',
        no_channel: 'Do tego konta nie dodano żadnego kanału ani webhooka.',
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
        cooldown: 'Niedawno wysłano już wiadomość testową! Poczekaj {cooldown} s.',
        failed: 'Nie udało się wysłać wiadomości testowej. Upewnij się, że Disping widzi wybrany kanał i może na nim wysyłać wiadomości.',
    },
    session: {
        not_found: 'Nie znaleziono sesji.',
        expired: 'Nie znaleziono sesji lub wygasła.',
        access_unconfirmed: 'Nie udało się potwierdzić Twojego dostępu w Discordzie. Spróbuj ponownie za minutę.',
        access_denied: 'Nie masz dostępu do tego serwera.',
    },
    login: {
        invalid_code: 'Nieprawidłowy lub wygasły kod autoryzacji.',
        no_profile: 'Discord nie zwrócił profilu. Spróbuj ponownie później.',
        no_username: 'Discord nie zwrócił nazwy użytkownika. Spróbuj ponownie później.',
        no_guilds: 'Discord nie zwrócił listy serwerów. Spróbuj ponownie później.',
    },
    guild: {
        missing_access: 'Brak dostępu do serwera.',
        bot_missing_access: 'Bot nie ma dostępu do serwera.',
        banned: 'Ten serwer ma zakaz korzystania z usługi.',
        data_not_found: 'Nie znaleziono danych serwera.',
        data_failed: 'Nie udało się znaleźć ani utworzyć danych.',
        add_first: 'Najpierw dodaj Disping do tego serwera.',
    },
    premium: {
        identity: 'Własna tożsamość wymaga Disping Premium.',
        webhook: 'Własne webhooki wymagają Disping Premium.',
        crosspost: 'Crossposting wymaga Disping Premium.',
        remove_owner_only: 'Tylko osoba, która włączyła tu Premium, może je usunąć.',
        x_beta: 'X jest w wersji beta, więc na razie tylko serwery Premium mogą śledzić konta X.',
        x_trial_limit:
            'W bezpłatnym okresie próbnym można śledzić do {limit} kont X. Wszystkie 12 otrzymasz po zaksięgowaniu pierwszej płatności.',
        slot_banned: 'Ten serwer nie może korzystać z Disping.',
        slot_yours: 'Premium jest już przez Ciebie włączone na tym serwerze.',
        slot_taken: 'Ten serwer ma już Premium.',
        slot_full: 'Wszystkie Twoje serwery Premium ({slots}) są zajęte. Najpierw usuń Premium z jednego z nich.',
        slot_none: 'Nie masz jeszcze Disping Premium.',
        discord_unreachable:
            'Nie udało się połączyć z Discordem, aby sprawdzić subskrypcje tego serwera. Spróbuj ponownie za minutę.',
    },
    billing: {
        card_unavailable: 'Płatności kartą nie są jeszcze dostępne. Na razie możesz wykupić subskrypcję w Discordzie.',
        plan_unavailable: 'Ten plan nie jest jeszcze dostępny.',
        already_subscribed:
            'Masz już subskrypcję. Zmień plan lub zarządzaj nim w sekcji Zarządzaj płatnościami w panelu.',
        checkout_failed: 'Nie udało się rozpocząć płatności. Spróbuj ponownie za minutę.',
        no_card_billing: 'Nie znaleziono płatności kartą dla tego konta.',
        portal_failed: 'Nie udało się otworzyć płatności. Spróbuj ponownie za minutę.',
        cancel_before_delete: 'Anuluj subskrypcję Premium w sekcji Zarządzaj płatnościami, zanim usuniesz swoje dane.',
    },
    identity: {
        ratelimit_retry: 'Discord ogranicza tę zmianę. Spróbuj ponownie za {seconds} s.',
        ratelimit: 'Discord ogranicza tę zmianę. Spróbuj ponownie później.',
        too_fast: 'Zmieniasz to zbyt szybko. Spróbuj ponownie za kilka sekund.',
        rejected: 'Discord odrzucił zmianę. Spróbuj ponownie.',
    },
};
