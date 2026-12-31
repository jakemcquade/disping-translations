# Mastodon

Disping postet eine Benachrichtigung, wenn ein verfolgtes Mastodon-Konto einen Beitrag veröffentlicht oder teilt.

## Akzeptierte Formate {#accepted-formats}

Gib das vollständige Handle einschließlich des Servers ein, mit oder ohne führendes `@`, zum Beispiel `user@mastodon.social`. Du kannst auch die Profil-URL einfügen, zum Beispiel `https://mastodon.social/@user`. Ein Name ohne Server wie `user` wird nicht akzeptiert, weil Disping wissen muss, auf welchem Server das Konto ist.

## Was eine Benachrichtigung auslöst {#what-triggers-a-notification}

Ein neuer oder geteilter Beitrag. Antworten lösen keine Benachrichtigung aus, und Beiträge, die älter als 6 Stunden sind, werden übersprungen. Disping prüft verfolgte Mastodon-Konten nacheinander, daher hängt die Verzögerung davon ab, wie viele Mastodon-Konten auf allen Servern verfolgt werden.

## Optionen {#options}

[Thread erstellen](/docs/notifications/advanced#create-thread) wird unterstützt. Live-Events werden für Mastodon nicht unterstützt.

## Tags

Mastodon unterstützt die [Tags für alle Plattformen](/docs/notifications/messages#tags-for-every-platform).
