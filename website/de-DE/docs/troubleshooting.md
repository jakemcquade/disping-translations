# Fehlerbehebung

Diese Seite listet häufige Probleme, ihre Ursachen und Lösungen auf. Wenn Disping bei allen ausgefallen zu sein scheint, sieh auf der [Statusseite](/status) nach.

## Benachrichtigungen kommen nicht an {#notifications-dont-arrive}

Prüfe Folgendes der Reihe nach:

1. **Das Konto ist aktiv.** Pausierte Konten posten keine Benachrichtigungen. Siehe [Kontostatus](/docs/notifications#account-status).
2. **Disping kann im Kanal posten.** Wenn das Konto **Postet nicht** anzeigt, fahre mit der Maus darüber, um den Grund zu sehen. In den Einstellungen des Kontos darf beim Kanal nicht „Fehlende Berechtigungen: Kanal ansehen“ oder „Fehlende Berechtigungen: Nachrichten senden“ stehen. Korrigiere die Berechtigungsüberschreibungen des Kanals für Disping. Siehe [Kanalberechtigungen](/docs/getting-started/invite#channel-permissions).
3. **Der Kanal existiert noch.** Wurde der Kanal gelöscht, wähle einen neuen aus und speichere.
4. **Der Beitrag ist aktuell.** YouTube-Videos, Rumble-Videos und Mastodon-Beiträge, die älter als 6 Stunden sind, lösen keine Benachrichtigung aus.
5. **Die Plattform wird reihum geprüft.** TikTok, Kick, Rumble und Mastodon werden Konto für Konto geprüft, daher können sich ihre Benachrichtigungen verzögern. Auf Servern mit [Premium](/docs/premium) werden sie etwa einmal pro Minute geprüft. Siehe die [Plattformseiten](/docs/platforms/youtube).
6. **Kein Stichwortfilter überspringt den Beitrag.** Prüfe die [Stichwortfilter](/docs/notifications#keyword-filters) des Kontos.
7. **Ein Test funktioniert.** Klicke auf **Test senden**. Wenn der Test ankommt, echte Benachrichtigungen aber nicht, liegt das Problem wahrscheinlich bei der Plattform. Frag auf dem [Support-Server](/support) nach.

## Die Rolle wird nicht erwähnt {#the-role-isnt-mentioned}

- Die Nachricht muss `{role}` enthalten. Bei den Standardnachrichten ist das der Fall.
- Die Rolle muss erwähnbar sein: Aktiviere bei der Rolle „Jedem erlauben, diese Rolle zu @erwähnen“ oder gib Disping die Berechtigung **Erwähne @everyone, @here und alle Rollen**. Das Dashboard markiert Rollen, die Disping nicht erwähnen kann, mit „Fehlende Berechtigungen“.
- Testnachrichten pingen nie jemanden an. Prüfe es mit einer echten Benachrichtigung.

## Thread, Event oder Crossposting wird nicht erstellt {#the-thread-event-or-crosspost-isnt-created}

- Threads brauchen die Berechtigung **Öffentliche Threads erstellen** und einen Text- oder Ankündigungskanal.
- Live-Events brauchen die Berechtigung **Events verwalten**. Sie werden für YouTube-Premieren und -Live-Videos sowie für Livestreams auf Twitch, Kick und Rumble unterstützt.
- Crossposting braucht einen Ankündigungskanal. Für Benachrichtigungen über einen eigenen Webhook ist außerdem **Nachrichten verwalten** nötig.

Siehe [Erweiterte Optionen](/docs/notifications/advanced).

## Der eigene Name wird nicht angewendet {#the-custom-name-isnt-applied}

Disping braucht die Berechtigung **Nickname ändern**. Fehlt sie, zeigt die Seite „Bot anpassen“ eine Warnung mit dem Button **Berechtigung beheben**. Avatar und Bio werden auch ohne diese Berechtigung angewendet. Siehe [Eigene Identität](/docs/custom-identity).

## Benachrichtigungen verwenden den falschen Namen oder Avatar {#notifications-use-the-wrong-name-or-avatar}

- Hat das Konto einen [eigenen Webhook](/docs/notifications/webhooks), verwenden Benachrichtigungen dessen Namen und Avatar, nicht die von Disping oder der eigenen Identität.
- Wurde der Webhook gelöscht, werden Benachrichtigungen stattdessen als Disping gepostet. Füge eine neue Webhook-URL ein oder leere das Feld.

## Ein Server erscheint nicht im Dashboard {#a-server-doesnt-appear-in-the-dashboard}

- Du musst auf diesem Server Eigentümer sein oder **Server verwalten** oder **Administrator** haben.
- Disping muss auf dem Server sein. Siehe [Disping einladen](/docs/getting-started/invite).
- Klicke in der Serverliste auf **Liste aktualisieren**, um sie zu aktualisieren.

## Test senden funktioniert nicht {#send-test-doesnt-work}

- Zum Senden eines Tests musst du in den letzten 12 Stunden [auf top.gg für Disping abgestimmt](/vote) haben, außer der Server hat [Premium](/docs/premium).
- Du kannst alle 15 Sekunden einen Test senden.
- Für das Konto muss ein Kanal gespeichert sein.

## Ein Konto lässt sich nicht hinzufügen {#adding-an-account-fails}

- Prüfe das Format auf der [Plattformseite](/docs/platforms/youtube).
- Möglicherweise ist das Kontolimit der Plattform erreicht: 12 pro Plattform, 64 mit [Premium](/docs/premium) oder 200 mit Pro.
- X ist während der Beta nur mit Premium verfügbar, mit bis zu 12 Konten bei Premium, 25 bei Pro und 3 während der kostenlosen Testphase. Siehe [X (Twitter)](/docs/platforms/x#availability).
