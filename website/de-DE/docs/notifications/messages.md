# Eigene Nachrichten

Jedes verfolgte Konto hat seine eigene Benachrichtigung. Diese Seite erklärt, wie du sie bearbeitest, und listet die verfügbaren Tags auf.

## Die Nachricht bearbeiten {#edit-the-message}

1. Klicke in der Kontenliste auf das Konto.
2. Bearbeite den Text im Abschnitt **Nachricht**.
3. Klicke auf **Änderungen speichern**.

Die Nachricht muss zwischen **5 und 1500 Zeichen** lang sein. Nachrichten, die nach dem Einsetzen der Tags länger als 2000 Zeichen sind (das Limit von Discord), werden gekürzt. Die Vorschau unter den Einstellungen aktualisiert sich beim Tippen.

## Standardnachrichten {#default-messages}

Wenn du die Nachricht nicht änderst, verwendet Disping den Standard der Plattform:

<table>
<thead><tr><th>Plattform</th><th>Standardnachricht</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code>, gefolgt von <code>{post.link}</code> in einer neuen Zeile</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code>, gefolgt von <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code>, gefolgt von <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code>, gefolgt von <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code>, gefolgt von <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code>, gefolgt von <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code>, gefolgt von <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code>, gefolgt von <code>{post.link}</code></td></tr>
</tbody>
</table>

## Formatierung {#formatting}

Die Nachricht wird als normale Discord-Nachricht gepostet, daher gilt das Markdown von Discord: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` und Links.

Beim Tippen im Nachrichtenfeld öffnen diese Zeichen Vorschläge neben dem Cursor:

- `@` am Wortanfang schlägt Rollen vor. Tippe einen Teil des Rollennamens, um die Liste einzugrenzen. Bei der Auswahl wird eine Rollenerwähnung eingefügt.
- `#` am Wortanfang schlägt Kanäle vor. Bei der Auswahl wird eine Kanalerwähnung eingefügt.
- `{` schlägt Tags vor, auch direkt nach anderem Text, zum Beispiel `**{`.

Mit **↑** und **↓** bewegst du dich durch die Vorschläge, mit **Enter** oder **Tab** fügst du einen ein, und mit **Esc** schließt du die Liste. Du kannst einen Vorschlag auch anklicken.

**Vorschau in Discord** unter den Einstellungen zeigt, wie die Nachricht aussehen wird, wobei jeder Tag durch Beispieldaten ersetzt ist.

## Tags

Tags sind Platzhalter in geschweiften Klammern. Beim Senden einer Benachrichtigung ersetzt Disping jeden Tag durch seinen Wert. Tags, die es für die Plattform nicht gibt, bleiben unverändert in der Nachricht stehen.

Tags funktionieren auch im Autorentext, im Titel und in der Beschreibung des Embeds. Siehe [Embeds](/docs/notifications/embeds).

### Tags für alle Plattformen {#tags-for-every-platform}

<table>
<thead><tr><th>Tag</th><th>Wird ersetzt durch</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>Eine Erwähnung der für das Konto ausgewählten Rolle oder nichts, wenn keine Rolle ausgewählt ist</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>Der Benutzername des Kontos</td></tr>
<tr><td><code>{author.username}</code></td><td>Der Benutzername des Kontos</td></tr>
<tr><td><code>{author.name}</code></td><td>Der Anzeigename des Kontos oder der Benutzername, falls es keinen hat</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>Der Anzeigename gefolgt vom Benutzernamen, zum Beispiel <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>Die URL des Avatars des Kontos</td></tr>
<tr><td><code>{post.title}</code></td><td>Der Titel des Beitrags, Videos oder Streams</td></tr>
<tr><td><code>{post.description}</code></td><td>Die Beschreibung des Beitrags, Videos oder Streams</td></tr>
<tr><td><code>{post.link}</code></td><td>Der Link zum Beitrag, Video oder Stream</td></tr>
<tr><td><code>{link}</code></td><td>Dasselbe wie <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Tag</th><th>Wird ersetzt durch</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Der Videotitel</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> bei einer Premiere oder einem Live-Video, sonst <code>post</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> bei einer Premiere oder einem Live-Video, sonst <code>just posted</code></td></tr>
</tbody>
</table>

### Twitch und Kick {#twitch-and-kick}

<table>
<thead><tr><th>Tag</th><th>Wird ersetzt durch</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Der Streamtitel</td></tr>
<tr><td><code>{game}</code></td><td>Die Streamkategorie oder <code>Just Chatting</code>, wenn keine festgelegt ist</td></tr>
<tr><td><code>{category}</code></td><td>Dasselbe wie <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code> gefolgt von der Kategorie oder <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>Dasselbe wie <code>{formattedCategory}</code>, mit der Kategorie in Fettschrift</td></tr>
<tr><td><code>{viewers}</code></td><td>Die Zuschauerzahl, zum Beispiel <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Die Zuschauerzahl in Kurzform, zum Beispiel <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Tag</th><th>Wird ersetzt durch</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Die erste Zeile der Videobeschreibung oder der LIVE-Titel</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> oder <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> oder <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Die LIVE-Zuschauerzahl, zum Beispiel <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Die Zuschauerzahl in Kurzform, zum Beispiel <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X hat keine Tags außer denen für alle Plattformen.

### Bluesky

Bluesky hat keine Tags außer denen für alle Plattformen.

### Rumble

<table>
<thead><tr><th>Tag</th><th>Wird ersetzt durch</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Der Titel des Videos oder Streams</td></tr>
</tbody>
</table>

### Mastodon

Mastodon hat keine Tags außer denen für alle Plattformen.
