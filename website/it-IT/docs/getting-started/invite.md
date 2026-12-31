# Invitare Disping

Questa pagina spiega come aggiungere Disping a un server Discord e quali permessi usa.

## Come invitarlo {#invite-steps}

Ti serve il permesso **Gestisci server** nel server.

1. Apri la [dashboard](/dashboard) e accedi con Discord.
2. Fai clic su **Invita Disping**.
3. Nella finestra di Discord, scegli il server e fai clic su **Continua**.
4. Controlla i permessi e fai clic su **Autorizza**.
5. Tornato nella dashboard, fai clic su **Aggiorna elenco** se il server non compare ancora.

Dalla pagina di un server puoi anche aprire il selettore dei server e scegliere **Invita Disping**. La procedura è la stessa.

## Permessi richiesti {#permissions-requested}

Il link di invito richiede questi permessi per il ruolo di Disping.

<table>
<thead><tr><th>Permesso</th><th>A cosa serve</th></tr></thead>
<tbody>
<tr><td>Visualizza canali</td><td>Vedere il canale in cui viene pubblicata una notifica. Obbligatorio.</td></tr>
<tr><td>Invia messaggi</td><td>Pubblicare le notifiche. Obbligatorio.</td></tr>
<tr><td>Invia messaggi nei thread</td><td>Pubblicare notifiche nei thread e nei post dei forum.</td></tr>
<tr><td>Incorpora link</td><td>Mostrare l'embed allegato a ogni notifica.</td></tr>
<tr><td>Usa emoji esterne</td><td>Mostrare le emoji di Disping nei messaggi e nei pulsanti.</td></tr>
<tr><td>Menziona @everyone, @here e tutti i ruoli</td><td>Menzionare <code>@everyone</code>, <code>@here</code> o un ruolo per cui "Permetti a chiunque di @menzionare questo ruolo" non è attivo.</td></tr>
<tr><td>Crea thread pubblici</td><td><a href="/docs/notifications/advanced#create-thread">Crea thread</a>.</td></tr>
<tr><td>Gestisci eventi</td><td><a href="/docs/notifications/advanced#create-live-event">Crea evento live</a>.</td></tr>
<tr><td>Cambia nickname</td><td>Applicare un <a href="/docs/custom-identity">nome personalizzato</a>.</td></tr>
<tr><td>Allega file</td><td>Incluso nel link di invito.</td></tr>
</tbody>
</table>

Per fare il crosspost delle notifiche inviate tramite un [webhook personalizzato](/docs/notifications/webhooks), dai al ruolo di Disping anche il permesso **Gestisci messaggi** in quel canale annunci.

Se Disping è stato aggiunto al tuo server prima che questi permessi facessero parte del link di invito, al suo ruolo potrebbero mancarne alcuni. Concedili al ruolo di Disping in **Impostazioni server** → **Ruoli**, oppure invita di nuovo Disping dalla dashboard per aggiornarli.

## Permessi del canale {#channel-permissions}

I permessi specifici del canale si applicano dopo quelli del ruolo. Se un canale nega a Disping **Visualizza canale** o **Invia messaggi**, il bot non può pubblicare lì, anche se il suo ruolo lo consente. La dashboard contrassegna questi canali con "Permessi mancanti: Visualizza canale" o "Permessi mancanti: Invia messaggi".

Se i permessi cambiano dopo la configurazione, vedi [Risoluzione dei problemi](/docs/troubleshooting).
