# Kick

Disping poston një njoftim kur një streamer i ndjekur në Kick del live.

## Formatet e pranuara {#accepted-formats}

Shkruaj emrin e kanalit, pjesën pas `kick.com/`, me ose pa `@`.

## Çfarë sjell një njoftim {#what-triggers-a-notification}

Një transmetim që nis. Disping i kontrollon kanalet Kick të ndjekura një nga një, ndaj vonesa varet nga sa kanale Kick ndiqen në të gjithë serverët.

## Gjatë transmetimit {#while-the-stream-is-live}

Një transmetim që sapo ka nisur shpesh tregon 0 shikues. Pas rreth 5 minutash, Disping e përditëson njoftimin një herë me numrin aktual të shikuesve, titullin dhe lojën.

## Kur përfundon transmetimi {#when-the-stream-ends}

Kur transmetimi përfundon, Disping e ndryshon njoftimin për të treguar sa zgjati dhe kulmin e shikuesve, për shembull "🔴 Was live for 3h 12m · peak 1.4k viewers". Figura e parapamjes së transmetimit hiqet. Ndryshimi nuk njofton askënd. Disping e vëren përfundimin brenda pak minutash.

## Opsionet {#options}

- [Krijo event live](/docs/notifications/advanced#create-live-event) mbështetet.
- [Krijo thread](/docs/notifications/advanced#create-thread) mbështetet.

## Etiketat {#tags}

Kick mbështet etiketat për të gjitha platformat, si dhe `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` dhe `{formattedViewers}`. Shiko [Etiketat e Twitch dhe Kick](/docs/notifications/messages#twitch-and-kick).
