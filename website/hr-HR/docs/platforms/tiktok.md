# TikTok

Disping objavljuje obavijest kada praćeni TikTok autor objavi novi videozapis ili pokrene LIVE.

## Prihvaćeni oblici {#accepted-formats}

Unesi korisničko ime, dio nakon `tiktok.com/@`, s `@` ili bez. Radi i cijela poveznica na profil poput `https://www.tiktok.com/@username`.

Korisničko ime nije uvijek isto kao ime prikazano na profilu. Ako Disping ne može pronaći račun, kopiraj korisničko ime iz poveznice na profil.

## Što pokreće obavijest {#what-triggers-a-notification}

- **Novi videozapis.** Videozapisi objavljeni u posljednjih 6 sati najavljuju se jednom.
- **Početak LIVE prijenosa.** Svaki se prijenos najavljuje jednom, s naslovom i brojem gledatelja.

Disping provjerava TikTok račune prema rasporedu umjesto da ažuriranja prima odmah. Računi koji su nedavno objavljivali ili prenosili provjeravaju se svake 1 do 3 minute, a računi koji dugo miruju rjeđe. Obavijest može stići nekoliko minuta nakon videozapisa ili početka prijenosa. Na poslužiteljima s [Premiumom](/docs/premium) svaki se TikTok račun provjerava otprilike jednom u minuti.

## Filtriranje {#filtering}

U postavkama računa proširi **O čemu obavijestiti**. Prekidači **Videozapisi** i **LIVE streamovi** određuju što objavljuje obavijest. Oba su prema zadanim postavkama uključena i barem jedan mora ostati uključen.

## Opcije {#options}

- [Stvori događaj uživo](/docs/notifications/advanced#create-live-event): podržano za LIVE prijenose.
- [Stvori nit](/docs/notifications/advanced#create-thread): podržano.

## Oznake {#tags}

TikTok podržava oznake za sve platforme te one u nastavku. Pogledaj [Oznake poruke](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Oznaka</th><th>Zamjenjuje se s</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Prvi redak opisa videozapisa ili naslov LIVE prijenosa</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> ili <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> ili <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Broj gledatelja LIVE prijenosa u trenutku najave, na primjer <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Broj gledatelja u kratkom obliku, na primjer <code>1.5k</code></td></tr>
</tbody>
</table>
