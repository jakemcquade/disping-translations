# Identità personalizzata

Richiede Disping Premium.

Un'identità personalizzata dà a Disping un nome, un avatar e una bio propri in un server. Tutti i messaggi che Disping pubblica in quel server la usano, notifiche comprese.

## Configurare un'identità personalizzata {#set-up-a-custom-identity}

1. Apri il server nella [dashboard](/dashboard).
2. Fai clic su **Personalizza il bot** nell'intestazione.
3. In **Avatar**, fai clic su **Carica** o trascina un'immagine sull'avatar, oppure fai clic su **Usa icona del server**.
4. Nella finestra **Ritaglia avatar**, trascina l'immagine per posizionarla e usa **Zoom** per ridimensionarla. Fai clic su **Applica**.
5. Compila **Nome** e, se vuoi, **Bio**.
6. Controlla l'anteprima nelle schede **Messaggio** e **Profilo**.
7. Fai clic su **Salva modifiche**.

La modifica è visibile in Discord entro pochi secondi.

## Requisiti e limiti {#requirements-and-limits}

<table>
<thead><tr><th>Campo</th><th>Limite</th></tr></thead>
<tbody>
<tr><td>Avatar</td><td>PNG, JPEG, WebP o GIF, fino a 8 MB. Disping la ritaglia in un quadrato e la comprime. Delle GIF si usa il primo fotogramma.</td></tr>
<tr><td>Nome</td><td>Fino a 32 caratteri. Non sono ammessi nomi che contengono "discord", "clyde", "system", "@everyone" o "@here", o composti solo da caratteri vuoti.</td></tr>
<tr><td>Bio</td><td>Fino a 190 caratteri.</td></tr>
</tbody>
</table>

- Senza Premium puoi comunque usare la pagina per provare un'identità e vedere l'anteprima. Il pulsante di salvataggio mostra **Sblocca con Premium** e apre la pagina di acquisto. Se puoi ancora iniziare una prova gratuita, mostra **Inizia la prova gratuita di 14 giorni** e apre direttamente il pagamento.
- Un nome personalizzato richiede il permesso **Cambia nickname**. Se manca, la pagina mostra un avviso con il pulsante **Correggi permesso**. Avatar e bio si possono salvare anche senza.
- Le modifiche si possono salvare una volta ogni 30 secondi.

## Reimpostare o rimuovere l'identità {#reset-or-remove-the-identity}

- **Ripristina predefinito**, sotto l'avatar, cancella l'avatar personalizzato. Se lasci vuoto **Nome** o **Bio**, vengono usati il nome predefinito o nessuna bio. Salva per applicare.
- **Reimposta**, nel piè di pagina, scarta le modifiche non salvate.
- **Rimuovi identità** riporta Disping al nome, all'avatar e alla bio predefiniti ed elimina l'identità salvata.

## Note {#notes}

- Le notifiche inviate tramite un [webhook personalizzato](/docs/notifications/webhooks) mantengono il nome e l'avatar del webhook.
- Se Premium termina, Disping torna al suo aspetto predefinito. L'identità resta salvata e viene riapplicata quando Premium viene rinnovato. Vedi [Quando Premium termina](/docs/premium#when-premium-ends).
