# Eigene Webhooks

Standardmäßig postet Disping Benachrichtigungen unter eigenem Namen. Mit einem eigenen Webhook werden die Benachrichtigungen eines Kontos stattdessen über einen Discord-Webhook mit dessen Namen und Avatar gepostet. Das wird pro Konto eingestellt.

## Einen Webhook in Discord erstellen {#create-a-webhook-in-discord}

1. Öffne in Discord die Einstellungen des Kanals, in dem gepostet werden soll.
2. Gehe zu **Integrationen** → **Webhooks** → **Neuer Webhook**.
3. Lege Namen und Avatar des Webhooks fest. Die Benachrichtigungen verwenden sie.
4. Klicke auf **Webhook-URL kopieren**.

## Den Webhook zu einem Konto hinzufügen {#add-the-webhook-to-an-account}

1. Klicke im Dashboard auf das Konto.
2. Klappe **Erweitert** auf und füge die URL unter **Webhook** ein. Die URL wird als Punkte angezeigt; klicke auf das Augensymbol, um sie zu sehen.
3. Achte darauf, dass unter **Kanal** derselbe Kanal wie beim Webhook eingestellt ist.
4. Klicke auf **Änderungen speichern**.

Um den Webhook nicht mehr zu verwenden, leere das Feld und speichere.

## Voraussetzungen {#requirements}

- Die URL muss mit `https://discord.com/api/webhooks/` beginnen und darf höchstens 250 Zeichen lang sein.
- Zum Hinzufügen oder Ändern eines Webhooks brauchst du [Disping Premium](/docs/premium).
- Webhooks, die hinzugefügt wurden, bevor sie eine Premium-Funktion wurden, funktionieren auf kostenlosen Servern weiter und können entfernt werden. Der Wechsel zu einem anderen Webhook erfordert Premium.
- Endet Premium, funktionieren bereits eingerichtete Webhooks weiter.

## Verhalten {#behavior}

- Ist der ausgewählte Kanal ein Thread, postet der Webhook in diesem Thread.
- Wenn das Posten über den Webhook fehlschlägt, zum Beispiel weil er gelöscht wurde, postet Disping die Benachrichtigung unter eigenem Namen im ausgewählten Kanal.
- Webhook-Benachrichtigungen behalten Namen und Avatar des Webhooks, auch wenn der Server eine [eigene Identität](/docs/custom-identity) hat.
- Disping bearbeitet YouTube-Benachrichtigungen über denselben Webhook, wenn sich die Angaben zum Video ändern. Lösche den Webhook nach dem Posten also nicht.
