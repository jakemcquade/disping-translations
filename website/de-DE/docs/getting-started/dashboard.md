# Das Dashboard

Im [Dashboard](/dashboard) richtest du Disping ein. Diese Seite beschreibt den Aufbau.

## Anmelden {#logging-in}

Klicke auf **Anmelden** und autorisiere Disping über Discord. Disping fordert die Scopes `identify` und `guilds` an. Damit kann es dein Discord-Profil und die Liste deiner Server lesen. Deine Nachrichten und deine E-Mail-Adresse liest es nicht.

## Serverliste {#server-list}

Das Dashboard zeigt die Server, auf denen Disping ist und auf denen du Eigentümer bist oder die Berechtigung **Server verwalten** oder **Administrator** hast.

Jede Serverkarte zeigt deine Rolle auf dem Server, wie viele Konten er verfolgt (oder **Noch nicht eingerichtet**), ein **Premium**-Abzeichen, wenn der Server [Premium](/docs/premium) hat, und eine rote Anzahl **fehlerhafter** Konten, wenn manche nicht posten können.

Wenn du ein Premium-Abo hast, zeigen Serverkarten **Premium aktivieren**, solange du noch Premium-Server übrig hast. Im ⋯-Menü findest du **Premium entfernen** bei einem Server, auf dem du es aktiviert hast. Wenn du Premium auf einen anderen Server verschiebst, wird der Platz frei. Siehe [Premium auf einem Server verwenden](/docs/premium#using-premium-on-a-server).

In deinem Profilmenü oben rechts findest du **Abrechnung verwalten**, wenn du per Karte abonniert hast.

- Klicke auf einen Server, um ihn zu öffnen. Er öffnet sich auf der ersten Plattform mit verfolgten Konten.
- Klicke auf **Liste aktualisieren**, um die Liste zu aktualisieren, zum Beispiel nachdem du Disping eingeladen oder deine Berechtigungen geändert hast.
- Klicke auf **Disping einladen**, um Disping zu einem weiteren Server hinzuzufügen. Siehe [Disping einladen](/docs/getting-started/invite).

Auf schmalen Bildschirmen werden **Liste aktualisieren** und **Disping einladen** als Symbolbuttons angezeigt.

## Serverseite {#server-page}

Die Serverseite besteht aus diesen Teilen:

- **Kopfzeile**: ein Zurück-Pfeil zur Serverliste, der Serverwechsler, **Bot anpassen** und **Konto verfolgen**. Der Serverwechsler zeigt deine anderen Server sowie **Disping einladen** und **Alle Server**.
- **Fehlerhafte Konten**: Wenn ein Konto nicht posten kann, zeigt ein roter Balken, wie viele es sind und warum, mit einem Button, der das erste öffnet. Siehe [Kontostatus](/docs/notifications#account-status).
- **Plattform-Tabs**: ein Tab pro Plattform mit der Anzahl der verfolgten Konten. Ein roter Punkt markiert Plattformen mit fehlerhaften Konten. X hat ein **Beta**-Abzeichen; auf Servern ohne Premium erscheint beim Verfolgen eines X-Kontos der Hinweis, dass X während der Beta nur mit Premium verfügbar ist. Auf dem Handy wischst du über die Tabs oder tippst auf die Pfeile am Rand, um weitere Plattformen zu sehen.
- **Kontenliste**: Jede Zeile zeigt das Konto, den Kanal, in dem es postet, die Rolle, die es erwähnt, und seinen Status. Die Konten sind nach Namen sortiert. Mit dem Suchfeld filterst du die Liste; drücke **Esc** oder klicke auf **×**, um es zu leeren.

## Kontoeinstellungen {#account-settings}

Klicke auf ein Konto, um seine Einstellungen zu öffnen. Auf breiten Bildschirmen öffnen sie sich in einer Seitenleiste neben der Liste, auf dem Handy im Vollbild mit den Tabs **Einstellungen** und **Vorschau**.

Die Einstellungen sind in Abschnitte gegliedert:

- **Wo gepostet wird**: der Kanal und die Rolle, die erwähnt wird. Siehe [Ein Konto verfolgen](/docs/notifications#change-the-channel-or-role).
- **Nachricht**: der Nachrichtentext. Siehe [Eigene Nachrichten](/docs/notifications/messages).
- **Worüber benachrichtigt wird**: Inhaltstypen (nur YouTube) und Stichwortfilter. Siehe [Stichwortfilter](/docs/notifications#keyword-filters).
- **Embed**: das Embed unter der Nachricht. Siehe [Embeds](/docs/notifications/embeds).
- **Erweitert**: Webhook, Crossposting, Threads und Live-Events. Siehe [Erweiterte Optionen](/docs/notifications/advanced).

**Wo gepostet wird** und **Nachricht** sind immer geöffnet. Klicke auf die Namen der anderen Abschnitte, um sie auf- oder zuzuklappen. Ein blauer Punkt neben einem Abschnittsnamen bedeutet, dass er ungespeicherte Änderungen enthält; ein roter Punkt bedeutet, dass er einen Fehler enthält, und dieser Abschnitt öffnet sich automatisch. Fahre mit der Maus über das ⓘ-Symbol neben einer Einstellung oder fokussiere es, um zu sehen, was sie bewirkt.

Die Kanal- und Rollenlisten sind durchsuchbar: Öffne die Liste und tippe, oder fokussiere sie und tippe los.

Unter den Einstellungen (auf dem Handy im Tab **Vorschau**) zeigt **Vorschau in Discord**, wie die Benachrichtigung aussehen wird, mit Beispieldaten für Tags wie `{post.title}`. Klicke auf **Test senden**, um eine echte zu posten.

Wenn du bei geöffneter Seitenleiste auf ein anderes Konto klickst, bleiben Scrollposition und aufgeklappte Abschnitte erhalten, sodass du dieselbe Einstellung bei mehreren Konten vergleichen kannst. Beim Schließen wird das zurückgesetzt.

## Mehrere Konten auswählen {#selecting-several-accounts}

Auf breiten Bildschirmen verwendest du die Kontrollkästchen in der Kontenliste. Auf dem Handy tippst du zuerst auf **Auswählen**. Sind Konten ausgewählt, erscheint eine Leiste mit:

- **Neu laden**: aktualisiert Name und Avatar jedes Kontos von der Plattform.
- **Löschen**: beendet nach einer Bestätigung das Verfolgen jedes Kontos.
- **Auswahl aufheben**: hebt die Auswahl auf.

## Ungespeicherte Änderungen {#unsaved-changes}

Wenn du die Einstellungen eines Kontos oder die [eigene Identität](/docs/custom-identity) änderst und die Seite verlassen willst, fragt das Dashboard, ob die Änderungen verworfen werden sollen. Klicke auf **Weiter bearbeiten**, um zu bleiben, oder auf **Verwerfen**, um ohne Speichern zu gehen.
