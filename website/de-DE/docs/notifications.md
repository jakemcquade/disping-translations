# Ein Konto verfolgen

Diese Seite erklärt, wie du ein Konto verfolgst, das Ziel seiner Benachrichtigungen änderst, sie testest und das Verfolgen beendest.

## Ein Konto verfolgen {#track-an-account}

1. Öffne deinen Server im [Dashboard](/dashboard).
2. Wähle den Plattform-Tab, zum Beispiel **YouTube**.
3. Klicke auf **Konto verfolgen** (auf dem Handy: **Verfolgen**).
4. Gib unter **Benutzername** das Konto ein. Auf jeder [Plattformseite](/docs/platforms/youtube) stehen die akzeptierten Formate.
5. Wähle unter **Kanal** den Kanal, in dem Benachrichtigungen gepostet werden. Du kannst tippen, um die Liste zu durchsuchen.
6. Klicke auf **Senden**.

Disping sucht das Konto auf der Plattform. Wird es nicht gefunden, zeigt der Dialog einen Fehler und nichts wird gespeichert.

Kanäle, in denen Disping **Kanal ansehen** oder **Nachrichten senden** fehlt, sind in der Kanalliste markiert. Siehe [Disping einladen](/docs/getting-started/invite#channel-permissions).

## Limits

Ein Server kann kostenlos bis zu **12 Konten pro Plattform** verfolgen, **64** mit [Disping Premium](/docs/premium) oder **200** mit Pro. Konten, die vor der Änderung des Limits hinzugefügt wurden, funktionieren weiter; du kannst auf dieser Plattform nur keine weiteren hinzufügen, bis es weniger als 12 sind.

Für X gelten während der Beta eigene Limits: Es ist nur mit Premium verfügbar, mit bis zu **12** Konten bei Premium, **25** bei Pro und **3** während der kostenlosen Testphase. Siehe [X (Twitter)](/docs/platforms/x#availability).

## Kanal oder Rolle ändern {#change-the-channel-or-role}

1. Klicke in der Kontenliste auf das Konto.
2. Wähle unter **Wo gepostet wird** einen neuen **Kanal** und optional eine **Rolle**, die erwähnt wird. Beide Listen kannst du durch Tippen durchsuchen.
3. Klicke auf **Änderungen speichern** (auf dem Handy: **Speichern**).

Die Rolle wird dort eingefügt, wo die Nachricht `{role}` enthält. Die Standardnachricht beginnt auf jeder Plattform mit `{role}`. Ist die ausgewählte Rolle die `@everyone`-Rolle des Servers, erwähnt die Benachrichtigung `@everyone`.

Rollen, die Disping nicht erwähnen kann, sind mit „Fehlende Berechtigungen“ markiert. Um sie zu erwähnen, aktiviere bei der Rolle „Jedem erlauben, diese Rolle zu @erwähnen“ oder gib Disping die Berechtigung **Erwähne @everyone, @here und alle Rollen**.

## Stichwortfilter {#keyword-filters}

Klappe **Worüber benachrichtigt wird** auf, um einzuschränken, welche Beiträge eine Benachrichtigung auslösen:

- **Nur benachrichtigen bei Erwähnung von**: Disping postet nur, wenn der Beitrag mindestens eines dieser Stichwörter erwähnt.
- **Überspringen bei Erwähnung von**: Disping überspringt jeden Beitrag, der eines dieser Stichwörter erwähnt, auch wenn er zu einem Stichwort oben passt.

Trenne Stichwörter mit Kommas. Disping prüft Titel und Beschreibung des Beitrags und ignoriert Groß- und Kleinschreibung. Lass beide Felder leer, um für jeden Beitrag eine Benachrichtigung zu bekommen. Für Testnachrichten gelten die Stichwortfilter nicht.

## Eine Testnachricht senden {#send-a-test-message}

Klicke in den Einstellungen des Kontos auf **Test senden**. Disping postet eine Testbenachrichtigung im ausgewählten Kanal.

- Der Test verwendet den neuesten Beitrag oder Stream des Kontos, falls vorhanden, sonst einen Beispielbeitrag.
- Testnachrichten pingen niemanden an, auch wenn die Nachricht eine Rolle, `@everyone` oder `@here` enthält.
- Zum Senden eines Tests musst du in den letzten 12 Stunden [auf top.gg für Disping abgestimmt](/vote) haben, außer der Server hat [Premium](/docs/premium).
- Du kannst alle 15 Sekunden einen Test senden.

Speichere deine Änderungen vor dem Testen. Der Test verwendet die gespeicherten Einstellungen, nicht die ungespeicherten.

## Kontostatus {#account-status}

Die Kontenliste zeigt jedes Konto als **Aktiv**, **Pausiert** oder **Postet nicht** an. Für pausierte Konten postet Disping keine Benachrichtigungen.

**Postet nicht** bedeutet, dass die letzte Benachrichtigung für das Konto nicht gesendet werden konnte. Fahre mit der Maus über den Status, um den Grund zu sehen, zum Beispiel „Missing Send Messages in #alerts“ oder „Channel was deleted or Disping can't see it“. Die Einstellungen des Kontos zeigen den vollständigen Grund. Behebe das Problem und klicke dann auf **Änderungen speichern**: Beim Speichern wird der Kanal erneut geprüft und die Warnung entfernt.

Wenn du mit der Maus über **Aktiv** fährst, siehst du, wann Disping zuletzt für das Konto gepostet hat.

Wenn ein Konto auf einem Server den Status **Postet nicht** hat, zeigt die Serverseite über den Plattform-Tabs einen roten Balken mit der Anzahl der fehlerhaften Konten und dem Grund. Der Button darin öffnet das erste fehlerhafte Konto. Plattform-Tabs mit fehlerhaften Konten haben einen roten Punkt, und die Karte des Servers in der Serverliste zeigt die Anzahl.

## Ein Konto neu laden {#reload-an-account}

Beim Neuladen werden Anzeigename und Avatar des Kontos von der Plattform aktualisiert. Wähle ein oder mehrere Konten aus und klicke in der Auswahlleiste auf **Neu laden**. Siehe [Mehrere Konten auswählen](/docs/getting-started/dashboard#selecting-several-accounts).

## Nicht mehr verfolgen {#stop-tracking}

- Ein Konto: Öffne seine Einstellungen, klicke auf **Löschen** und dann auf **Nicht mehr verfolgen**.
- Mehrere Konten: Wähle sie aus, klicke in der Auswahlleiste auf **Löschen** und dann auf **Nicht mehr verfolgen**.

Das lässt sich nicht rückgängig machen. Um das Konto wieder zu verfolgen, füge es erneut hinzu.
