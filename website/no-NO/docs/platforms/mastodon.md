# Mastodon

Disping poster et varsel når en Mastodon-konto du følger, publiserer eller deler et innlegg.

## Godtatte formater {#accepted-formats}

Skriv inn hele handlet, inkludert serveren, med eller uten `@` foran, for eksempel `user@mastodon.social`. Du kan også lime inn profilens URL, for eksempel `https://mastodon.social/@user`. Et navn uten server, som `user`, godtas ikke, fordi Disping må vite hvilken server kontoen er på.

## Hva som utløser et varsel {#what-triggers-a-notification}

Et nytt innlegg eller en deling. Svar utløser ikke varsler, og innlegg som er eldre enn 6 timer, hoppes over. Disping sjekker Mastodon-kontoene som følges, én etter én, så forsinkelsen avhenger av hvor mange Mastodon-kontoer som følges på tvers av alle servere.

## Valg {#options}

[Opprett tråd](/docs/notifications/advanced#create-thread) støttes. Live-arrangementer støttes ikke for Mastodon.

## Tagger {#tags}

Mastodon støtter [taggene for alle plattformer](/docs/notifications/messages#tags-for-every-platform).
