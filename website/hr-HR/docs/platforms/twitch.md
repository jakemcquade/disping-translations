# Twitch

Disping objavljuje obavijest kada praćeni streamer na platformi Twitch krene uživo.

## Prihvaćeni oblici {#accepted-formats}

Unesi korisničko ime streamera na Twitchu, dio nakon `twitch.tv/`, s `@` ili bez.

## Što pokreće obavijest {#what-triggers-a-notification}

Početak prijenosa. Obavijesti se šalju u stvarnom vremenu: Twitch javlja Dispingu čim prijenos počne, a Disping odmah objavljuje.

## Tijekom prijenosa {#while-the-stream-is-live}

Prijenos koji je tek počeo često prikazuje 0 gledatelja. Nakon otprilike 5 minuta Disping jednom ažurira obavijest trenutačnim brojem gledatelja, naslovom i igrom.

## Kada prijenos završi {#when-the-stream-ends}

Kada prijenos završi, Disping uređuje obavijest i prikazuje koliko je trajao i najveći broj gledatelja, na primjer „🔴 Was live for 3h 12m · peak 1.4k viewers”. Slika pregleda prijenosa se uklanja. Uređivanje nikoga ne pinga. Disping primjećuje kraj u roku od nekoliko minuta.

## Opcije {#options}

- [Stvori nit](/docs/notifications/advanced#create-thread): podržano.
- [Stvori događaj uživo](/docs/notifications/advanced#create-live-event): podržano.

## Oznake {#tags}

Twitch podržava oznake za sve platforme te `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` i `{formattedViewers}`. Pogledaj [Twitch i Kick oznake](/docs/notifications/messages#twitch-and-kick).
