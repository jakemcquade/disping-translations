# Mastodon

Disping publikuje powiadomienie, gdy śledzone konto Mastodon opublikuje lub podbije post.

## Akceptowane formaty {#accepted-formats}

Wpisz pełną nazwę konta wraz z serwerem, z początkowym `@` lub bez, na przykład `user@mastodon.social`. Możesz też wkleić adres URL profilu, na przykład `https://mastodon.social/@user`. Nazwa bez serwera, taka jak `user`, nie jest akceptowana, ponieważ Disping musi wiedzieć, na którym serwerze jest konto.

## Co wywołuje powiadomienie {#what-triggers-a-notification}

Nowy post lub podbicie. Odpowiedzi nie wywołują powiadomień, a posty starsze niż 6 godzin są pomijane. Disping sprawdza śledzone konta Mastodon po kolei, więc opóźnienie zależy od liczby kont Mastodon śledzonych na wszystkich serwerach.

## Opcje {#options}

[Utwórz wątek](/docs/notifications/advanced#create-thread): obsługiwane. Wydarzenia na żywo nie są obsługiwane dla Mastodon.

## Tagi {#tags}

Mastodon obsługuje [tagi dla wszystkich platform](/docs/notifications/messages#tags-for-every-platform).
