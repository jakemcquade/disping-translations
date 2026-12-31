# Følge en konto

Denne siden forklarer hvordan du følger en konto, endrer hvor varslene havner, tester dem og slutter å følge kontoen.

## Følg en konto {#track-an-account}

1. Åpne serveren din i [kontrollpanelet](/dashboard).
2. Velg plattformfanen, for eksempel **YouTube**.
3. Klikk på **Følg konto** (på telefon: **Følg**).
4. Skriv inn kontoen under **Brukernavn**. Hver [plattformside](/docs/platforms/youtube) viser hvilke formater som godtas.
5. Velg kanalen varslene skal postes i under **Kanal**. Du kan skrive for å søke i listen.
6. Klikk på **Send**.

Disping slår opp kontoen på plattformen. Hvis den ikke finnes, viser dialogen en feil, og ingenting lagres.

Kanaler der Disping mangler **Se kanal** eller **Send meldinger**, er merket i kanallisten. Se [Invitere Disping](/docs/getting-started/invite#channel-permissions).

## Grenser {#limits}

En server kan følge opptil **12 kontoer per plattform** gratis, **64** med [Disping Premium](/docs/premium) eller **200** med Pro. Kontoer som ble lagt til før grensen ble endret, fortsetter å fungere; du kan bare ikke legge til flere på den plattformen før det er færre enn 12.

X har egne grenser i betaperioden: Det er bare for Premium, med opptil **12** kontoer på Premium, **25** på Pro og **3** i en gratis prøveperiode. Se [X (Twitter)](/docs/platforms/x#availability).

## Endre kanalen eller rollen {#change-the-channel-or-role}

1. Klikk på kontoen i kontolisten.
2. Under **Hvor det postes** velger du en ny **Kanal** og eventuelt en **Rolle** som skal nevnes. Du kan søke i begge listene ved å skrive.
3. Klikk på **Lagre endringer** (på telefon: **Lagre**).

Rollen settes inn der meldingen inneholder `{role}`. Standardmeldingen for alle plattformer begynner med `{role}`. Hvis den valgte rollen er serverens `@everyone`-rolle, nevner varselet `@everyone`.

Roller som Disping ikke kan nevne, er merket med «Mangler tillatelser». For å nevne dem slår du på «Tillat alle å @nevne denne rollen» for rollen, eller gir Disping tillatelsen **Nevn @everyone, @here og alle roller**.

## Nøkkelordfiltre {#keyword-filters}

Utvid **Hva det varsles om** for å begrense hvilke innlegg som utløser et varsel:

- **Varsle bare hvis det nevner**: Disping poster bare når innlegget nevner minst ett av disse nøkkelordene.
- **Hopp over hvis det nevner**: Disping hopper over alle innlegg som nevner et av disse nøkkelordene, selv om de også passer med et nøkkelord ovenfor.

Skill nøkkelordene med komma. Disping sjekker tittelen og beskrivelsen til innlegget og skiller ikke mellom store og små bokstaver. La begge feltene stå tomme for å få varsel om alle innlegg. Testmeldinger ignorerer nøkkelordfiltre.

## Send en testmelding {#send-a-test-message}

Klikk på **Send test** i innstillingene for kontoen. Disping poster et testvarsel i den valgte kanalen.

- Testen bruker kontoens nyeste innlegg eller sending når det finnes, og ellers et eksempelinnlegg.
- Testmeldinger pinger ingen, selv om meldingen inneholder en rolle, `@everyone` eller `@here`.
- For å sende en test må du ha [stemt på Disping på top.gg](/vote) i løpet av de siste 12 timene, med mindre serveren har [Premium](/docs/premium).
- Du kan sende én test hvert 15. sekund.

Lagre endringene før du tester. Testen bruker de lagrede innstillingene, ikke ulagrede endringer.

## Kontostatus {#account-status}

Kontolisten viser hver konto som **Aktiv**, **Satt på pause** eller **Poster ikke**. Disping poster ikke varsler for kontoer som er satt på pause.

**Poster ikke** betyr at det siste varselet for kontoen ikke kunne sendes. Hold musepekeren over statusen for å se hvorfor, for eksempel «Missing Send Messages in #alerts» eller «Channel was deleted or Disping can't see it». Innstillingspanelet for kontoen viser hele årsaken. Løs problemet, og klikk deretter på **Lagre endringer**: Når du lagrer, sjekkes kanalen på nytt og advarselen fjernes.

Hold musepekeren over **Aktiv** for å se når Disping sist postet for kontoen.

Når en konto på en server har statusen **Poster ikke**, viser serversiden en rød linje over plattformfanene med antall kontoer som feiler, og årsaken. Knappen åpner den første kontoen som feiler. Plattformfaner med kontoer som feiler har en rød prikk, og kortet til serveren i serverlisten viser antallet.

## Last inn en konto på nytt {#reload-an-account}

Dette oppdaterer visningsnavnet og avataren til kontoen fra plattformen. Velg én eller flere kontoer, og klikk på **Last inn på nytt** i utvalgslinjen. Se [Velge flere kontoer](/docs/getting-started/dashboard#selecting-several-accounts).

## Slutt å følge {#stop-tracking}

- Én konto: Åpne innstillingene, klikk på **Slett** og deretter **Slutt å følge**.
- Flere kontoer: Velg dem, klikk på **Slett** i utvalgslinjen og deretter **Slutt å følge**.

Dette kan ikke angres. Hvis du vil følge kontoen igjen, må du legge den til på nytt.
