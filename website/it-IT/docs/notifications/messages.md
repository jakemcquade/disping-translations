# Messaggi personalizzati

Ogni account seguito ha il proprio messaggio di notifica. Questa pagina spiega come modificarlo ed elenca i tag che puoi usare.

## Modificare il messaggio {#edit-the-message}

1. Fai clic sull'account nell'elenco degli account.
2. Modifica il testo nella sezione **Messaggio**.
3. Fai clic su **Salva modifiche**.

Il messaggio deve contenere tra **5 e 1500 caratteri**. Dopo la sostituzione dei tag, i messaggi più lunghi di 2000 caratteri, il limite di Discord, vengono accorciati. L'anteprima sotto le impostazioni si aggiorna mentre digiti.

## Messaggi predefiniti {#default-messages}

Se non modifichi il messaggio, Disping usa quello predefinito della piattaforma:

<table>
<thead><tr><th>Piattaforma</th><th>Messaggio predefinito</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code> seguito da <code>{post.link}</code> su una nuova riga</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code> seguito da <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code> seguito da <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code> seguito da <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code> seguito da <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code> seguito da <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code> seguito da <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code> seguito da <code>{post.link}</code></td></tr>
</tbody>
</table>

## Formattazione {#formatting}

Il messaggio viene pubblicato come un normale messaggio Discord, quindi vale il Markdown di Discord: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` e i link.

Mentre digiti nel campo del messaggio, questi caratteri aprono dei suggerimenti accanto al cursore:

- `@` all'inizio di una parola suggerisce i ruoli. Digita parte del nome di un ruolo per restringere l'elenco. Selezionandone uno si inserisce una menzione del ruolo.
- `#` all'inizio di una parola suggerisce i canali. Selezionandone uno si inserisce una menzione del canale.
- `{` suggerisce i tag, anche subito dopo altro testo, ad esempio `**{`.

Usa **↑** e **↓** per scorrere i suggerimenti, **Invio** o **Tab** per inserirne uno ed **Esc** per chiudere l'elenco. Puoi anche fare clic su un suggerimento.

**Anteprima su Discord**, sotto le impostazioni, mostra come apparirà il messaggio, con ogni tag sostituito da dati di esempio.

## Tag {#tags}

I tag sono segnaposto tra parentesi graffe. Quando invia una notifica, Disping sostituisce ogni tag con il suo valore. I tag che non esistono per la piattaforma restano invariati nel messaggio.

I tag funzionano anche nel testo dell'autore, nel titolo e nella descrizione dell'embed. Vedi [Embed](/docs/notifications/embeds).

### Tag per tutte le piattaforme {#tags-for-every-platform}

<table>
<thead><tr><th>Tag</th><th>Sostituito con</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>Una menzione del ruolo selezionato per l'account, o niente se non è selezionato alcun ruolo</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>Il nome utente dell'account</td></tr>
<tr><td><code>{author.username}</code></td><td>Il nome utente dell'account</td></tr>
<tr><td><code>{author.name}</code></td><td>Il nome visualizzato dell'account, o il nome utente se non ne ha uno</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>Il nome visualizzato seguito dal nome utente, ad esempio <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>L'URL dell'avatar dell'account</td></tr>
<tr><td><code>{post.title}</code></td><td>Il titolo del post, del video o della live</td></tr>
<tr><td><code>{post.description}</code></td><td>La descrizione del post, del video o della live</td></tr>
<tr><td><code>{post.link}</code></td><td>Il link al post, al video o alla live</td></tr>
<tr><td><code>{link}</code></td><td>Uguale a <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Tag</th><th>Sostituito con</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Il titolo del video</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> per una première o un video in diretta, <code>post</code> negli altri casi</td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> per una première o un video in diretta, <code>just posted</code> negli altri casi</td></tr>
</tbody>
</table>

### Twitch e Kick {#twitch-and-kick}

<table>
<thead><tr><th>Tag</th><th>Sostituito con</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Il titolo della live</td></tr>
<tr><td><code>{game}</code></td><td>La categoria della live, o <code>Just Chatting</code> se non è impostata</td></tr>
<tr><td><code>{category}</code></td><td>Uguale a <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code> seguito dalla categoria, oppure <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>Uguale a <code>{formattedCategory}</code>, con la categoria in grassetto</td></tr>
<tr><td><code>{viewers}</code></td><td>Il numero di spettatori, ad esempio <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Il numero di spettatori in forma abbreviata, ad esempio <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Tag</th><th>Sostituito con</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>La prima riga della didascalia del video, o il titolo della LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> o <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> o <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Il numero di spettatori della LIVE, ad esempio <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Il numero di spettatori in forma abbreviata, ad esempio <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X non ha altri tag oltre a quelli per tutte le piattaforme.

### Bluesky

Bluesky non ha altri tag oltre a quelli per tutte le piattaforme.

### Rumble

<table>
<thead><tr><th>Tag</th><th>Sostituito con</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Il titolo del video o della live</td></tr>
</tbody>
</table>

### Mastodon

Mastodon non ha altri tag oltre a quelli per tutte le piattaforme.
