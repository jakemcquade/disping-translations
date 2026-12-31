# X (Twitter)

Disping postet eine Benachrichtigung, wenn ein verfolgtes X-Konto einen Beitrag veröffentlicht. X ist in der Beta und Teil von [Disping Premium](/docs/premium).

## Verfügbarkeit {#availability}

X ist während der Beta nur auf Premium- und Pro-Servern verfügbar, weil X für jeden Beitrag, den Disping liest, Geld verlangt.

- **Premium:** bis zu 12 X-Konten pro Server.
- **Pro:** bis zu 25 X-Konten pro Server.
- **Kostenlose Testphase:** bis zu 3 X-Konten pro Server. Das volle Limit gilt nach der ersten Zahlung.

Verliert ein Server Premium, bleiben seine X-Konten gespeichert, posten aber erst wieder, wenn Premium zurück ist.

## Akzeptierte Formate {#accepted-formats}

Gib den Benutzernamen des Kontos ein, mit oder ohne `@`, oder füge einen Profillink ein, zum Beispiel `example`, `@example` oder `https://x.com/example`. Links von `twitter.com` funktionieren auch.

Nur öffentliche Konten können verfolgt werden. Disping kann Beiträge geschützter (privater) Konten nicht sehen, daher lassen sie sich nicht hinzufügen.

## Was eine Benachrichtigung auslöst {#what-triggers-a-notification}

Ein neuer Beitrag. Antworten und Reposts lösen keine Benachrichtigung aus. Disping prüft etwa alle 5 Minuten auf neue Beiträge.

## Optionen {#options}

Embeds sind für X standardmäßig ausgeschaltet, sodass die Benachrichtigung die Linkvorschau von Discord zeigt, einschließlich Bildern und Videos. Schalte das Embed in den Einstellungen des Kontos ein, um stattdessen ein eigenes [Embed](/docs/notifications/embeds) zu verwenden.

[Thread erstellen](/docs/notifications/advanced#create-thread) wird unterstützt. Live-Events werden für X nicht unterstützt.

## Tags

X unterstützt die [Tags für alle Plattformen](/docs/notifications/messages#tags-for-every-platform).
