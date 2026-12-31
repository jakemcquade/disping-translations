# TikTok

Disping publikuje powiadomienie, gdy śledzony twórca na TikToku doda nowy film lub rozpocznie LIVE.

## Akceptowane formaty {#accepted-formats}

Wpisz nazwę użytkownika, czyli część po `tiktok.com/@`, z `@` lub bez. Działa też pełny link do profilu, na przykład `https://www.tiktok.com/@username`.

Nazwa użytkownika nie zawsze jest taka sama jak nazwa widoczna w profilu. Jeśli Disping nie może znaleźć konta, skopiuj nazwę użytkownika z linku do profilu.

## Co wywołuje powiadomienie {#what-triggers-a-notification}

- **Nowy film.** Filmy opublikowane w ciągu ostatnich 6 godzin są ogłaszane raz.
- **Rozpoczęcie LIVE.** Każda transmisja jest ogłaszana raz, z tytułem i liczbą widzów.

Disping sprawdza konta TikTok według harmonogramu, zamiast otrzymywać aktualizacje natychmiast. Konta, które niedawno publikowały lub transmitowały, są sprawdzane co 1 do 3 minut, a konta od dawna nieaktywne rzadziej. Powiadomienie może dotrzeć kilka minut po dodaniu filmu lub rozpoczęciu transmisji. Na serwerach z [Premium](/docs/premium) każde konto TikTok jest sprawdzane mniej więcej raz na minutę.

## Filtrowanie {#filtering}

W ustawieniach konta rozwiń **O czym powiadamiać**. Przełączniki **Filmy** i **Transmisje LIVE** określają, co wywołuje powiadomienie. Oba są domyślnie włączone i co najmniej jeden musi taki pozostać.

## Opcje {#options}

- [Utwórz wydarzenie na żywo](/docs/notifications/advanced#create-live-event): obsługiwane dla transmisji LIVE.
- [Utwórz wątek](/docs/notifications/advanced#create-thread): obsługiwane.

## Tagi {#tags}

TikTok obsługuje tagi dla wszystkich platform oraz te poniżej. Zobacz [Tagi wiadomości](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Tag</th><th>Zastępowany przez</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Pierwszy wiersz opisu filmu lub tytuł LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> lub <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> lub <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Liczba widzów LIVE w chwili ogłoszenia transmisji, na przykład <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Skrócona liczba widzów, na przykład <code>1.5k</code></td></tr>
</tbody>
</table>
