# Kick

Disping objavljuje obavijest kada praćeni streamer na platformi Kick krene uživo.

## Prihvaćeni oblici {#accepted-formats}

Unesi naziv kanala, dio nakon `kick.com/`, s `@` ili bez.

## Što pokreće obavijest {#what-triggers-a-notification}

Početak prijenosa. Disping praćene Kick kanale provjerava jedan za drugim, pa kašnjenje ovisi o tome koliko se Kick kanala prati na svim poslužiteljima.

## Tijekom prijenosa {#while-the-stream-is-live}

Prijenos koji je tek počeo često prikazuje 0 gledatelja. Nakon otprilike 5 minuta Disping jednom ažurira obavijest trenutačnim brojem gledatelja, naslovom i igrom.

## Kada prijenos završi {#when-the-stream-ends}

Kada prijenos završi, Disping uređuje obavijest i prikazuje koliko je trajao i najveći broj gledatelja, na primjer „🔴 Was live for 3h 12m · peak 1.4k viewers”. Slika pregleda prijenosa se uklanja. Uređivanje nikoga ne pinga. Disping primjećuje kraj u roku od nekoliko minuta.

## Opcije {#options}

- [Stvori događaj uživo](/docs/notifications/advanced#create-live-event): podržano.
- [Stvori nit](/docs/notifications/advanced#create-thread): podržano.

## Oznake {#tags}

Kick podržava oznake za sve platforme te `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` i `{formattedViewers}`. Pogledaj [Twitch i Kick oznake](/docs/notifications/messages#twitch-and-kick).
