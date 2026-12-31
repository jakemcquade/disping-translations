# Opcje zaawansowane

Ta strona opisuje opcje w sekcji **Zaawansowane** ustawień konta. Kliknij **Zaawansowane**, aby ją rozwinąć.

O polu **Webhook** przeczytasz na stronie [Własne webhooki](/docs/notifications/webhooks).

## Crossposting {#crosspost}

Gdy **Crossposting** jest włączony, Disping rozsyła każde nowe powiadomienie, więc otrzymują je także serwery obserwujące kanał.

- Wymaga [Disping Premium](/docs/premium). Po zakończeniu Premium powiadomienia nie są już crosspostowane.
- Dostępne tylko wtedy, gdy wybrany kanał jest kanałem ogłoszeń. Dla innych kanałów przełącznik jest nieaktywny.
- Powiadomienia wysyłane przez [własny webhook](/docs/notifications/webhooks) wymagają do rozsyłania uprawnienia **Zarządzanie wiadomościami**.

## Utwórz wątek {#create-thread}

Gdy opcja **Utwórz wątek** jest włączona, Disping tworzy przy każdym nowym powiadomieniu wątek o nazwie „Discussion”. Wątek jest archiwizowany po 60 minutach bez aktywności.

- Dostępne dla wszystkich platform.
- Działa na kanałach tekstowych i kanałach ogłoszeń.
- Wymaga uprawnienia **Tworzenie publicznych wątków**. Jeśli Disping go nie ma, powiadomienie i tak zostanie opublikowane, ale bez wątku.

## Utwórz wydarzenie na żywo {#create-live-event}

Gdy opcja **Utwórz wydarzenie na żywo** jest włączona, Disping tworzy zaplanowane wydarzenie Discorda, gdy konto rozpoczyna transmisję. Wydarzenie nosi nazwę `[LIVE]`, po której następuje nazwa użytkownika, prowadzi do transmisji i używa jej miniatury jako obrazu. Jego koniec jest zaplanowany na dwie godziny po rozpoczęciu.

- Dostępne dla YouTube, Twitch, Kick, TikTok i Rumble. Na YouTube wydarzenia są tworzone tylko dla premier i filmów na żywo. Na Rumble tylko dla transmisji na żywo.
- Wymaga uprawnienia **Zarządzanie wydarzeniami**. Jeśli Disping go nie ma, powiadomienie i tak zostanie opublikowane, ale bez wydarzenia.

Opcja pojawia się tylko na platformach, które ją obsługują.
