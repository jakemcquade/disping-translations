# YouTube

Disping poster et varsel når en YouTube-kanal du følger laster opp en video eller Short, starter en premiere eller går live. Du kan velge hvilke av disse du vil varsles om.

## Godtatte formater {#accepted-formats}

Skriv inn ett av følgende under **Brukernavn**:

- Kanalens handle, med eller uten `@`, for eksempel `@example`
- Kanal-ID-en, som begynner med `UC`
- Navnet i en eldre egendefinert URL, delen etter `youtube.com/c/`

## Hva som utløser et varsel {#what-triggers-a-notification}

- En ny video eller Short.
- En premiere eller direktevideo. Standardmeldingen sier da «is premiering» i stedet for «just posted». Som standard skjer dette når den planlegges. Se [Planlagte sendinger og premierer](/docs/platforms/youtube#scheduled-streams-and-premieres).

Du kan slå av hver av disse under [Filtrering](/docs/platforms/youtube#filtering).

Varsler sendes i sanntid: YouTube sender hver nye video til Disping så snart den er publisert, og Disping poster den med en gang. Bare videoer som er publisert de siste 6 timene, utløser et varsel.

Hvis YouTube sender en oppdatering for en video som allerede har et varsel, for eksempel etter en tittelendring, redigerer Disping det eksisterende varselet i stedet for å poste et nytt. Varsler for slettede videoer redigeres ikke.

## Filtrering {#filtering}

Utvid **Hva det varsles om** i innstillingene for kontoen. Bryterne **Videoer**, **Direktesendinger** og **Shorts** bestemmer hvilke opplastinger som poster et varsel. Alle tre er på som standard, og minst én må være på.

<table>
<thead><tr><th>Innstilling</th><th>Omfatter</th></tr></thead>
<tbody>
<tr><td>Videoer</td><td>Vanlige opplastinger og premierer.</td></tr>
<tr><td>Direktesendinger</td><td>Direktesendinger, også planlagte. Opptaket av en avsluttet sending regnes som en direktesending, så det utløser ikke et nytt varsel.</td></tr>
<tr><td>Shorts</td><td>Videoer som er postet som YouTube Shorts.</td></tr>
</tbody>
</table>

Slå for eksempel av **Shorts** for å bare få videoer og direktesendinger, eller slå av **Videoer** og **Shorts** for å bare få direktesendinger. Hvis Disping ikke kan avgjøre om en opplasting er en Short, behandles den som en vanlig video.

## Planlagte sendinger og premierer {#scheduled-streams-and-premieres}

Som standard poster Disping en planlagt sending eller premiere så snart skaperen planlegger den. Hvis du heller vil poste når den starter, slår du på **Vent til det starter** under **Hva det varsles om**.

Når denne innstillingen er på, begynner Disping å sjekke 10 minutter før det planlagte tidspunktet og poster innen få minutter etter at sendingen går live. Hvis sendingen avlyses, eller ikke har startet 12 timer etter det planlagte tidspunktet, postes det ikke noe varsel.

## Valg {#options}

- [Opprett tråd](/docs/notifications/advanced#create-thread) støttes.
- [Opprett live-arrangement](/docs/notifications/advanced#create-live-event) støttes for premierer og direktevideoer.

## Tagger {#tags}

YouTube støtter taggene for alle plattformer, pluss `{title}`, `{postType}` og `{postTypeWithGrammar}`. Se [YouTube-tagger](/docs/notifications/messages#youtube).
