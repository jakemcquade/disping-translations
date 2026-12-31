# Embeds

Jede Benachrichtigung kann unter der Nachricht ein Embed enthalten. Diese Seite beschreibt die Embed-Einstellungen.

## Das Embed ein- oder ausblenden {#show-or-hide-the-embed}

Klappe in den Einstellungen des Kontos **Embed** auf und schalte **Embed anzeigen** ein oder aus. Wenn es aus ist, postet Disping nur die Nachricht, und die anderen Embed-Einstellungen sind deaktiviert.

## Embed-Einstellungen {#embed-settings}

<table>
<thead><tr><th>Einstellung</th><th>Beschreibung</th><th>Limit</th></tr></thead>
<tbody>
<tr><td>Bild-URL des Autors</td><td>Ein kleines Bild neben dem Autorentext. Verwende <code>{author.avatar}</code> für den Avatar des Kontos.</td><td>256 Zeichen</td></tr>
<tr><td>Name des Autors</td><td>Text oben im Embed. Tags werden unterstützt.</td><td>256 Zeichen</td></tr>
<tr><td>Embed-Titel</td><td>Der Titel des Embeds. Er verlinkt auf den Beitrag. Tags werden unterstützt.</td><td>256 Zeichen</td></tr>
<tr><td>Embed-Beschreibung</td><td>Text unter dem Titel. Tags werden unterstützt.</td><td>4096 Zeichen</td></tr>
<tr><td>Thumbnail-URL</td><td>Ein kleines Bild oben rechts im Embed. Verwende <code>{author.avatar}</code> für den Avatar des Kontos. Muss mit <code>https://</code> beginnen.</td><td>512 Zeichen</td></tr>
<tr><td>Fußzeilentext</td><td>Text unten im Embed. Tags werden unterstützt. Bleibt das Feld leer, wird der Name der Plattform angezeigt.</td><td>1024 Zeichen</td></tr>
<tr><td>Beitragsbild anzeigen</td><td>Zeigt das Thumbnail oder Bild des Beitrags als großes Bild im Embed. Schalte es aus, um eine kleinere Benachrichtigung zu bekommen.</td><td></td></tr>
<tr><td>Embed-Farbe</td><td>Die Farbe des Balkens links am Embed.</td><td>Siehe unten</td></tr>
</tbody>
</table>

Leere Felder werden nicht angezeigt. Zu Tags siehe [Eigene Nachrichten](/docs/notifications/messages#tags).

## Farben {#colors}

Klicke auf eines der Farbfelder: Rot, Orange, Gelb, Grün, Blau, Lila, Karmesinrot, Braun, Schwarz, Dunkelgrau oder Weiß. Für jede andere Farbe klicke auf **Eigene** und wähle eine Farbe aus. Die ausgewählte Farbe ist von einem Ring umgeben.

Ist keine Farbe ausgewählt, verwendet Disping die Farbe der Plattform: Rot für YouTube, Lila für Twitch und Mastodon, Karmesinrot für TikTok, Grün für Kick und Rumble, Blau für Bluesky und fast Schwarz (<code>#0F1419</code>) für X.

**Vorschau in Discord** unter den Einstellungen zeigt das Embed beim Bearbeiten mit Beispieldaten.

## Was du nicht ändern kannst {#parts-you-cant-change}

- **Fußzeilensymbol**: das Symbol der Plattform neben dem Fußzeilentext.
- **Ansehen-Button**: ein Button unter der Benachrichtigung, der den Beitrag öffnet.
