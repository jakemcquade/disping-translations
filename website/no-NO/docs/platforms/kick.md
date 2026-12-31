# Kick

Disping poster et varsel når en Kick-strømmer du følger, går live.

## Godtatte formater {#accepted-formats}

Skriv inn kanalnavnet, delen etter `kick.com/`, med eller uten `@`.

## Hva som utløser et varsel {#what-triggers-a-notification}

En sending som går live. Disping sjekker Kick-kanalene som følges, én etter én, så forsinkelsen avhenger av hvor mange Kick-kanaler som følges på tvers av alle servere.

## Mens sendingen er live {#while-the-stream-is-live}

En sending som nettopp har startet, viser ofte 0 seere. Etter omtrent 5 minutter oppdaterer Disping varselet én gang med gjeldende antall seere, tittel og spill.

## Når sendingen slutter {#when-the-stream-ends}

Når sendingen slutter, redigerer Disping varselet for å vise hvor lenge den varte og det høyeste antallet seere, for eksempel «🔴 Was live for 3h 12m · peak 1.4k viewers». Forhåndsvisningsbildet av sendingen fjernes. Redigeringen pinger ingen. Disping oppdager slutten i løpet av noen minutter.

## Valg {#options}

- [Opprett live-arrangement](/docs/notifications/advanced#create-live-event) støttes.
- [Opprett tråd](/docs/notifications/advanced#create-thread) støttes.

## Tagger {#tags}

Kick støtter taggene for alle plattformer, pluss `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` og `{formattedViewers}`. Se [Twitch- og Kick-tagger](/docs/notifications/messages#twitch-and-kick).
