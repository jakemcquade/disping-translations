# YouTube

Disping objavljuje obavijest kada praćeni YouTube kanal prenese videozapis ili Short, pokrene premijeru ili krene uživo. Možeš odabrati o čemu od toga želiš obavijesti.

## Prihvaćeni oblici {#accepted-formats}

U polje **Korisničko ime** unesi jedno od sljedećeg:

- Oznaka kanala, s `@` ili bez, na primjer `@example`
- ID kanala, koji počinje s `UC`
- Naziv starog prilagođenog URL-a, dio nakon `youtube.com/c/`

## Što pokreće obavijest {#what-triggers-a-notification}

- Novi videozapis ili Short.
- Premijera ili videozapis uživo. Zadana poruka tada glasi „is premiering” umjesto „just posted”. Prema zadanim postavkama to se događa pri zakazivanju. Pogledaj [Zakazani prijenosi i premijere](/docs/platforms/youtube#scheduled-streams-and-premieres).

Svaku od ovih opcija možeš isključiti u odjeljku [Filtriranje](/docs/platforms/youtube#filtering).

Obavijesti se šalju u stvarnom vremenu: YouTube svaki novi videozapis šalje Dispingu čim se objavi, a Disping ga odmah objavljuje. Obavijest pokreću samo videozapisi objavljeni u posljednjih 6 sati.

Ako YouTube pošalje ažuriranje za videozapis koji već ima obavijest, na primjer nakon promjene naslova, Disping uređuje postojeću obavijest umjesto da objavi novu. Obavijesti za izbrisane videozapise ne uređuju se.

## Filtriranje {#filtering}

U postavkama računa proširi **O čemu obavijestiti**. Prekidači **Videozapisi**, **Streamovi uživo** i **Shorts** određuju koji sadržaj objavljuje obavijest. Sva tri su prema zadanim postavkama uključena i barem jedan mora ostati uključen.

<table>
<thead><tr><th>Postavka</th><th>Obuhvaća</th></tr></thead>
<tbody>
<tr><td>Videozapisi</td><td>Obični videozapisi i premijere.</td></tr>
<tr><td>Streamovi uživo</td><td>Prijenosi uživo, uključujući zakazane. Snimka završenog prijenosa računa se kao prijenos uživo, pa ne pokreće drugu obavijest.</td></tr>
<tr><td>Shorts</td><td>Videozapisi objavljeni kao YouTube Shorts.</td></tr>
</tbody>
</table>

Na primjer, isključi **Shorts** da dobivaš samo videozapise i prijenose uživo ili isključi **Videozapisi** i **Shorts** da dobivaš samo prijenose uživo. Ako Disping ne može utvrditi je li sadržaj Short, tretira ga kao običan videozapis.

## Zakazani prijenosi i premijere {#scheduled-streams-and-premieres}

Disping prema zadanim postavkama objavljuje zakazani prijenos ili premijeru čim ih autor zakaže. Da se objavi tek kad počne, uključi **Pričekaj početak** u odjeljku **O čemu obavijestiti**.

Kada je ta postavka uključena, Disping počinje provjeravati 10 minuta prije zakazanog vremena i objavljuje u roku od nekoliko minuta nakon početka prijenosa. Ako se prijenos otkaže ili ne počne ni 12 sati nakon zakazanog vremena, obavijest se ne objavljuje.

## Opcije {#options}

- [Stvori nit](/docs/notifications/advanced#create-thread): podržano.
- [Stvori događaj uživo](/docs/notifications/advanced#create-live-event): podržano za premijere i videozapise uživo.

## Oznake {#tags}

YouTube podržava oznake za sve platforme te `{title}`, `{postType}` i `{postTypeWithGrammar}`. Pogledaj [YouTube oznake](/docs/notifications/messages#youtube).
