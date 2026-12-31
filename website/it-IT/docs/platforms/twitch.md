# Twitch

Disping pubblica una notifica quando uno streamer di Twitch seguito va in live.

## Formati accettati {#accepted-formats}

Inserisci il nome utente Twitch dello streamer, la parte dopo `twitch.tv/`, con o senza `@`.

## Cosa attiva una notifica {#what-triggers-a-notification}

L'inizio di una live. Le notifiche vengono inviate in tempo reale: Twitch avvisa Disping appena la live inizia, e Disping pubblica subito.

## Durante la live {#while-the-stream-is-live}

Una live appena iniziata mostra spesso 0 spettatori. Dopo circa 5 minuti, Disping aggiorna la notifica una volta con il numero di spettatori, il titolo e il gioco attuali.

## Quando la live finisce {#when-the-stream-ends}

Quando la live finisce, Disping modifica la notifica per mostrare quanto è durata e il picco di spettatori, ad esempio "🔴 Was live for 3h 12m · peak 1.4k viewers". L'immagine di anteprima della live viene rimossa. La modifica non notifica nessuno. Disping rileva la fine entro pochi minuti.

## Opzioni {#options}

- [Crea thread](/docs/notifications/advanced#create-thread) è supportato.
- [Crea evento live](/docs/notifications/advanced#create-live-event) è supportato.

## Tag {#tags}

Twitch supporta i tag per tutte le piattaforme, più `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` e `{formattedViewers}`. Vedi [Tag di Twitch e Kick](/docs/notifications/messages#twitch-and-kick).
