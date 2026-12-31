# TikTok

Disping pubblica una notifica quando un creator di TikTok seguito pubblica un nuovo video o va in LIVE.

## Formati accettati {#accepted-formats}

Inserisci il nome utente, la parte dopo `tiktok.com/@`, con o senza `@`. Funziona anche un link completo al profilo come `https://www.tiktok.com/@username`.

Il nome utente non è sempre uguale al nome mostrato nel profilo. Se Disping non trova un account, copia il nome utente dal link del profilo.

## Cosa attiva una notifica {#what-triggers-a-notification}

- **Un nuovo video.** I video pubblicati nelle ultime 6 ore vengono annunciati una volta.
- **L'inizio di una LIVE.** Ogni live viene annunciata una volta, con il titolo e il numero di spettatori.

Disping controlla gli account TikTok a intervalli regolari invece di ricevere gli aggiornamenti all'istante. Gli account che hanno pubblicato o trasmesso di recente vengono controllati ogni 1-3 minuti, quelli inattivi da molto tempo meno spesso. Una notifica può arrivare qualche minuto dopo il video o l'inizio della live. Nei server con [Premium](/docs/premium) ogni account TikTok viene controllato circa una volta al minuto.

## Filtri {#filtering}

Nelle impostazioni dell'account, espandi **Di cosa notificare**. Le opzioni **Video** e **Live (LIVE)** stabiliscono cosa pubblica una notifica. Entrambe sono attive per impostazione predefinita e almeno una deve restare attiva.

## Opzioni {#options}

- [Crea evento live](/docs/notifications/advanced#create-live-event) è supportato per le LIVE.
- [Crea thread](/docs/notifications/advanced#create-thread) è supportato.

## Tag {#tags}

TikTok supporta i tag per tutte le piattaforme, più quelli qui sotto. Vedi [Tag dei messaggi](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Tag</th><th>Sostituito con</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>La prima riga della didascalia del video, o il titolo della LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> o <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> o <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Il numero di spettatori della LIVE al momento dell'annuncio, ad esempio <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Il numero di spettatori in forma abbreviata, ad esempio <code>1.5k</code></td></tr>
</tbody>
</table>
