# Własne wiadomości

Każde śledzone konto ma własną wiadomość powiadomienia. Ta strona wyjaśnia, jak ją edytować, i podaje dostępne tagi.

## Edytuj wiadomość {#edit-the-message}

1. Kliknij konto na liście kont.
2. Edytuj tekst w sekcji **Wiadomość**.
3. Kliknij **Zapisz zmiany**.

Wiadomość musi mieć od **5 do 1500 znaków**. Po wypełnieniu tagów wiadomości dłuższe niż 2000 znaków, czyli limit Discorda, są skracane. Podgląd pod ustawieniami aktualizuje się podczas pisania.

## Domyślne wiadomości {#default-messages}

Jeśli nie zmienisz wiadomości, Disping użyje domyślnej dla platformy:

<table>
<thead><tr><th>Platforma</th><th>Domyślna wiadomość</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code>, a po tym <code>{post.link}</code> w nowym wierszu</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code>, a po tym <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code>, a po tym <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code>, a po tym <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code>, a po tym <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code>, a po tym <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code>, a po tym <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code>, a po tym <code>{post.link}</code></td></tr>
</tbody>
</table>

## Formatowanie {#formatting}

Wiadomość jest publikowana jako zwykła wiadomość Discorda, więc działa Markdown Discorda: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` i linki.

Podczas pisania w polu wiadomości te znaki otwierają podpowiedzi obok kursora:

- `@` na początku słowa podpowiada role. Wpisz część nazwy roli, aby zawęzić listę. Wybranie roli wstawia jej wzmiankę.
- `#` na początku słowa podpowiada kanały. Wybranie kanału wstawia jego wzmiankę.
- `{` podpowiada tagi, nawet tuż po innym tekście, na przykład `**{`.

Użyj **↑** i **↓**, aby poruszać się po podpowiedziach, **Enter** lub **Tab**, aby wstawić jedną z nich, i **Esc**, aby zamknąć listę. Możesz też kliknąć podpowiedź.

**Podgląd w Discordzie** pod ustawieniami pokazuje, jak będzie wyglądać wiadomość, z tagami zastąpionymi przykładowymi danymi.

## Tagi {#tags}

Tagi to symbole zastępcze w nawiasach klamrowych. Przy wysyłaniu powiadomienia Disping zastępuje każdy tag jego wartością. Tagi, które nie istnieją dla danej platformy, pozostają w wiadomości bez zmian.

Tagi działają też w tekście autora, tytule i opisie embeda. Zobacz [Embedy](/docs/notifications/embeds).

### Tagi dla wszystkich platform {#tags-for-every-platform}

<table>
<thead><tr><th>Tag</th><th>Zastępowany przez</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>Wzmianka roli wybranej dla konta lub nic, jeśli nie wybrano roli</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>Nazwa użytkownika konta</td></tr>
<tr><td><code>{author.username}</code></td><td>Nazwa użytkownika konta</td></tr>
<tr><td><code>{author.name}</code></td><td>Wyświetlana nazwa konta lub nazwa użytkownika, jeśli jej nie ma</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>Wyświetlana nazwa, a po niej nazwa użytkownika, na przykład <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>URL awatara konta</td></tr>
<tr><td><code>{post.title}</code></td><td>Tytuł posta, filmu lub transmisji</td></tr>
<tr><td><code>{post.description}</code></td><td>Opis posta, filmu lub transmisji</td></tr>
<tr><td><code>{post.link}</code></td><td>Link do posta, filmu lub transmisji</td></tr>
<tr><td><code>{link}</code></td><td>To samo co <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Tag</th><th>Zastępowany przez</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Tytuł filmu</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> dla premiery lub filmu na żywo, w innych przypadkach <code>post</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> dla premiery lub filmu na żywo, w innych przypadkach <code>just posted</code></td></tr>
</tbody>
</table>

### Twitch i Kick {#twitch-and-kick}

<table>
<thead><tr><th>Tag</th><th>Zastępowany przez</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Tytuł transmisji</td></tr>
<tr><td><code>{game}</code></td><td>Kategoria transmisji lub <code>Just Chatting</code>, jeśli jej nie ustawiono</td></tr>
<tr><td><code>{category}</code></td><td>To samo co <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code>, a po tym kategoria, lub <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>To samo co <code>{formattedCategory}</code>, z pogrubioną kategorią</td></tr>
<tr><td><code>{viewers}</code></td><td>Liczba widzów, na przykład <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Skrócona liczba widzów, na przykład <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Tag</th><th>Zastępowany przez</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Pierwszy wiersz opisu filmu lub tytuł LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> lub <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> lub <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Liczba widzów LIVE, na przykład <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Skrócona liczba widzów, na przykład <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X nie ma tagów poza tymi dla wszystkich platform.

### Bluesky

Bluesky nie ma tagów poza tymi dla wszystkich platform.

### Rumble

<table>
<thead><tr><th>Tag</th><th>Zastępowany przez</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Tytuł filmu lub transmisji</td></tr>
</tbody>
</table>

### Mastodon

Mastodon nie ma tagów poza tymi dla wszystkich platform.
