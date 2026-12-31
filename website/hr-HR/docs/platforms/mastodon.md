# Mastodon

Disping objavljuje obavijest kada praćeni Mastodon račun objavi ili podijeli objavu.

## Prihvaćeni oblici {#accepted-formats}

Unesi cijelu oznaku uključujući poslužitelj, s početnim `@` ili bez, na primjer `user@mastodon.social`. Možeš i zalijepiti URL profila, na primjer `https://mastodon.social/@user`. Ime bez poslužitelja, poput `user`, ne prihvaća se jer Disping mora znati na kojem je poslužitelju račun.

## Što pokreće obavijest {#what-triggers-a-notification}

Nova objava ili dijeljenje. Odgovori ne pokreću obavijesti, a objave starije od 6 sati se preskaču. Disping praćene Mastodon račune provjerava jedan za drugim, pa kašnjenje ovisi o tome koliko se Mastodon računa prati na svim poslužiteljima.

## Opcije {#options}

[Stvori nit](/docs/notifications/advanced#create-thread): podržano. Događaji uživo nisu podržani za Mastodon.

## Oznake {#tags}

Mastodon podržava [oznake za sve platforme](/docs/notifications/messages#tags-for-every-platform).
