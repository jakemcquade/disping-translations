# Disping einladen

Diese Seite erklärt, wie du Disping zu einem Discord-Server hinzufügst und welche Berechtigungen der Bot verwendet.

## So lädst du Disping ein {#invite-steps}

Du brauchst auf dem Server die Berechtigung **Server verwalten**.

1. Öffne das [Dashboard](/dashboard) und melde dich mit Discord an.
2. Klicke auf **Disping einladen**.
3. Wähle im Discord-Fenster den Server aus und klicke auf **Weiter**.
4. Prüfe die Berechtigungen und klicke auf **Autorisieren**.
5. Klicke zurück im Dashboard auf **Liste aktualisieren**, falls der Server noch nicht erscheint.

Auf der Seite eines Servers kannst du auch den Serverwechsler öffnen und **Disping einladen** wählen. Der Ablauf ist derselbe.

## Angeforderte Berechtigungen {#permissions-requested}

Der Einladungslink fordert diese Berechtigungen für die Rolle von Disping an.

<table>
<thead><tr><th>Berechtigung</th><th>Verwendet für</th></tr></thead>
<tbody>
<tr><td>Kanäle ansehen</td><td>Den Kanal sehen, in dem eine Benachrichtigung gepostet wird. Erforderlich.</td></tr>
<tr><td>Nachrichten senden</td><td>Benachrichtigungen posten. Erforderlich.</td></tr>
<tr><td>Nachrichten in Threads senden</td><td>Benachrichtigungen in Threads und Forenbeiträgen posten.</td></tr>
<tr><td>Links einbetten</td><td>Das Embed anzeigen, das an jede Benachrichtigung angehängt ist.</td></tr>
<tr><td>Externe Emojis verwenden</td><td>Die Emojis von Disping in Nachrichten und Buttons anzeigen.</td></tr>
<tr><td>Erwähne @everyone, @here und alle Rollen</td><td><code>@everyone</code>, <code>@here</code> oder eine Rolle erwähnen, bei der „Jedem erlauben, diese Rolle zu @erwähnen“ nicht aktiviert ist.</td></tr>
<tr><td>Öffentliche Threads erstellen</td><td><a href="/docs/notifications/advanced#create-thread">Thread erstellen</a>.</td></tr>
<tr><td>Events verwalten</td><td><a href="/docs/notifications/advanced#create-live-event">Live-Event erstellen</a>.</td></tr>
<tr><td>Nickname ändern</td><td>Einen <a href="/docs/custom-identity">eigenen Namen</a> anwenden.</td></tr>
<tr><td>Dateien anhängen</td><td>Im Einladungslink enthalten.</td></tr>
</tbody>
</table>

Um Benachrichtigungen, die über einen [eigenen Webhook](/docs/notifications/webhooks) gesendet werden, per Crossposting zu veröffentlichen, gib der Rolle von Disping in diesem Ankündigungskanal außerdem **Nachrichten verwalten**.

Wenn Disping zu deinem Server hinzugefügt wurde, bevor diese Berechtigungen Teil des Einladungslinks waren, fehlen der Rolle möglicherweise einige davon. Gib sie der Rolle von Disping unter **Servereinstellungen** → **Rollen** oder lade Disping über das Dashboard erneut ein, um sie zu aktualisieren.

## Kanalberechtigungen {#channel-permissions}

Kanalüberschreibungen gelten nach den Rollenberechtigungen. Wenn ein Kanal Disping **Kanal ansehen** oder **Nachrichten senden** verweigert, kann der Bot dort nicht posten, auch wenn seine Rolle es erlaubt. Das Dashboard markiert solche Kanäle mit „Fehlende Berechtigungen: Kanal ansehen“ oder „Fehlende Berechtigungen: Nachrichten senden“.

Wenn sich Berechtigungen nach der Einrichtung ändern, siehe [Fehlerbehebung](/docs/troubleshooting).
