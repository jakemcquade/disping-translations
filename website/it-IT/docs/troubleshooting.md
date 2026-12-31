# Risoluzione dei problemi

Questa pagina elenca i problemi comuni, le loro cause e come risolverli. Se Disping sembra non funzionare per nessuno, controlla la [pagina di stato](/status).

## Le notifiche non arrivano {#notifications-dont-arrive}

Controlla quanto segue, in ordine:

1. **L'account è attivo.** Gli account in pausa non pubblicano notifiche. Vedi [Stato dell'account](/docs/notifications#account-status).
2. **Disping può pubblicare nel canale.** Se l'account mostra **Non pubblica**, passaci sopra il cursore per vedere il motivo. Nelle impostazioni dell'account, il canale non deve mostrare "Permessi mancanti: Visualizza canale" o "Permessi mancanti: Invia messaggi". Correggi i permessi del canale per Disping. Vedi [Permessi del canale](/docs/getting-started/invite#channel-permissions).
3. **Il canale esiste ancora.** Se è stato eliminato, selezionane uno nuovo e salva.
4. **Il post è recente.** I video di YouTube e Rumble e i post di Mastodon più vecchi di 6 ore non attivano notifiche.
5. **La piattaforma viene controllata a turno.** TikTok, Kick, Rumble e Mastodon vengono controllati un account o un canale alla volta, quindi le loro notifiche possono arrivare in ritardo. Nei server [Premium](/docs/premium) vengono controllati circa una volta al minuto. Vedi le [pagine delle piattaforme](/docs/platforms/youtube).
6. **Nessun filtro per parole chiave sta saltando il post.** Controlla i [filtri per parole chiave](/docs/notifications#keyword-filters) dell'account.
7. **Una prova funziona.** Fai clic su **Invia test**. Se la prova arriva ma le notifiche vere no, il problema è probabilmente della piattaforma. Chiedi nel [server di supporto](/support).

## Il ruolo non viene menzionato {#the-role-isnt-mentioned}

- Il messaggio deve contenere `{role}`. I messaggi predefiniti lo contengono.
- Il ruolo deve essere menzionabile: attiva "Permetti a chiunque di @menzionare questo ruolo" per il ruolo oppure dai a Disping il permesso **Menziona @everyone, @here e tutti i ruoli**. La dashboard contrassegna i ruoli che Disping non può menzionare con "Permessi mancanti".
- I messaggi di prova non notificano mai nessuno. Verifica con una notifica vera.

## Il thread, l'evento o il crosspost non viene creato {#the-thread-event-or-crosspost-isnt-created}

- I thread richiedono il permesso **Crea thread pubblici** e un canale testuale o annunci.
- Gli eventi live richiedono il permesso **Gestisci eventi**. Sono supportati per première e video in diretta di YouTube e per le live di Twitch, Kick e Rumble.
- Il crosspost richiede un canale annunci. Per le notifiche inviate tramite un webhook personalizzato serve anche **Gestisci messaggi**.

Vedi [Opzioni avanzate](/docs/notifications/advanced).

## Il nome personalizzato non viene applicato {#the-custom-name-isnt-applied}

Disping ha bisogno del permesso **Cambia nickname**. Se manca, la pagina "Personalizza il bot" mostra un avviso con il pulsante **Correggi permesso**. Avatar e bio vengono applicati anche senza questo permesso. Vedi [Identità personalizzata](/docs/custom-identity).

## Le notifiche usano il nome o l'avatar sbagliato {#notifications-use-the-wrong-name-or-avatar}

- Se l'account ha un [webhook personalizzato](/docs/notifications/webhooks), le notifiche usano il nome e l'avatar del webhook, non quelli di Disping o dell'identità personalizzata.
- Se il webhook è stato eliminato, le notifiche vengono pubblicate come Disping. Incolla l'URL di un nuovo webhook o svuota il campo.

## Un server non compare nella dashboard {#a-server-doesnt-appear-in-the-dashboard}

- Devi essere il proprietario di quel server, oppure avere **Gestisci server** o **Amministratore**.
- Disping deve essere nel server. Vedi [Invitare Disping](/docs/getting-started/invite).
- Fai clic su **Aggiorna elenco** nell'elenco dei server per aggiornarlo.

## L'invio della prova non funziona {#send-test-doesnt-work}

- Per inviare una prova devi aver [votato per Disping su top.gg](/vote) nelle ultime 12 ore, a meno che il server non abbia [Premium](/docs/premium).
- Puoi inviare una prova ogni 15 secondi.
- L'account deve avere un canale salvato.

## Non si riesce ad aggiungere un account {#adding-an-account-fails}

- Controlla il formato nella [pagina della piattaforma](/docs/platforms/youtube).
- La piattaforma potrebbe aver raggiunto il limite di account: 12 per piattaforma, 64 con [Premium](/docs/premium) o 200 con Pro.
- X è riservato a Premium durante la beta, con fino a 12 account con Premium, 25 con Pro e 3 durante la prova gratuita. Vedi [X (Twitter)](/docs/platforms/x#availability).
