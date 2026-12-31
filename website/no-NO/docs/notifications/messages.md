# Egne meldinger

Hver konto du følger, har sin egen varselmelding. Denne siden forklarer hvordan du redigerer den, og viser taggene du kan bruke.

## Rediger meldingen {#edit-the-message}

1. Klikk på kontoen i kontolisten.
2. Rediger teksten i seksjonen **Melding**.
3. Klikk på **Lagre endringer**.

Meldingen må være mellom **5 og 1500 tegn**. Når taggene er fylt inn, forkortes meldinger som er lengre enn 2000 tegn, som er grensen til Discord. Forhåndsvisningen under innstillingene oppdateres mens du skriver.

## Standardmeldinger {#default-messages}

Hvis du ikke endrer meldingen, bruker Disping standarden for plattformen:

<table>
<thead><tr><th>Plattform</th><th>Standardmelding</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code> etterfulgt av <code>{post.link}</code> på en ny linje</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code> etterfulgt av <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code> etterfulgt av <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code> etterfulgt av <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code> etterfulgt av <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code> etterfulgt av <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code> etterfulgt av <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code> etterfulgt av <code>{post.link}</code></td></tr>
</tbody>
</table>

## Formatering {#formatting}

Meldingen postes som en vanlig Discord-melding, så Markdown i Discord gjelder: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` og lenker.

Når du skriver i meldingsfeltet, åpner disse tegnene forslag ved siden av markøren:

- `@` i begynnelsen av et ord foreslår roller. Skriv en del av et rollenavn for å begrense listen. Når du velger en, settes det inn en rolleomtale.
- `#` i begynnelsen av et ord foreslår kanaler. Når du velger en, settes det inn en kanalomtale.
- `{` foreslår tagger, også rett etter annen tekst, for eksempel `**{`.

Bruk **↑** og **↓** for å bla gjennom forslagene, **Enter** eller **Tab** for å sette inn et forslag, og **Esc** for å lukke listen. Du kan også klikke på et forslag.

**Forhåndsvisning i Discord**, under innstillingene, viser hvordan meldingen vil se ut, med eksempeldata i stedet for hver tagg.

## Tagger {#tags}

Tagger er plassholdere i krøllparenteser. Når et varsel sendes, erstatter Disping hver tagg med verdien. Tagger som ikke finnes for plattformen, blir stående uendret i meldingen.

Tagger fungerer også i forfatterteksten, tittelen og beskrivelsen i embeden. Se [Embeds](/docs/notifications/embeds).

### Tagger for alle plattformer {#tags-for-every-platform}

<table>
<thead><tr><th>Tagg</th><th>Erstattes med</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>En omtale av rollen som er valgt for kontoen, eller ingenting hvis ingen rolle er valgt</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>Brukernavnet til kontoen</td></tr>
<tr><td><code>{author.username}</code></td><td>Brukernavnet til kontoen</td></tr>
<tr><td><code>{author.name}</code></td><td>Visningsnavnet til kontoen, eller brukernavnet hvis den ikke har noe</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>Visningsnavnet etterfulgt av brukernavnet, for eksempel <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>URL-en til avataren til kontoen</td></tr>
<tr><td><code>{post.title}</code></td><td>Tittelen på innlegget, videoen eller sendingen</td></tr>
<tr><td><code>{post.description}</code></td><td>Beskrivelsen av innlegget, videoen eller sendingen</td></tr>
<tr><td><code>{post.link}</code></td><td>Lenken til innlegget, videoen eller sendingen</td></tr>
<tr><td><code>{link}</code></td><td>Samme som <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Tagg</th><th>Erstattes med</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Tittelen på videoen</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> for en premiere eller direktevideo, ellers <code>post</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> for en premiere eller direktevideo, ellers <code>just posted</code></td></tr>
</tbody>
</table>

### Twitch og Kick {#twitch-and-kick}

<table>
<thead><tr><th>Tagg</th><th>Erstattes med</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Tittelen på sendingen</td></tr>
<tr><td><code>{game}</code></td><td>Kategorien til sendingen, eller <code>Just Chatting</code> hvis ingen er angitt</td></tr>
<tr><td><code>{category}</code></td><td>Samme som <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code> etterfulgt av kategorien, eller <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>Samme som <code>{formattedCategory}</code>, med kategorien i fet skrift</td></tr>
<tr><td><code>{viewers}</code></td><td>Antall seere, for eksempel <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Antall seere i kortform, for eksempel <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Tagg</th><th>Erstattes med</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Den første linjen i videoteksten, eller tittelen på LIVE-sendingen</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> eller <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> eller <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Antall seere på LIVE-sendingen, for eksempel <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Antall seere i kortform, for eksempel <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X har ingen tagger utover dem som gjelder for alle plattformer.

### Bluesky

Bluesky har ingen tagger utover dem som gjelder for alle plattformer.

### Rumble

<table>
<thead><tr><th>Tagg</th><th>Erstattes med</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Tittelen på videoen eller sendingen</td></tr>
</tbody>
</table>

### Mastodon

Mastodon har ingen tagger utover dem som gjelder for alle plattformer.
