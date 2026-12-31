# Embedovi

Svaka obavijest ispod poruke može imati embed. Ova stranica opisuje postavke embeda.

## Prikaz ili skrivanje embeda {#show-or-hide-the-embed}

U postavkama računa proširi **Embed** i uključi ili isključi **Prikaži embed**. Kada je isključen, Disping objavljuje samo poruku, a ostale postavke embeda nisu dostupne.

## Postavke embeda {#embed-settings}

<table>
<thead><tr><th>Postavka</th><th>Opis</th><th>Ograničenje</th></tr></thead>
<tbody>
<tr><td>URL slike autora</td><td>Mala slika pokraj teksta autora. Koristi <code>{author.avatar}</code> za avatar računa.</td><td>256 znakova</td></tr>
<tr><td>Ime autora</td><td>Tekst na vrhu embeda. Podržava oznake.</td><td>256 znakova</td></tr>
<tr><td>Naslov embeda</td><td>Naslov embeda. Vodi na objavu. Podržava oznake.</td><td>256 znakova</td></tr>
<tr><td>Opis embeda</td><td>Tekst ispod naslova. Podržava oznake.</td><td>4096 znakova</td></tr>
<tr><td>URL sličice</td><td>Mala slika u gornjem desnom kutu embeda. Koristi <code>{author.avatar}</code> za avatar računa. Mora počinjati s <code>https://</code>.</td><td>512 znakova</td></tr>
<tr><td>Tekst podnožja</td><td>Tekst na dnu embeda. Podržava oznake. Ako je prazno, prikazuje se naziv platforme.</td><td>1024 znaka</td></tr>
<tr><td>Prikaži sliku objave</td><td>Prikazuje sličicu ili sliku objave kao veliku sliku u embedu. Isključi za manju obavijest.</td><td></td></tr>
<tr><td>Boja embeda</td><td>Boja trake s lijeve strane embeda.</td><td>Pogledaj u nastavku</td></tr>
</tbody>
</table>

Prazna polja se ne prikazuju. Za oznake pogledaj [Prilagođene poruke](/docs/notifications/messages#tags).

## Boje {#colors}

Klikni jedan od uzoraka boja: Crvena, Narančasta, Žuta, Zelena, Plava, Ljubičasta, Grimizna, Smeđa, Crna, Tamnosiva ili Bijela. Za bilo koju drugu boju klikni **Prilagođeno** i odaberi je. Odabrana boja ima prsten oko sebe.

Ako nijedna boja nije odabrana, Disping koristi boju platforme: crvenu za YouTube, ljubičastu za Twitch i Mastodon, grimiznu za TikTok, zelenu za Kick i Rumble, plavu za Bluesky i gotovo crnu (<code>#0F1419</code>) za X.

**Pregled u Discordu**, ispod postavki, prikazuje embed s oglednim podacima dok ga uređuješ.

## Dijelovi koje ne možeš promijeniti {#parts-you-cant-change}

- **Ikona podnožja**: ikona platforme, prikazana pokraj teksta podnožja.
- **Gumb za prikaz**: gumb ispod obavijesti koji otvara objavu.
