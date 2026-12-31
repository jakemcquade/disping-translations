# Seguire un account

Questa pagina spiega come seguire un account, cambiare dove vanno le sue notifiche, provarle e smettere di seguirlo.

## Seguire un account {#track-an-account}

1. Apri il tuo server nella [dashboard](/dashboard).
2. Seleziona la scheda della piattaforma, ad esempio **YouTube**.
3. Fai clic su **Segui account** (sul telefono: **Segui**).
4. In **Nome utente**, inserisci l'account. Ogni [pagina delle piattaforme](/docs/platforms/youtube) elenca i formati accettati.
5. In **Canale**, seleziona il canale in cui pubblicare le notifiche. Puoi digitare per cercare nell'elenco.
6. Fai clic su **Invia**.

Disping cerca l'account sulla piattaforma. Se non lo trova, la finestra mostra un errore e non viene salvato nulla.

I canali in cui a Disping manca **Visualizza canale** o **Invia messaggi** sono contrassegnati nell'elenco dei canali. Vedi [Invitare Disping](/docs/getting-started/invite#channel-permissions).

## Limiti {#limits}

Un server può seguire gratis fino a **12 account per piattaforma**, **64** con [Disping Premium](/docs/premium) o **200** con Pro. Gli account aggiunti prima che il limite cambiasse continuano a funzionare; semplicemente non puoi aggiungerne altri su quella piattaforma finché non sono meno di 12.

X ha limiti propri durante la beta: è riservato a Premium, con fino a **12** account con Premium, **25** con Pro e **3** durante la prova gratuita. Vedi [X (Twitter)](/docs/platforms/x#availability).

## Cambiare il canale o il ruolo {#change-the-channel-or-role}

1. Fai clic sull'account nell'elenco degli account.
2. In **Dove pubblicare**, seleziona un nuovo **Canale** e, se vuoi, un **Ruolo** da menzionare. Puoi cercare in entrambi gli elenchi digitando.
3. Fai clic su **Salva modifiche** (sul telefono: **Salva**).

Il ruolo viene inserito dove il messaggio contiene `{role}`. Il messaggio predefinito di ogni piattaforma inizia con `{role}`. Se il ruolo selezionato è il ruolo `@everyone` del server, la notifica menziona `@everyone`.

I ruoli che Disping non può menzionare sono contrassegnati con "Permessi mancanti". Per menzionarli, attiva "Permetti a chiunque di @menzionare questo ruolo" per il ruolo oppure dai a Disping il permesso **Menziona @everyone, @here e tutti i ruoli**.

## Filtri per parole chiave {#keyword-filters}

Espandi **Di cosa notificare** per limitare quali post attivano una notifica:

- **Notifica solo se menziona**: Disping pubblica solo se il post menziona almeno una di queste parole chiave.
- **Salta se menziona**: Disping salta i post che menzionano una di queste parole chiave, anche se corrispondono a una di quelle sopra.

Separa le parole chiave con virgole. Disping controlla il titolo e la descrizione del post senza distinguere tra maiuscole e minuscole. Lascia vuoti entrambi i campi per ricevere una notifica per ogni post. I messaggi di prova ignorano i filtri per parole chiave.

## Inviare un messaggio di prova {#send-a-test-message}

Nelle impostazioni dell'account, fai clic su **Invia test**. Disping pubblica una notifica di prova nel canale selezionato.

- La prova usa il post o la live più recente dell'account, se disponibile, altrimenti un post di esempio.
- I messaggi di prova non notificano nessuno, anche se il messaggio contiene un ruolo, `@everyone` o `@here`.
- Per inviare una prova devi aver [votato per Disping su top.gg](/vote) nelle ultime 12 ore, a meno che il server non abbia [Premium](/docs/premium).
- Puoi inviare una prova ogni 15 secondi.

Salva le modifiche prima di provare. La prova usa le impostazioni salvate, non quelle non salvate.

## Stato dell'account {#account-status}

L'elenco degli account mostra ogni account come **Attivo**, **In pausa** o **Non pubblica**. Disping non pubblica notifiche per gli account in pausa.

**Non pubblica** significa che non è stato possibile inviare l'ultima notifica dell'account. Passa il cursore sullo stato per vedere il motivo, ad esempio "Missing Send Messages in #alerts" o "Channel was deleted or Disping can't see it". Il pannello delle impostazioni dell'account mostra il motivo completo. Risolvi il problema, poi fai clic su **Salva modifiche**: il salvataggio ricontrolla il canale e rimuove l'avviso.

Passando il cursore su **Attivo** vedi quando Disping ha pubblicato l'ultima volta per l'account.

Quando un account di un server è nello stato **Non pubblica**, la pagina del server mostra una barra rossa sopra le schede delle piattaforme con il numero di account con errori e il motivo. Il suo pulsante apre il primo di questi account. Le schede delle piattaforme interessate hanno un punto rosso, e la scheda del server nell'elenco dei server mostra il numero di account con errori.

## Ricaricare un account {#reload-an-account}

Ricaricando si aggiornano il nome visualizzato e l'avatar dell'account dalla piattaforma. Seleziona uno o più account e fai clic su **Ricarica** nella barra di selezione. Vedi [Selezionare più account](/docs/getting-started/dashboard#selecting-several-accounts).

## Smetti di seguire {#stop-tracking}

- Un account: apri le sue impostazioni, fai clic su **Elimina**, poi su **Smetti di seguire**.
- Più account: selezionali, fai clic su **Elimina** nella barra di selezione, poi su **Smetti di seguire**.

L'operazione non può essere annullata. Per seguire di nuovo l'account, aggiungilo un'altra volta.
