# Erweiterte Optionen

Diese Seite beschreibt die Optionen im Abschnitt **Erweitert** der Kontoeinstellungen. Klicke auf **Erweitert**, um ihn aufzuklappen.

Zum Feld **Webhook** siehe [Eigene Webhooks](/docs/notifications/webhooks).

## Crossposting {#crosspost}

Wenn **Crossposting** eingeschaltet ist, veröffentlicht Disping jede neue Benachrichtigung, sodass auch Server, die dem Kanal folgen, sie erhalten.

- Erfordert [Disping Premium](/docs/premium). Endet Premium, werden Benachrichtigungen nicht mehr per Crossposting veröffentlicht.
- Nur verfügbar, wenn der ausgewählte Kanal ein Ankündigungskanal ist. Bei anderen Kanälen ist der Schalter deaktiviert.
- Benachrichtigungen über einen [eigenen Webhook](/docs/notifications/webhooks) brauchen zum Veröffentlichen die Berechtigung **Nachrichten verwalten**.

## Thread erstellen {#create-thread}

Wenn **Thread erstellen** eingeschaltet ist, startet Disping zu jeder neuen Benachrichtigung einen Thread namens „Discussion“. Der Thread wird nach 60 Minuten ohne Aktivität archiviert.

- Für alle Plattformen verfügbar.
- Funktioniert in Textkanälen und Ankündigungskanälen.
- Erfordert die Berechtigung **Öffentliche Threads erstellen**. Fehlt sie Disping, wird die Benachrichtigung trotzdem gepostet, nur ohne Thread.

## Live-Event erstellen {#create-live-event}

Wenn **Live-Event erstellen** eingeschaltet ist, erstellt Disping ein geplantes Discord-Event, sobald das Konto live geht. Das Event heißt `[LIVE]` gefolgt vom Benutzernamen, verlinkt auf den Stream und verwendet das Stream-Thumbnail als Bild. Als Ende sind zwei Stunden nach dem Start eingetragen.

- Verfügbar für YouTube, Twitch, Kick, TikTok und Rumble. Bei YouTube werden Events nur für Premieren und Live-Videos erstellt, bei Rumble nur für Livestreams.
- Erfordert die Berechtigung **Events verwalten**. Fehlt sie Disping, wird die Benachrichtigung trotzdem gepostet, nur ohne Event.

Die Option erscheint nur bei Plattformen, die sie unterstützen.
