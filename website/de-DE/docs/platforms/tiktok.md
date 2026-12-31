# TikTok

Disping postet eine Benachrichtigung, wenn ein verfolgter TikTok-Creator ein neues Video postet oder LIVE geht.

## Akzeptierte Formate {#accepted-formats}

Gib den Benutzernamen ein, also den Teil nach `tiktok.com/@`, mit oder ohne `@`. Ein vollständiger Profillink wie `https://www.tiktok.com/@username` funktioniert auch.

Der Benutzername ist nicht immer derselbe wie der im Profil angezeigte Name. Wenn Disping ein Konto nicht findet, kopiere den Benutzernamen aus dem Profillink.

## Was eine Benachrichtigung auslöst {#what-triggers-a-notification}

- **Ein neues Video.** Videos aus den letzten 6 Stunden werden einmal angekündigt.
- **LIVE gehen.** Jeder Stream wird einmal angekündigt, mit Titel und Zuschauerzahl.

Disping prüft TikTok-Konten nach einem Zeitplan, statt Updates sofort zu erhalten. Konten, die vor Kurzem gepostet oder gestreamt haben, werden alle 1 bis 3 Minuten geprüft, lange inaktive Konten seltener. Eine Benachrichtigung kann einige Minuten nach dem Video oder Streamstart ankommen. Auf Servern mit [Premium](/docs/premium) wird jedes TikTok-Konto etwa einmal pro Minute geprüft.

## Filtern {#filtering}

Klappe in den Einstellungen des Kontos **Worüber benachrichtigt wird** auf. Mit den Schaltern **Videos** und **LIVE-Streams** legst du fest, was eine Benachrichtigung auslöst. Beide sind standardmäßig eingeschaltet, und mindestens einer muss eingeschaltet bleiben.

## Optionen {#options}

- [Live-Event erstellen](/docs/notifications/advanced#create-live-event) wird für LIVE-Streams unterstützt.
- [Thread erstellen](/docs/notifications/advanced#create-thread) wird unterstützt.

## Tags

TikTok unterstützt die Tags für alle Plattformen sowie die folgenden. Siehe [Nachrichten-Tags](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Tag</th><th>Wird ersetzt durch</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Die erste Zeile der Videobeschreibung oder der LIVE-Titel</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> oder <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> oder <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Die LIVE-Zuschauerzahl zum Zeitpunkt der Ankündigung, zum Beispiel <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Die Zuschauerzahl in Kurzform, zum Beispiel <code>1.5k</code></td></tr>
</tbody>
</table>
