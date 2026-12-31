# Twitch

Disping postet eine Benachrichtigung, wenn ein verfolgter Twitch-Streamer live geht.

## Akzeptierte Formate {#accepted-formats}

Gib den Twitch-Benutzernamen des Streamers ein, also den Teil nach `twitch.tv/`, mit oder ohne `@`.

## Was eine Benachrichtigung auslöst {#what-triggers-a-notification}

Ein Stream, der live geht. Benachrichtigungen werden in Echtzeit gesendet: Twitch meldet Disping den Start des Streams sofort, und Disping postet ihn direkt.

## Während der Stream läuft {#while-the-stream-is-live}

Ein gerade gestarteter Stream zeigt oft 0 Zuschauer an. Nach etwa 5 Minuten aktualisiert Disping die Benachrichtigung einmal mit der aktuellen Zuschauerzahl, dem Titel und dem Spiel.

## Wenn der Stream endet {#when-the-stream-ends}

Wenn der Stream endet, bearbeitet Disping die Benachrichtigung und zeigt, wie lange er gedauert hat und wie viele Zuschauer er höchstens hatte, zum Beispiel „🔴 Was live for 3h 12m · peak 1.4k viewers“. Das Vorschaubild des Streams wird entfernt. Beim Bearbeiten wird niemand angepingt. Disping bemerkt das Ende innerhalb weniger Minuten.

## Optionen {#options}

- [Thread erstellen](/docs/notifications/advanced#create-thread) wird unterstützt.
- [Live-Event erstellen](/docs/notifications/advanced#create-live-event) wird unterstützt.

## Tags

Twitch unterstützt die Tags für alle Plattformen sowie `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` und `{formattedViewers}`. Siehe [Twitch- und Kick-Tags](/docs/notifications/messages#twitch-and-kick).
