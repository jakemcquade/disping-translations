# YouTube

Disping publikuje powiadomienie, gdy śledzony kanał YouTube doda film lub Short, rozpocznie premierę albo transmisję na żywo. Możesz wybrać, o czym chcesz być powiadamiany.

## Akceptowane formaty {#accepted-formats}

W polu **Nazwa użytkownika** wpisz jedną z poniższych wartości:

- Nazwa użytkownika kanału, z `@` lub bez, na przykład `@example`
- ID kanału, które zaczyna się od `UC`
- Nazwa ze starego niestandardowego adresu URL, czyli część po `youtube.com/c/`

## Co wywołuje powiadomienie {#what-triggers-a-notification}

- Nowy film lub Short.
- Premiera lub film na żywo. Domyślna wiadomość brzmi wtedy „is premiering” zamiast „just posted”. Domyślnie dzieje się to w chwili zaplanowania. Zobacz [Zaplanowane transmisje i premiery](/docs/platforms/youtube#scheduled-streams-and-premieres).

Każdą z tych opcji możesz wyłączyć w sekcji [Filtrowanie](/docs/platforms/youtube#filtering).

Powiadomienia są wysyłane w czasie rzeczywistym: YouTube przekazuje Disping każdy nowy film zaraz po publikacji, a Disping od razu go publikuje. Powiadomienie wywołują tylko filmy opublikowane w ciągu ostatnich 6 godzin.

Jeśli YouTube wyśle aktualizację filmu, który ma już powiadomienie, na przykład po zmianie tytułu, Disping edytuje istniejące powiadomienie zamiast publikować nowe. Powiadomienia o usuniętych filmach nie są edytowane.

## Filtrowanie {#filtering}

W ustawieniach konta rozwiń **O czym powiadamiać**. Przełączniki **Filmy**, **Transmisje na żywo** i **Shorts** określają, które materiały wywołują powiadomienie. Wszystkie trzy są domyślnie włączone i co najmniej jeden musi taki pozostać.

<table>
<thead><tr><th>Ustawienie</th><th>Obejmuje</th></tr></thead>
<tbody>
<tr><td>Filmy</td><td>Zwykłe filmy i premiery.</td></tr>
<tr><td>Transmisje na żywo</td><td>Transmisje na żywo, także zaplanowane. Nagranie zakończonej transmisji liczy się jako transmisja na żywo, więc nie wywołuje drugiego powiadomienia.</td></tr>
<tr><td>Shorts</td><td>Filmy opublikowane jako YouTube Shorts.</td></tr>
</tbody>
</table>

Na przykład wyłącz **Shorts**, aby otrzymywać tylko filmy i transmisje, albo wyłącz **Filmy** i **Shorts**, aby otrzymywać tylko transmisje. Jeśli Disping nie może ustalić, czy materiał to Short, traktuje go jak zwykły film.

## Zaplanowane transmisje i premiery {#scheduled-streams-and-premieres}

Domyślnie Disping publikuje zaplanowaną transmisję lub premierę, gdy tylko twórca ją zaplanuje. Aby publikować dopiero po rozpoczęciu, włącz **Czekaj na rozpoczęcie** w sekcji **O czym powiadamiać**.

Gdy to ustawienie jest włączone, Disping zaczyna sprawdzać 10 minut przed zaplanowaną godziną i publikuje w ciągu kilku minut od rozpoczęcia transmisji. Jeśli transmisja zostanie odwołana lub nie rozpocznie się w ciągu 12 godzin od zaplanowanej godziny, powiadomienie nie zostanie opublikowane.

## Opcje {#options}

- [Utwórz wątek](/docs/notifications/advanced#create-thread): obsługiwane.
- [Utwórz wydarzenie na żywo](/docs/notifications/advanced#create-live-event): obsługiwane dla premier i filmów na żywo.

## Tagi {#tags}

YouTube obsługuje tagi dla wszystkich platform oraz `{title}`, `{postType}` i `{postTypeWithGrammar}`. Zobacz [Tagi YouTube](/docs/notifications/messages#youtube).
