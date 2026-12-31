# Własne webhooki

Domyślnie Disping publikuje powiadomienia we własnym imieniu. Z własnym webhookiem powiadomienia konta są publikowane przez webhook Discorda, z jego nazwą i awatarem. Ustawia się to osobno dla każdego konta.

## Utwórz webhook na Discordzie {#create-a-webhook-in-discord}

1. Na Discordzie otwórz ustawienia kanału, w którym chcesz publikować.
2. Przejdź do **Integracje** → **Webhooki** → **Nowy webhook**.
3. Ustaw nazwę i awatar webhooka. Będą ich używać powiadomienia.
4. Kliknij **Kopiuj adres URL webhooka**.

## Dodaj webhook do konta {#add-the-webhook-to-an-account}

1. W panelu kliknij konto.
2. Rozwiń **Zaawansowane** i wklej adres URL w polu **Webhook**. Adres jest ukryty jako kropki; kliknij ikonę oka, aby go pokazać.
3. Upewnij się, że **Kanał** to ten sam kanał, co w webhooku.
4. Kliknij **Zapisz zmiany**.

Aby przestać używać webhooka, wyczyść pole i zapisz.

## Wymagania {#requirements}

- Adres URL musi zaczynać się od `https://discord.com/api/webhooks/` i mieć najwyżej 250 znaków.
- Dodanie lub zmiana webhooka wymaga [Disping Premium](/docs/premium).
- Webhooki dodane, zanim stały się funkcją Premium, dalej działają na darmowych serwerach i nadal można je usunąć. Zmiana na inny webhook wymaga Premium.
- Po zakończeniu Premium skonfigurowane już webhooki dalej działają.

## Działanie {#behavior}

- Jeśli wybrany kanał jest wątkiem, webhook publikuje w tym wątku.
- Jeśli publikacja przez webhook się nie powiedzie, na przykład dlatego, że go usunięto, Disping opublikuje powiadomienie na wybranym kanale we własnym imieniu.
- Powiadomienia z webhooka zachowują jego nazwę i awatar, nawet jeśli serwer ma [własną tożsamość](/docs/custom-identity).
- Disping edytuje powiadomienia z YouTube przez ten sam webhook, gdy zmienią się dane filmu, więc nie usuwaj webhooka po publikacji.
