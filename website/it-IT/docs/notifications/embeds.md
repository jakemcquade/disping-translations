# Embed

Ogni notifica può includere un embed sotto il messaggio. Questa pagina descrive le impostazioni dell'embed.

## Mostrare o nascondere l'embed {#show-or-hide-the-embed}

Nelle impostazioni dell'account, espandi **Embed** e attiva o disattiva **Mostra embed**. Se è disattivato, Disping pubblica solo il messaggio e le altre impostazioni dell'embed non sono disponibili.

## Impostazioni dell'embed {#embed-settings}

<table>
<thead><tr><th>Impostazione</th><th>Descrizione</th><th>Limite</th></tr></thead>
<tbody>
<tr><td>URL immagine dell'autore</td><td>Una piccola immagine accanto al testo dell'autore. Usa <code>{author.avatar}</code> per l'avatar dell'account.</td><td>256 caratteri</td></tr>
<tr><td>Nome dell'autore</td><td>Testo nella parte superiore dell'embed. Supporta i tag.</td><td>256 caratteri</td></tr>
<tr><td>Titolo dell'embed</td><td>Il titolo dell'embed. Rimanda al post. Supporta i tag.</td><td>256 caratteri</td></tr>
<tr><td>Descrizione dell'embed</td><td>Testo sotto il titolo. Supporta i tag.</td><td>4096 caratteri</td></tr>
<tr><td>URL miniatura</td><td>Una piccola immagine nell'angolo in alto a destra dell'embed. Usa <code>{author.avatar}</code> per l'avatar dell'account. Deve iniziare con <code>https://</code>.</td><td>512 caratteri</td></tr>
<tr><td>Testo del piè di pagina</td><td>Testo nella parte inferiore dell'embed. Supporta i tag. Se è vuoto, viene mostrato il nome della piattaforma.</td><td>1024 caratteri</td></tr>
<tr><td>Mostra immagine del post</td><td>Mostra la miniatura o l'immagine del post in grande nell'embed. Disattivala per una notifica più piccola.</td><td></td></tr>
<tr><td>Colore dell'embed</td><td>Il colore della barra a sinistra dell'embed.</td><td>Vedi sotto</td></tr>
</tbody>
</table>

I campi lasciati vuoti non vengono mostrati. Per i tag, vedi [Messaggi personalizzati](/docs/notifications/messages#tags).

## Colori {#colors}

Fai clic su uno dei campioni di colore: Rosso, Arancione, Giallo, Verde, Blu, Viola, Cremisi, Marrone, Nero, Grigio scuro o Bianco. Per qualsiasi altro colore, fai clic su **Personalizzato** e scegline uno. Il colore selezionato è circondato da un anello.

Se non è selezionato alcun colore, Disping usa quello della piattaforma: rosso per YouTube, viola per Twitch e Mastodon, cremisi per TikTok, verde per Kick e Rumble, blu per Bluesky e quasi nero (<code>#0F1419</code>) per X.

**Anteprima su Discord**, sotto le impostazioni, mostra l'embed con dati di esempio mentre lo modifichi.

## Parti che non puoi cambiare {#parts-you-cant-change}

- **Icona del piè di pagina**: l'icona della piattaforma, accanto al testo del piè di pagina.
- **Pulsante di visualizzazione**: un pulsante sotto la notifica che apre il post.
