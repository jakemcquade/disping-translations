# Webhook personalizzati

Per impostazione predefinita, Disping pubblica le notifiche a proprio nome. Con un webhook personalizzato, le notifiche di un account vengono pubblicate tramite un webhook di Discord, con il nome e l'avatar del webhook. Si imposta per ogni account.

## Creare un webhook in Discord {#create-a-webhook-in-discord}

1. In Discord, apri le impostazioni del canale in cui pubblicare.
2. Vai in **Integrazioni** → **Webhook** → **Nuovo webhook**.
3. Imposta il nome e l'avatar del webhook. Le notifiche useranno questi.
4. Fai clic su **Copia URL webhook**.

## Aggiungere il webhook a un account {#add-the-webhook-to-an-account}

1. Nella dashboard, fai clic sull'account.
2. Espandi **Avanzate** e incolla l'URL in **Webhook**. L'URL è nascosto da puntini; fai clic sull'icona dell'occhio per mostrarlo.
3. Assicurati che **Canale** sia impostato sullo stesso canale del webhook.
4. Fai clic su **Salva modifiche**.

Per smettere di usare il webhook, svuota il campo e salva.

## Requisiti {#requirements}

- L'URL deve iniziare con `https://discord.com/api/webhooks/` e contenere al massimo 250 caratteri.
- Per aggiungere o cambiare un webhook serve [Disping Premium](/docs/premium).
- I webhook aggiunti prima che diventassero una funzione Premium continuano a funzionare nei server gratuiti e possono essere rimossi. Per sostituirne uno con un webhook diverso serve Premium.
- Se Premium termina, i webhook già configurati continuano a funzionare.

## Comportamento {#behavior}

- Se il canale selezionato è un thread, il webhook pubblica in quel thread.
- Se la pubblicazione tramite il webhook non riesce, ad esempio perché è stato eliminato, Disping pubblica la notifica nel canale selezionato a proprio nome.
- Le notifiche via webhook mantengono il nome e l'avatar del webhook anche se il server ha un'[identità personalizzata](/docs/custom-identity).
- Disping modifica le notifiche di YouTube tramite lo stesso webhook quando cambiano i dettagli di un video, quindi non eliminare il webhook dopo la pubblicazione.
