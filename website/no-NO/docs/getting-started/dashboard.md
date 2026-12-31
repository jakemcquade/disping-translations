# Dashbordet

Du setter opp Disping i [kontrollpanelet](/dashboard). Denne siden beskriver hvordan det er bygd opp.

## Logge inn {#logging-in}

Klikk på **Logg inn** og autoriser med Discord. Disping ber om tilgangene `identify` og `guilds`. De lar den lese Discord-profilen din og listen over servere du er på. Den leser ikke meldingene eller e-postadressen din.

## Serverliste {#server-list}

Kontrollpanelet viser serverne der Disping er til stede, og der du er eier eller har tillatelsen **Administrer server** eller **Administrator**.

Hvert serverkort viser rollen din på serveren, hvor mange kontoer den følger (eller **Ikke satt opp ennå**), et **Premium**-merke hvis serveren har [Premium](/docs/premium), og et rødt antall kontoer som **feiler** hvis noen ikke kan poste.

Hvis du har et Premium-abonnement, viser serverkortene **Aktiver Premium** så lenge du har Premium-servere igjen. ⋯-menyen har **Fjern Premium** på servere der du har aktivert det. Når du flytter Premium til en annen server, frigjøres plassen. Se [Bruke Premium på en server](/docs/premium#using-premium-on-a-server).

Profilmenyen øverst til høyre har **Administrer fakturering** når du abonnerer med kort.

- Klikk på en server for å åpne den. Den åpnes på den første plattformen som har kontoer du følger.
- Klikk på **Oppdater listen** for å oppdatere listen, for eksempel etter at du har invitert Disping eller endret tillatelsene dine.
- Klikk på **Inviter Disping** for å legge til Disping på en annen server. Se [Invitere Disping](/docs/getting-started/invite).

På smale skjermer vises **Oppdater listen** og **Inviter Disping** som ikonknapper.

## Serversiden {#server-page}

Serversiden har disse delene:

- **Topptekst**: en tilbakepil til serverlisten, serverbytteren, **Tilpass boten** og **Følg konto**. Serverbytteren viser de andre serverne dine og har også **Inviter Disping** og **Alle servere**.
- **Kontoer som feiler**: Hvis en konto ikke kan poste, viser en rød linje hvor mange det gjelder og hvorfor, med en knapp som åpner den første. Se [Kontostatus](/docs/notifications#account-status).
- **Plattformfaner**: én fane per plattform, med antall kontoer du følger. En rød prikk markerer plattformer med kontoer som feiler. X har et **Beta**-merke; på servere uten Premium får du beskjed om at X bare er for Premium i betaperioden når du prøver å følge en X-konto. På telefon kan du sveipe i fanene eller trykke på pilene i kantene for å se flere plattformer.
- **Kontoliste**: Hver rad viser kontoen, kanalen den poster i, rollen den nevner, og statusen. Kontoene er sortert etter navn. Bruk søkefeltet til å filtrere listen; trykk på **Esc** eller klikk på **×** for å tømme det.

## Kontoinnstillinger {#account-settings}

Klikk på en konto for å åpne innstillingene. På en bred skjerm åpnes de i et sidepanel ved siden av listen; på telefon åpnes de i fullskjerm med fanene **Innstillinger** og **Forhåndsvisning**.

Innstillingene er delt inn i seksjoner:

- **Hvor det postes**: kanalen og rollen som skal nevnes. Se [Følge en konto](/docs/notifications#change-the-channel-or-role).
- **Melding**: meldingsteksten. Se [Egne meldinger](/docs/notifications/messages).
- **Hva det varsles om**: innholdstyper (bare YouTube) og nøkkelordfiltre. Se [Nøkkelordfiltre](/docs/notifications#keyword-filters).
- **Embed**: embeden under meldingen. Se [Embeds](/docs/notifications/embeds).
- **Avansert**: webhook, kryssposting, tråder og live-arrangementer. Se [Avanserte valg](/docs/notifications/advanced).

**Hvor det postes** og **Melding** er alltid åpne. Klikk på navnene på de andre seksjonene for å utvide eller skjule dem. En blå prikk ved siden av et seksjonsnavn betyr at den har ulagrede endringer; en rød prikk betyr at den har en feil, og den seksjonen åpnes automatisk. Hold musepekeren over ⓘ-ikonet ved siden av en innstilling, eller sett fokus på det, for å se hva den gjør.

Du kan søke i kanal- og rollelistene: Åpne listen og skriv, eller sett fokus på den og begynn å skrive.

Under innstillingene (på telefon i fanen **Forhåndsvisning**) viser **Forhåndsvisning i Discord** hvordan varselet vil se ut, med eksempeldata for tagger som `{post.title}`. Klikk på **Send test** for å poste et ekte varsel.

Når du klikker på en annen konto mens panelet er åpent, beholder panelet rulleposisjonen og hvilke seksjoner som er utvidet, slik at du kan sammenligne samme innstilling på tvers av kontoer. Dette tilbakestilles når du lukker panelet.

## Velge flere kontoer {#selecting-several-accounts}

På en bred skjerm bruker du avmerkingsboksene i kontolisten. På telefon trykker du først på **Velg**. Når kontoer er valgt, vises en linje med:

- **Last inn på nytt**: oppdaterer navn og avatar for hver konto fra plattformen.
- **Slett**: slutter å følge hver konto, etter bekreftelse.
- **Fjern valg**: fjerner utvalget.

## Ulagrede endringer {#unsaved-changes}

Hvis du endrer innstillingene for en konto eller den [egne identiteten](/docs/custom-identity) og prøver å forlate siden, spør kontrollpanelet om endringene skal forkastes. Klikk på **Fortsett å redigere** for å bli, eller **Forkast** for å gå uten å lagre.
