# Eigene Identität

Erfordert Disping Premium.

Eine eigene Identität gibt Disping auf einem Server einen eigenen Namen, Avatar und eine eigene Bio. Alle Nachrichten, die Disping dort postet, verwenden sie, auch Benachrichtigungen.

## Eine eigene Identität einrichten {#set-up-a-custom-identity}

1. Öffne den Server im [Dashboard](/dashboard).
2. Klicke in der Kopfzeile auf **Bot anpassen**.
3. Klicke unter **Avatar** auf **Hochladen**, ziehe ein Bild auf den Avatar oder klicke auf **Server-Icon verwenden**.
4. Ziehe das Bild im Dialog **Avatar zuschneiden** in Position und skaliere es mit **Zoom**. Klicke auf **Übernehmen**.
5. Gib unter **Name** einen Namen und optional unter **Bio** einen Text ein.
6. Prüfe die Vorschau in den Tabs **Nachricht** und **Profil**.
7. Klicke auf **Änderungen speichern**.

Die Änderung ist innerhalb weniger Sekunden in Discord sichtbar.

## Voraussetzungen und Limits {#requirements-and-limits}

<table>
<thead><tr><th>Feld</th><th>Limit</th></tr></thead>
<tbody>
<tr><td>Avatar</td><td>PNG, JPEG, WebP oder GIF, bis zu 8 MB. Disping schneidet das Bild quadratisch zu und komprimiert es. Bei GIFs wird das erste Bild verwendet.</td></tr>
<tr><td>Name</td><td>Bis zu 32 Zeichen. Namen, die „discord“, „clyde“, „system“, „@everyone“ oder „@here“ enthalten oder nur aus Leerzeichen bestehen, sind nicht erlaubt.</td></tr>
<tr><td>Bio</td><td>Bis zu 190 Zeichen.</td></tr>
</tbody>
</table>

- Auch ohne Premium kannst du auf der Seite eine Identität ausprobieren und die Vorschau ansehen. Der Speichern-Button heißt dann **Mit Premium freischalten** und öffnet die Kaufseite. Wenn du die kostenlose Testphase noch nutzen kannst, heißt er **14 Tage kostenlos testen** und öffnet direkt den Checkout.
- Ein eigener Name erfordert die Berechtigung **Nickname ändern**. Fehlt sie, zeigt die Seite eine Warnung mit dem Button **Berechtigung beheben**. Avatar und Bio lassen sich auch ohne sie speichern.
- Änderungen können alle 30 Sekunden gespeichert werden.

## Die Identität zurücksetzen oder entfernen {#reset-or-remove-the-identity}

- **Auf Standard zurücksetzen** unter dem Avatar entfernt den eigenen Avatar. Bleibt **Name** oder **Bio** leer, wird der Standardname bzw. keine Bio verwendet. Speichere, um das zu übernehmen.
- **Zurücksetzen** in der Fußzeile verwirft ungespeicherte Änderungen.
- **Identität entfernen** setzt Disping auf Standardname, Standardavatar und Standardbio zurück und löscht die gespeicherte Identität.

## Hinweise {#notes}

- Benachrichtigungen über einen [eigenen Webhook](/docs/notifications/webhooks) behalten Namen und Avatar des Webhooks.
- Endet Premium, kehrt Disping zum Standardaussehen zurück. Die Identität bleibt gespeichert und wird wieder angewendet, wenn Premium verlängert wird. Siehe [Wenn Premium endet](/docs/premium#when-premium-ends).
