# La dashboard

La [dashboard](/dashboard) è il posto in cui configuri Disping. Questa pagina ne descrive la struttura.

## Accedere {#logging-in}

Fai clic su **Accedi** e autorizza l'accesso con Discord. Disping richiede gli scope `identify` e `guilds`, che gli permettono di leggere il tuo profilo Discord e l'elenco dei server in cui sei. Non legge i tuoi messaggi né il tuo indirizzo email.

## Elenco dei server {#server-list}

La dashboard elenca i server in cui è presente Disping e di cui sei proprietario o in cui hai il permesso **Gestisci server** o **Amministratore**.

Ogni scheda mostra il tuo ruolo nel server, quanti account segue (oppure **Non ancora configurato**), un badge **Premium** se il server ha [Premium](/docs/premium) e, in rosso, il numero di account **con errori** se alcuni non riescono a pubblicare.

Se hai un abbonamento Premium, le schede dei server mostrano **Attiva Premium** finché ti restano server Premium. Il menu ⋯ contiene **Rimuovi Premium** nei server in cui l'hai attivato. Spostando Premium su un altro server si libera il posto. Vedi [Usare Premium su un server](/docs/premium#using-premium-on-a-server).

Il menu del profilo, in alto a destra, contiene **Gestisci fatturazione** se ti abboni con carta.

- Fai clic su un server per aprirlo. Si apre sulla prima piattaforma che ha account seguiti.
- Fai clic su **Aggiorna elenco** per aggiornare l'elenco, ad esempio dopo aver invitato Disping o modificato i tuoi permessi.
- Fai clic su **Invita Disping** per aggiungere Disping a un altro server. Vedi [Invitare Disping](/docs/getting-started/invite).

Sugli schermi stretti, **Aggiorna elenco** e **Invita Disping** appaiono come pulsanti con icona.

## Pagina del server {#server-page}

La pagina del server ha queste parti:

- **Intestazione**: una freccia per tornare all'elenco dei server, il selettore dei server, **Personalizza il bot** e **Segui account**. Il selettore elenca gli altri tuoi server e include anche **Invita Disping** e **Tutti i server**.
- **Account con errori**: se un account non riesce a pubblicare, una barra rossa mostra quanti sono e perché, con un pulsante che apre il primo. Vedi [Stato dell'account](/docs/notifications#account-status).
- **Schede delle piattaforme**: una scheda per piattaforma, con il numero di account seguiti. Un punto rosso indica le piattaforme con account con errori. X ha il badge **Beta**; nei server senza Premium, seguendo un account X viene indicato che X è riservato a Premium durante la beta. Sul telefono, scorri le schede o tocca le frecce ai bordi per vedere altre piattaforme.
- **Elenco degli account**: ogni riga mostra l'account, il canale in cui pubblica, il ruolo che menziona e il suo stato. Gli account sono ordinati per nome. Usa il campo di ricerca per filtrare l'elenco; premi **Esc** o fai clic su **×** per cancellarlo.

## Impostazioni account {#account-settings}

Fai clic su un account per aprirne le impostazioni. Su uno schermo largo si aprono in un pannello laterale accanto all'elenco; sul telefono si aprono a schermo intero con le schede **Impostazioni** e **Anteprima**.

Le impostazioni sono raggruppate in sezioni:

- **Dove pubblicare**: il canale e il ruolo da menzionare. Vedi [Seguire un account](/docs/notifications#change-the-channel-or-role).
- **Messaggio**: il testo del messaggio. Vedi [Messaggi personalizzati](/docs/notifications/messages).
- **Di cosa notificare**: tipi di contenuto (solo YouTube) e filtri per parole chiave. Vedi [Filtri per parole chiave](/docs/notifications#keyword-filters).
- **Embed**: l'embed sotto il messaggio. Vedi [Embed](/docs/notifications/embeds).
- **Avanzate**: webhook, crosspost, thread ed eventi live. Vedi [Opzioni avanzate](/docs/notifications/advanced).

**Dove pubblicare** e **Messaggio** sono sempre aperte. Fai clic sui nomi delle altre sezioni per espanderle o comprimerle. Un punto blu accanto al nome di una sezione indica modifiche non salvate; un punto rosso indica un errore, e quella sezione si apre automaticamente. Passa il cursore sull'icona ⓘ accanto a un'impostazione, o portaci il focus, per vedere a cosa serve.

Puoi cercare negli elenchi di canali e ruoli: apri l'elenco e digita, oppure portaci il focus e inizia a digitare.

Sotto le impostazioni (sul telefono, nella scheda **Anteprima**), **Anteprima su Discord** mostra come apparirà la notifica, con dati di esempio per i tag come `{post.title}`. Fai clic su **Invia test** per pubblicarne una vera.

Se fai clic su un altro account mentre il pannello è aperto, questo mantiene la posizione di scorrimento e le sezioni espanse, così puoi confrontare la stessa impostazione tra più account. Chiudendo il pannello, tutto si reimposta.

## Selezionare più account {#selecting-several-accounts}

Su uno schermo largo, usa le caselle nell'elenco degli account. Sul telefono, tocca prima **Seleziona**. Quando ci sono account selezionati, appare una barra con:

- **Ricarica**: aggiorna nome e avatar di ogni account dalla piattaforma.
- **Elimina**: smette di seguire ogni account, dopo una conferma.
- **Deseleziona**: annulla la selezione.

## Modifiche non salvate {#unsaved-changes}

Se modifichi le impostazioni di un account o l'[identità personalizzata](/docs/custom-identity) e provi a lasciare la pagina, la dashboard chiede se scartare le modifiche. Fai clic su **Continua a modificare** per restare o su **Annulla modifiche** per uscire senza salvare.
