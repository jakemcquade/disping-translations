# Feilsøking

Denne siden viser vanlige problemer, årsakene til dem og hvordan du løser dem. Hvis Disping ser ut til å være nede for alle, kan du sjekke [statussiden](/status).

## Varsler kommer ikke frem {#notifications-dont-arrive}

Sjekk følgende i rekkefølge:

1. **Kontoen er aktiv.** Kontoer som er satt på pause, poster ikke varsler. Se [Kontostatus](/docs/notifications#account-status).
2. **Disping kan poste i kanalen.** Hvis kontoen viser **Poster ikke**, holder du musepekeren over statusen for å se hvorfor. I innstillingene for kontoen skal kanalen ikke vise «Mangler tillatelser: Se kanal» eller «Mangler tillatelser: Send meldinger». Rett opp kanalens tillatelser for Disping. Se [Kanaltillatelser](/docs/getting-started/invite#channel-permissions).
3. **Kanalen finnes fortsatt.** Hvis kanalen er slettet, velger du en ny og lagrer.
4. **Innlegget er nytt.** YouTube-videoer, Rumble-videoer og Mastodon-innlegg som er eldre enn 6 timer, utløser ikke varsler.
5. **Plattformen sjekkes etter tur.** TikTok, Kick, Rumble og Mastodon sjekkes én konto eller kanal om gangen, så varslene kan bli forsinket. På [Premium](/docs/premium)-servere sjekkes de omtrent én gang i minuttet. Se [plattformsidene](/docs/platforms/youtube).
6. **Ingen nøkkelordfiltre hopper over innlegget.** Sjekk [nøkkelordfiltrene](/docs/notifications#keyword-filters) for kontoen.
7. **En test fungerer.** Klikk på **Send test**. Hvis testen kommer frem, men ekte varsler ikke gjør det, ligger problemet sannsynligvis hos plattformen. Spør på [støtteserveren](/support).

## Rollen blir ikke nevnt {#the-role-isnt-mentioned}

- Meldingen må inneholde `{role}`. Det gjør standardmeldingene.
- Rollen må kunne nevnes: Slå på «Tillat alle å @nevne denne rollen» for rollen, eller gi Disping tillatelsen **Nevn @everyone, @here og alle roller**. Kontrollpanelet merker roller Disping ikke kan nevne, med «Mangler tillatelser».
- Testmeldinger pinger aldri. Sjekk med et ekte varsel.

## Tråden, arrangementet eller krysspostingen blir ikke opprettet {#the-thread-event-or-crosspost-isnt-created}

- Tråder krever tillatelsen **Opprett offentlige tråder** og en tekst- eller kunngjøringskanal.
- Live-arrangementer krever tillatelsen **Administrer arrangementer**. De støttes for premierer og direktevideoer på YouTube og for direktesendinger på Twitch, Kick og Rumble.
- Kryssposting krever en kunngjøringskanal. For varsler som sendes gjennom en egen webhook, kreves også **Administrer meldinger**.

Se [Avanserte valg](/docs/notifications/advanced).

## Det egne navnet blir ikke brukt {#the-custom-name-isnt-applied}

Disping trenger tillatelsen **Endre kallenavn**. Hvis den mangler, viser siden «Tilpass boten» en advarsel med knappen **Fiks tillatelsen**. Avataren og bioen tas i bruk uten denne tillatelsen. Se [Egen identitet](/docs/custom-identity).

## Varsler bruker feil navn eller avatar {#notifications-use-the-wrong-name-or-avatar}

- Hvis kontoen har en [egen webhook](/docs/notifications/webhooks), bruker varslene navnet og avataren til webhooken, ikke dem fra Disping eller den egne identiteten.
- Hvis webhooken er slettet, postes varslene som Disping i stedet. Lim inn en ny webhook-URL eller tøm feltet.

## En server vises ikke i kontrollpanelet {#a-server-doesnt-appear-in-the-dashboard}

- Du må være eier eller ha **Administrer server** eller **Administrator** på den serveren.
- Disping må være på serveren. Se [Invitere Disping](/docs/getting-started/invite).
- Klikk på **Oppdater listen** i serverlisten for å oppdatere den.

## Det går ikke an å sende en test {#send-test-doesnt-work}

- For å sende en test må du ha [stemt på Disping på top.gg](/vote) i løpet av de siste 12 timene, med mindre serveren har [Premium](/docs/premium).
- Du kan sende én test hvert 15. sekund.
- Kontoen må ha en lagret kanal.

## Det går ikke an å legge til en konto {#adding-an-account-fails}

- Sjekk formatet på [plattformsiden](/docs/platforms/youtube).
- Plattformen kan ha nådd kontogrensen: 12 per plattform, 64 med [Premium](/docs/premium) eller 200 med Pro.
- X er bare for Premium i betaperioden, med opptil 12 kontoer på Premium, 25 på Pro og 3 i en gratis prøveperiode. Se [X (Twitter)](/docs/platforms/x#availability).
