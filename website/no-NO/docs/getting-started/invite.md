# Invitere Disping

Denne siden forklarer hvordan du legger til Disping på en Discord-server, og hvilke tillatelser den bruker.

## Slik inviterer du {#invite-steps}

Du trenger tillatelsen **Administrer server** på serveren.

1. Åpne [kontrollpanelet](/dashboard) og logg inn med Discord.
2. Klikk på **Inviter Disping**.
3. Velg serveren i Discord-vinduet, og klikk på **Fortsett**.
4. Se gjennom tillatelsene, og klikk på **Autoriser**.
5. Tilbake i kontrollpanelet klikker du på **Oppdater listen** hvis serveren ikke vises ennå.

Fra siden til en server kan du også åpne serverbytteren og velge **Inviter Disping**. Fremgangsmåten er den samme.

## Tillatelser det bes om {#permissions-requested}

Invitasjonslenken ber om disse tillatelsene for rollen til Disping.

<table>
<thead><tr><th>Tillatelse</th><th>Brukes til</th></tr></thead>
<tbody>
<tr><td>Se kanaler</td><td>Se kanalen et varsel postes i. Påkrevd.</td></tr>
<tr><td>Send meldinger</td><td>Poste varsler. Påkrevd.</td></tr>
<tr><td>Send meldinger i tråder</td><td>Poste varsler i tråder og foruminnlegg.</td></tr>
<tr><td>Bygg inn lenker</td><td>Vise embeden som følger med hvert varsel.</td></tr>
<tr><td>Bruk eksterne emojier</td><td>Vise emojiene til Disping i meldinger og knapper.</td></tr>
<tr><td>Nevn @everyone, @here og alle roller</td><td>Nevne <code>@everyone</code>, <code>@here</code> eller en rolle der «Tillat alle å @nevne denne rollen» ikke er slått på.</td></tr>
<tr><td>Opprett offentlige tråder</td><td><a href="/docs/notifications/advanced#create-thread">Opprett tråd</a>.</td></tr>
<tr><td>Administrer arrangementer</td><td><a href="/docs/notifications/advanced#create-live-event">Opprett live-arrangement</a>.</td></tr>
<tr><td>Endre kallenavn</td><td>Bruke et <a href="/docs/custom-identity">eget navn</a>.</td></tr>
<tr><td>Legg ved filer</td><td>Inkludert i invitasjonslenken.</td></tr>
</tbody>
</table>

For å kryssposte varsler som sendes gjennom en [egen webhook](/docs/notifications/webhooks), må du også gi rollen til Disping **Administrer meldinger** i den kunngjøringskanalen.

Hvis Disping ble lagt til på serveren før disse tillatelsene var en del av invitasjonslenken, kan rollen mangle noen av dem. Gi dem til rollen til Disping under **Serverinnstillinger** → **Roller**, eller inviter Disping på nytt fra kontrollpanelet for å oppdatere dem.

## Kanaltillatelser {#channel-permissions}

Kanaloverstyringer gjelder etter rolletillatelser. Hvis en kanal nekter Disping **Se kanal** eller **Send meldinger**, kan den ikke poste der, selv om rollen tillater det. Kontrollpanelet merker slike kanaler med «Mangler tillatelser: Se kanal» eller «Mangler tillatelser: Send meldinger».

Hvis tillatelsene endres etter oppsettet, kan du se [Feilsøking](/docs/troubleshooting).
