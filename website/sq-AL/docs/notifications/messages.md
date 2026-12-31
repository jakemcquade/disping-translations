# Mesazhe të personalizuara

Çdo llogari e ndjekur ka mesazhin e vet të njoftimit. Kjo faqe shpjegon si ta ndryshosh dhe liston etiketat që mund të përdorësh.

## Ndryshimi i mesazhit {#edit-the-message}

1. Kliko llogarinë në listën e llogarive.
2. Ndrysho tekstin te seksioni **Mesazhi**.
3. Kliko **Ruaj ndryshimet**.

Mesazhi duhet të ketë nga **5 deri në 1500 karaktere**. Pasi plotësohen etiketat, mesazhet më të gjata se 2000 karaktere, kufiri i Discord, shkurtohen. Parapamja poshtë cilësimeve përditësohet ndërsa shkruan.

## Mesazhet e parazgjedhura {#default-messages}

Nëse nuk e ndryshon mesazhin, Disping përdor atë të parazgjedhur të platformës:

<table>
<thead><tr><th>Platforma</th><th>Mesazhi i parazgjedhur</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code> e ndjekur nga <code>{post.link}</code> në një rresht të ri</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code> e ndjekur nga <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code> e ndjekur nga <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code> e ndjekur nga <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code> e ndjekur nga <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code> e ndjekur nga <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code> e ndjekur nga <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code> e ndjekur nga <code>{post.link}</code></td></tr>
</tbody>
</table>

## Formatimi {#formatting}

Mesazhi postohet si mesazh normal Discord, ndaj vlen Markdown-i i Discord: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` dhe linqet.

Ndërsa shkruan në fushën e mesazhit, këto karaktere hapin sugjerime pranë kursorit:

- `@` në fillim të një fjale sugjeron role. Shkruaj një pjesë të emrit të rolit për të ngushtuar listën. Zgjedhja e një roli vendos një përmendje të tij.
- `#` në fillim të një fjale sugjeron kanale. Zgjedhja e një kanali vendos një përmendje të tij.
- `{` sugjeron etiketa, edhe menjëherë pas një teksti tjetër, për shembull `**{`.

Përdor **↑** dhe **↓** për të lëvizur nëpër sugjerime, **Enter** ose **Tab** për të vendosur njërën, dhe **Esc** për të mbyllur listën. Mund ta klikosh edhe vetë sugjerimin.

**Pamja paraprake në Discord**, poshtë cilësimeve, tregon si do të duket mesazhi, me çdo etiketë të zëvendësuar nga të dhëna shembull.

## Etiketat {#tags}

Etiketat janë vendmbajtëse në kllapa gjarpërore. Kur dërgohet një njoftim, Disping zëvendëson çdo etiketë me vlerën e saj. Etiketat që nuk ekzistojnë për platformën mbeten të pandryshuara në mesazh.

Etiketat punojnë edhe te teksti i autorit, titulli dhe përshkrimi i embed-it. Shiko [Embed-et](/docs/notifications/embeds).

### Etiketat për të gjitha platformat {#tags-for-every-platform}

<table>
<thead><tr><th>Etiketa</th><th>Zëvendësohet me</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>Një përmendje të rolit të zgjedhur për llogarinë, ose asgjë nëse nuk është zgjedhur rol</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>Emrin e përdoruesit të llogarisë</td></tr>
<tr><td><code>{author.username}</code></td><td>Emrin e përdoruesit të llogarisë</td></tr>
<tr><td><code>{author.name}</code></td><td>Emrin e shfaqur të llogarisë, ose emrin e përdoruesit nëse nuk ka</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>Emrin e shfaqur të ndjekur nga emri i përdoruesit, për shembull <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>URL-në e avatarit të llogarisë</td></tr>
<tr><td><code>{post.title}</code></td><td>Titullin e postimit, videos ose transmetimit</td></tr>
<tr><td><code>{post.description}</code></td><td>Përshkrimin e postimit, videos ose transmetimit</td></tr>
<tr><td><code>{post.link}</code></td><td>Linkun e postimit, videos ose transmetimit</td></tr>
<tr><td><code>{link}</code></td><td>Njësoj si <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Etiketa</th><th>Zëvendësohet me</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Titullin e videos</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> për një premierë ose video live, përndryshe <code>post</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> për një premierë ose video live, përndryshe <code>just posted</code></td></tr>
</tbody>
</table>

### Twitch dhe Kick {#twitch-and-kick}

<table>
<thead><tr><th>Etiketa</th><th>Zëvendësohet me</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Titullin e transmetimit</td></tr>
<tr><td><code>{game}</code></td><td>Kategorinë e transmetimit, ose <code>Just Chatting</code> nëse nuk është caktuar</td></tr>
<tr><td><code>{category}</code></td><td>Njësoj si <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code> e ndjekur nga kategoria, ose <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>Njësoj si <code>{formattedCategory}</code>, me kategorinë me të trasha</td></tr>
<tr><td><code>{viewers}</code></td><td>Numrin e shikuesve, për shembull <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Numrin e shikuesve në formë të shkurtër, për shembull <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Etiketa</th><th>Zëvendësohet me</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Rreshtin e parë të përshkrimit të videos, ose titullin e LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> ose <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> ose <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Numrin e shikuesve të LIVE, për shembull <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Numrin e shikuesve në formë të shkurtër, për shembull <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X nuk ka etiketa të tjera përveç atyre për të gjitha platformat.

### Bluesky

Bluesky nuk ka etiketa të tjera përveç atyre për të gjitha platformat.

### Rumble

<table>
<thead><tr><th>Etiketa</th><th>Zëvendësohet me</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Titullin e videos ose transmetimit</td></tr>
</tbody>
</table>

### Mastodon

Mastodon nuk ka etiketa të tjera përveç atyre për të gjitha platformat.
