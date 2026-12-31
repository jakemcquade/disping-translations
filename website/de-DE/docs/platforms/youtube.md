# YouTube

Disping postet eine Benachrichtigung, wenn ein verfolgter YouTube-Kanal ein Video oder Short hochlädt, eine Premiere startet oder live geht. Du kannst auswählen, worüber du benachrichtigt wirst.

## Akzeptierte Formate {#accepted-formats}

Gib unter **Benutzername** eines davon ein:

- Das Handle des Kanals, mit oder ohne `@`, zum Beispiel `@example`
- Die Kanal-ID, die mit `UC` beginnt
- Den Namen einer alten benutzerdefinierten URL, also den Teil nach `youtube.com/c/`

## Was eine Benachrichtigung auslöst {#what-triggers-a-notification}

- Ein neues Video oder Short.
- Eine Premiere oder ein Live-Video. Die Standardnachricht lautet dann „is premiering“ statt „just posted“. Standardmäßig geschieht das bei der Planung. Siehe [Geplante Streams und Premieren](/docs/platforms/youtube#scheduled-streams-and-premieres).

Unter [Filtern](/docs/platforms/youtube#filtering) kannst du jedes davon ausschalten.

Benachrichtigungen werden in Echtzeit gesendet: YouTube übermittelt jedes neue Video an Disping, sobald es veröffentlicht ist, und Disping postet es sofort. Nur Videos aus den letzten 6 Stunden lösen eine Benachrichtigung aus.

Wenn YouTube ein Update zu einem Video sendet, für das es schon eine Benachrichtigung gibt, zum Beispiel nach einer Titeländerung, bearbeitet Disping die vorhandene Benachrichtigung, statt eine neue zu posten. Benachrichtigungen zu gelöschten Videos werden nicht bearbeitet.

## Filtern {#filtering}

Klappe in den Einstellungen des Kontos **Worüber benachrichtigt wird** auf. Mit den Schaltern **Videos**, **Livestreams** und **Shorts** legst du fest, welche Uploads eine Benachrichtigung auslösen. Alle drei sind standardmäßig eingeschaltet, und mindestens einer muss eingeschaltet bleiben.

<table>
<thead><tr><th>Einstellung</th><th>Umfasst</th></tr></thead>
<tbody>
<tr><td>Videos</td><td>Normale Uploads und Premieren.</td></tr>
<tr><td>Livestreams</td><td>Livestreams, auch geplante. Die Aufzeichnung eines beendeten Streams zählt als Livestream und löst daher keine zweite Benachrichtigung aus.</td></tr>
<tr><td>Shorts</td><td>Videos, die als YouTube Shorts gepostet werden.</td></tr>
</tbody>
</table>

Schalte zum Beispiel **Shorts** aus, um nur Videos und Livestreams zu bekommen, oder **Videos** und **Shorts**, um nur Livestreams zu bekommen. Wenn Disping nicht erkennen kann, ob ein Upload ein Short ist, wird er als normales Video behandelt.

## Geplante Streams und Premieren {#scheduled-streams-and-premieres}

Standardmäßig postet Disping einen geplanten Stream oder eine Premiere, sobald der Creator sie plant. Um stattdessen beim Start zu posten, schalte **Warten, bis es startet** unter **Worüber benachrichtigt wird** ein.

Mit dieser Einstellung prüft Disping ab 10 Minuten vor der geplanten Zeit und postet innerhalb weniger Minuten, nachdem der Stream live gegangen ist. Wird der Stream abgesagt oder hat er 12 Stunden nach der geplanten Zeit noch nicht begonnen, wird keine Benachrichtigung gepostet.

## Optionen {#options}

- [Thread erstellen](/docs/notifications/advanced#create-thread) wird unterstützt.
- [Live-Event erstellen](/docs/notifications/advanced#create-live-event) wird für Premieren und Live-Videos unterstützt.

## Tags

YouTube unterstützt die Tags für alle Plattformen sowie `{title}`, `{postType}` und `{postTypeWithGrammar}`. Siehe [YouTube-Tags](/docs/notifications/messages#youtube).
