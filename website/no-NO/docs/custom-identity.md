# Egen identitet

Krever Disping Premium.

En egen identitet gir Disping eget navn, egen avatar og egen bio på én server. Alle meldinger Disping poster på den serveren, bruker den, også varsler.

## Sett opp en egen identitet {#set-up-a-custom-identity}

1. Åpne serveren i [kontrollpanelet](/dashboard).
2. Klikk på **Tilpass boten** i toppteksten.
3. Under **Avatar** klikker du på **Last opp** eller slipper et bilde på avataren, eller klikker på **Bruk serverikonet**.
4. I dialogen **Beskjær avatar** drar du bildet for å plassere det og bruker **Zoom** for å skalere det. Klikk på **Bruk**.
5. Fyll ut **Navn** og eventuelt **Bio**.
6. Sjekk forhåndsvisningen i fanene **Melding** og **Profil**.
7. Klikk på **Lagre endringer**.

Endringen er synlig i Discord i løpet av noen sekunder.

## Krav og grenser {#requirements-and-limits}

<table>
<thead><tr><th>Felt</th><th>Grense</th></tr></thead>
<tbody>
<tr><td>Avatar</td><td>PNG, JPEG, WebP eller GIF, opptil 8 MB. Disping beskjærer bildet til et kvadrat og komprimerer det. For GIF-er brukes det første bildet.</td></tr>
<tr><td>Navn</td><td>Opptil 32 tegn. Navn som inneholder «discord», «clyde», «system», «@everyone» eller «@here», eller som bare består av blanke tegn, er ikke tillatt.</td></tr>
<tr><td>Bio</td><td>Opptil 190 tegn.</td></tr>
</tbody>
</table>

- Uten Premium kan siden fortsatt brukes til å prøve ut en identitet og se forhåndsvisningen. Lagre-knappen viser **Lås opp med Premium** og åpner kjøpssiden. Hvis du fortsatt kan starte en gratis prøveperiode, viser den **Start 14 dagers gratis prøveperiode** og åpner betalingen direkte.
- Et eget navn krever tillatelsen **Endre kallenavn**. Hvis den mangler, viser siden en advarsel med knappen **Fiks tillatelsen**. Avataren og bioen kan lagres uten den.
- Endringer kan lagres én gang hvert 30. sekund.

## Tilbakestill eller fjern identiteten {#reset-or-remove-the-identity}

- **Tilbakestill til standard** under avataren fjerner den egne avataren. Hvis **Navn** eller **Bio** er tomt, brukes standardnavnet eller ingen bio. Lagre for å ta det i bruk.
- **Tilbakestill** i bunnteksten forkaster ulagrede endringer.
- **Fjern identitet** gir Disping tilbake standardnavnet, standardavataren og standardbioen og sletter den lagrede identiteten.

## Merknader {#notes}

- Varsler som sendes gjennom en [egen webhook](/docs/notifications/webhooks), beholder navnet og avataren til webhooken.
- Hvis Premium avsluttes, går Disping tilbake til standardutseendet. Identiteten forblir lagret og tas i bruk igjen når Premium fornyes. Se [Når Premium avsluttes](/docs/premium#when-premium-ends).
