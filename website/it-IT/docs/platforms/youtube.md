# YouTube

Disping pubblica una notifica quando un canale YouTube seguito carica un video o uno Short, avvia una première o va in live. Puoi scegliere per quali ricevere notifiche.

## Formati accettati {#accepted-formats}

Inserisci uno di questi in **Nome utente**:

- L'handle del canale, con o senza `@`, ad esempio `@example`
- L'ID del canale, che inizia con `UC`
- Il nome di un vecchio URL personalizzato, la parte dopo `youtube.com/c/`

## Cosa attiva una notifica {#what-triggers-a-notification}

- Un nuovo video o Short.
- Una première o un video in diretta. In questo caso il messaggio predefinito dice "is premiering" invece di "just posted". Per impostazione predefinita, questo avviene alla programmazione. Vedi [Live programmate e première](/docs/platforms/youtube#scheduled-streams-and-premieres).

Puoi disattivare ognuno di questi in [Filtri](/docs/platforms/youtube#filtering).

Le notifiche vengono inviate in tempo reale: YouTube segnala ogni nuovo video a Disping appena viene pubblicato, e Disping lo pubblica subito. Solo i video pubblicati nelle ultime 6 ore attivano una notifica.

Se YouTube invia un aggiornamento per un video che ha già una notifica, ad esempio dopo un cambio di titolo, Disping modifica la notifica esistente invece di pubblicarne una nuova. Le notifiche dei video eliminati non vengono modificate.

## Filtri {#filtering}

Nelle impostazioni dell'account, espandi **Di cosa notificare**. Le opzioni **Video**, **Live** e **Shorts** stabiliscono quali contenuti pubblicano una notifica. Tutte e tre sono attive per impostazione predefinita e almeno una deve restare attiva.

<table>
<thead><tr><th>Impostazione</th><th>Include</th></tr></thead>
<tbody>
<tr><td>Video</td><td>Video normali e première.</td></tr>
<tr><td>Live</td><td>Live, comprese quelle programmate. La registrazione di una live terminata conta come live, quindi non attiva una seconda notifica.</td></tr>
<tr><td>Shorts</td><td>Video pubblicati come YouTube Shorts.</td></tr>
</tbody>
</table>

Ad esempio, disattiva **Shorts** per ricevere solo video e live, oppure disattiva **Video** e **Shorts** per ricevere solo le live. Se Disping non riesce a stabilire se un contenuto è uno Short, lo tratta come un video normale.

## Live programmate e première {#scheduled-streams-and-premieres}

Per impostazione predefinita, Disping pubblica una live programmata o una première appena il creator la programma. Per pubblicarla invece quando inizia, attiva **Aspetta che inizi** in **Di cosa notificare**.

Con questa impostazione attiva, Disping inizia a controllare 10 minuti prima dell'orario previsto e pubblica entro pochi minuti dall'inizio della live. Se la live viene annullata, o non è iniziata 12 ore dopo l'orario previsto, non viene pubblicata alcuna notifica.

## Opzioni {#options}

- [Crea thread](/docs/notifications/advanced#create-thread) è supportato.
- [Crea evento live](/docs/notifications/advanced#create-live-event) è supportato per première e video in diretta.

## Tag {#tags}

YouTube supporta i tag per tutte le piattaforme, più `{title}`, `{postType}` e `{postTypeWithGrammar}`. Vedi [Tag di YouTube](/docs/notifications/messages#youtube).
