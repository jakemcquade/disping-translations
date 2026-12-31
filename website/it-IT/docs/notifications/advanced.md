# Opzioni avanzate

Questa pagina descrive le opzioni della sezione **Avanzate** delle impostazioni di un account. Fai clic su **Avanzate** per espanderla.

Per il campo **Webhook**, vedi [Webhook personalizzati](/docs/notifications/webhooks).

## Crosspost

Quando **Crosspost** è attivo, Disping diffonde ogni nuova notifica, così la ricevono anche i server che seguono il canale.

- Richiede [Disping Premium](/docs/premium). Se Premium termina, il crosspost delle notifiche si interrompe.
- Disponibile solo se il canale selezionato è un canale annunci. Per gli altri canali l'opzione è disattivata.
- Per essere diffuse, le notifiche inviate tramite un [webhook personalizzato](/docs/notifications/webhooks) richiedono il permesso **Gestisci messaggi**.

## Crea thread {#create-thread}

Quando **Crea thread** è attivo, Disping apre un thread chiamato "Discussion" su ogni nuova notifica. Il thread viene archiviato dopo 60 minuti di inattività.

- Disponibile per tutte le piattaforme.
- Funziona nei canali testuali e nei canali annunci.
- Richiede il permesso **Crea thread pubblici**. Se Disping non ce l'ha, la notifica viene pubblicata comunque, senza thread.

## Crea evento live {#create-live-event}

Quando **Crea evento live** è attivo, Disping crea un evento programmato su Discord quando l'account va in live. L'evento si chiama `[LIVE]` seguito dal nome utente, rimanda alla live e usa la sua miniatura come immagine. La fine è programmata due ore dopo l'inizio.

- Disponibile per YouTube, Twitch, Kick, TikTok e Rumble. Su YouTube gli eventi vengono creati solo per première e video in diretta. Su Rumble solo per le live.
- Richiede il permesso **Gestisci eventi**. Se Disping non ce l'ha, la notifica viene pubblicata comunque, senza evento.

L'opzione appare solo sulle piattaforme che la supportano.
