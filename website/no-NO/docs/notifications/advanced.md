# Avanserte valg

Denne siden beskriver valgene i seksjonen **Avansert** i innstillingene for en konto. Klikk på **Avansert** for å utvide den.

Du finner mer om feltet **Webhook** under [Egne webhooks](/docs/notifications/webhooks).

## Kryssposting {#crosspost}

Når **Kryssposting** er på, publiserer Disping hvert nytt varsel, slik at servere som følger kanalen også får det.

- Krever [Disping Premium](/docs/premium). Hvis Premium avsluttes, krysspostes ikke varsler lenger.
- Bare tilgjengelig når den valgte kanalen er en kunngjøringskanal. Bryteren er deaktivert for andre kanaler.
- Varsler som sendes gjennom en [egen webhook](/docs/notifications/webhooks), trenger tillatelsen **Administrer meldinger** for å bli publisert.

## Opprett tråd {#create-thread}

Når **Opprett tråd** er på, starter Disping en tråd som heter «Discussion» på hvert nytt varsel. Tråden arkiveres etter 60 minutter uten aktivitet.

- Tilgjengelig for alle plattformer.
- Fungerer i tekstkanaler og kunngjøringskanaler.
- Krever tillatelsen **Opprett offentlige tråder**. Hvis Disping ikke har den, postes varselet likevel, uten tråd.

## Opprett live-arrangement {#create-live-event}

Når **Opprett live-arrangement** er på, oppretter Disping et planlagt Discord-arrangement når kontoen går live. Arrangementet heter `[LIVE]` etterfulgt av brukernavnet, lenker til sendingen og bruker miniatyrbildet fra sendingen som bilde. Det er satt til å slutte to timer etter at det starter.

- Tilgjengelig for YouTube, Twitch, Kick, TikTok og Rumble. På YouTube opprettes arrangementer bare for premierer og direktevideoer. På Rumble opprettes de bare for direktesendinger.
- Krever tillatelsen **Administrer arrangementer**. Hvis Disping ikke har den, postes varselet likevel, uten arrangement.

Valget vises bare på plattformer som støtter det.
