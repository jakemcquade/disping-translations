# Prilagođene poruke

Svaki praćeni račun ima vlastitu poruku obavijesti. Ova stranica objašnjava kako je urediti i navodi oznake koje možeš koristiti.

## Uređivanje poruke {#edit-the-message}

1. Klikni račun na popisu računa.
2. Uredi tekst u odjeljku **Poruka**.
3. Klikni **Spremi promjene**.

Poruka mora imati od **5 do 1500 znakova**. Nakon popunjavanja oznaka, poruke dulje od 2000 znakova, što je Discordovo ograničenje, skraćuju se. Pregled ispod postavki ažurira se dok tipkaš.

## Zadane poruke {#default-messages}

Ako ne promijeniš poruku, Disping koristi zadanu za platformu:

<table>
<thead><tr><th>Platforma</th><th>Zadana poruka</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code>, a zatim <code>{post.link}</code> u novom retku</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code>, a zatim <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code>, a zatim <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code>, a zatim <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code>, a zatim <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code>, a zatim <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code>, a zatim <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code>, a zatim <code>{post.link}</code></td></tr>
</tbody>
</table>

## Oblikovanje {#formatting}

Poruka se objavljuje kao obična Discord poruka, pa vrijedi Discordov Markdown: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` i poveznice.

Dok tipkaš u polju poruke, ovi znakovi otvaraju prijedloge pokraj pokazivača:

- `@` na početku riječi predlaže uloge. Upiši dio naziva uloge da suziš popis. Odabirom se umeće spominjanje uloge.
- `#` na početku riječi predlaže kanale. Odabirom se umeće spominjanje kanala.
- `{` predlaže oznake, čak i odmah nakon drugog teksta, na primjer `**{`.

Koristi **↑** i **↓** za kretanje kroz prijedloge, **Enter** ili **Tab** za umetanje i **Esc** za zatvaranje popisa. Prijedlog možeš i kliknuti.

**Pregled u Discordu**, ispod postavki, prikazuje kako će poruka izgledati, s oznakama zamijenjenima oglednim podacima.

## Oznake {#tags}

Oznake su rezervirana mjesta u vitičastim zagradama. Kada se obavijest šalje, Disping svaku oznaku zamjenjuje njezinom vrijednošću. Oznake koje ne postoje za platformu ostaju u poruci nepromijenjene.

Oznake rade i u tekstu autora, naslovu i opisu embeda. Pogledaj [Embedovi](/docs/notifications/embeds).

### Oznake za sve platforme {#tags-for-every-platform}

<table>
<thead><tr><th>Oznaka</th><th>Zamjenjuje se s</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>Spominjanje uloge odabrane za račun ili ništa ako uloga nije odabrana</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>Korisničko ime računa</td></tr>
<tr><td><code>{author.username}</code></td><td>Korisničko ime računa</td></tr>
<tr><td><code>{author.name}</code></td><td>Prikazano ime računa ili korisničko ime ako ga nema</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>Prikazano ime, a zatim korisničko ime, na primjer <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>URL avatara računa</td></tr>
<tr><td><code>{post.title}</code></td><td>Naslov objave, videozapisa ili prijenosa</td></tr>
<tr><td><code>{post.description}</code></td><td>Opis objave, videozapisa ili prijenosa</td></tr>
<tr><td><code>{post.link}</code></td><td>Poveznica na objavu, videozapis ili prijenos</td></tr>
<tr><td><code>{link}</code></td><td>Isto kao <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Oznaka</th><th>Zamjenjuje se s</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Naslov videozapisa</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> za premijeru ili videozapis uživo, inače <code>post</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> za premijeru ili videozapis uživo, inače <code>just posted</code></td></tr>
</tbody>
</table>

### Twitch i Kick {#twitch-and-kick}

<table>
<thead><tr><th>Oznaka</th><th>Zamjenjuje se s</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Naslov prijenosa</td></tr>
<tr><td><code>{game}</code></td><td>Kategorija prijenosa ili <code>Just Chatting</code> ako nije postavljena</td></tr>
<tr><td><code>{category}</code></td><td>Isto kao <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code>, a zatim kategorija, ili <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>Isto kao <code>{formattedCategory}</code>, s podebljanom kategorijom</td></tr>
<tr><td><code>{viewers}</code></td><td>Broj gledatelja, na primjer <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Broj gledatelja u kratkom obliku, na primjer <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Oznaka</th><th>Zamjenjuje se s</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Prvi redak opisa videozapisa ili naslov LIVE prijenosa</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> ili <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> ili <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Broj gledatelja LIVE prijenosa, na primjer <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Broj gledatelja u kratkom obliku, na primjer <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X nema drugih oznaka osim onih za sve platforme.

### Bluesky

Bluesky nema drugih oznaka osim onih za sve platforme.

### Rumble

<table>
<thead><tr><th>Oznaka</th><th>Zamjenjuje se s</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Naslov videozapisa ili prijenosa</td></tr>
</tbody>
</table>

### Mastodon

Mastodon nema drugih oznaka osim onih za sve platforme.
