# Embeds

Hvert varsel kan ha en embed under meldingen. Denne siden beskriver innstillingene for embeden.

## Vis eller skjul embeden {#show-or-hide-the-embed}

Utvid **Embed** i innstillingene for kontoen, og slå **Vis embed** på eller av. Når den er av, poster Disping bare meldingen, og de andre embed-innstillingene er deaktivert.

## Embed-innstillinger {#embed-settings}

<table>
<thead><tr><th>Innstilling</th><th>Beskrivelse</th><th>Grense</th></tr></thead>
<tbody>
<tr><td>Bilde-URL for forfatter</td><td>Et lite bilde ved siden av forfatterteksten. Bruk <code>{author.avatar}</code> for avataren til kontoen.</td><td>256 tegn</td></tr>
<tr><td>Forfatternavn</td><td>Tekst øverst i embeden. Tagger støttes.</td><td>256 tegn</td></tr>
<tr><td>Embed-tittel</td><td>Tittelen på embeden. Den lenker til innlegget. Tagger støttes.</td><td>256 tegn</td></tr>
<tr><td>Embed-beskrivelse</td><td>Tekst under tittelen. Tagger støttes.</td><td>4096 tegn</td></tr>
<tr><td>Miniatyrbilde-URL</td><td>Et lite bilde øverst til høyre i embeden. Bruk <code>{author.avatar}</code> for avataren til kontoen. Må begynne med <code>https://</code>.</td><td>512 tegn</td></tr>
<tr><td>Bunntekst</td><td>Tekst nederst i embeden. Tagger støttes. Hvis feltet er tomt, vises navnet på plattformen.</td><td>1024 tegn</td></tr>
<tr><td>Vis innleggsbilde</td><td>Viser miniatyrbildet eller bildet fra innlegget som det store bildet i embeden. Slå det av for et mindre varsel.</td><td></td></tr>
<tr><td>Embed-farge</td><td>Fargen på stripen til venstre i embeden.</td><td>Se nedenfor</td></tr>
</tbody>
</table>

Tomme felt vises ikke. Du finner mer om tagger under [Egne meldinger](/docs/notifications/messages#tags).

## Farger {#colors}

Klikk på en av fargeprøvene: Rød, Oransje, Gul, Grønn, Blå, Lilla, Karmosinrød, Brun, Svart, Mørkegrå eller Hvit. For andre farger klikker du på **Egen** og velger en farge. Den valgte fargen har en ring rundt seg.

Hvis ingen farge er valgt, bruker Disping fargen til plattformen: rød for YouTube, lilla for Twitch og Mastodon, karmosinrød for TikTok, grønn for Kick og Rumble, blå for Bluesky og nesten svart (<code>#0F1419</code>) for X.

**Forhåndsvisning i Discord**, under innstillingene, viser embeden med eksempeldata mens du redigerer den.

## Deler du ikke kan endre {#parts-you-cant-change}

- **Bunntekstikon**: ikonet til plattformen, som vises ved siden av bunnteksten.
- **Visningsknapp**: en knapp under varselet som åpner innlegget.
