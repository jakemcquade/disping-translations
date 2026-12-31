# Dépannage

Cette page répertorie les problèmes courants, leurs causes et leurs solutions. Si Disping semble en panne pour tout le monde, consultez la [page de statut](/status).

## Les notifications n'arrivent pas {#notifications-dont-arrive}

Vérifiez les points suivants, dans l'ordre :

1. **Le compte est actif.** Les comptes en pause ne publient pas de notifications. Voir [Statut du compte](/docs/notifications#account-status).
2. **Disping peut publier dans le salon.** Si le compte affiche **Ne publie pas**, survolez-le pour voir pourquoi. Dans les paramètres du compte, le salon ne doit pas afficher « Permissions manquantes : Voir le salon » ou « Permissions manquantes : Envoyer des messages ». Corrigez les permissions du salon pour Disping. Voir [Permissions du salon](/docs/getting-started/invite#channel-permissions).
3. **Le salon existe toujours.** S'il a été supprimé, sélectionnez-en un nouveau et enregistrez.
4. **Le post est récent.** Les vidéos YouTube, les vidéos Rumble et les posts Mastodon de plus de 6 heures ne déclenchent pas de notification.
5. **La plateforme est vérifiée à tour de rôle.** TikTok, Kick, Rumble et Mastodon sont vérifiés un compte ou une chaîne à la fois, donc leurs notifications peuvent être retardées. Sur les serveurs [Premium](/docs/premium), ils sont vérifiés environ une fois par minute. Voir les [pages des plateformes](/docs/platforms/youtube).
6. **Aucun filtre par mots-clés n'ignore le post.** Vérifiez les [filtres par mots-clés](/docs/notifications#keyword-filters) du compte.
7. **Un test fonctionne.** Cliquez sur **Envoyer un test**. Si le test arrive mais pas les vraies notifications, le problème vient probablement de la plateforme. Demandez sur le [serveur d'assistance](/support).

## Le rôle n'est pas mentionné {#the-role-isnt-mentioned}

- Le message doit contenir `{role}`. C'est le cas des messages par défaut.
- Le rôle doit pouvoir être mentionné : activez « Permettre à tout le monde de @mentionner ce rôle » pour le rôle ou donnez à Disping la permission **Mentionner @everyone, @here et tous les rôles**. Le tableau de bord signale les rôles que Disping ne peut pas mentionner par « Permissions manquantes ».
- Les messages de test ne notifient jamais personne. Vérifiez avec une vraie notification.

## Le fil, l'événement ou le crosspost n'est pas créé {#the-thread-event-or-crosspost-isnt-created}

- Les fils nécessitent la permission **Créer des fils publics** et un salon textuel ou d'annonces.
- Les événements live nécessitent la permission **Gérer les événements**. Ils sont pris en charge pour les premières et vidéos en direct YouTube et pour les lives Twitch, Kick et Rumble.
- Le crosspost nécessite un salon d'annonces. Pour les notifications envoyées par un webhook personnalisé, il faut aussi **Gérer les messages**.

Voir [Options avancées](/docs/notifications/advanced).

## Le nom personnalisé n'est pas appliqué {#the-custom-name-isnt-applied}

Disping a besoin de la permission **Changer le pseudo**. Si elle manque, la page « Personnaliser le bot » affiche un avertissement avec le bouton **Corriger la permission**. L'avatar et la bio s'appliquent sans cette permission. Voir [Identité personnalisée](/docs/custom-identity).

## Les notifications utilisent le mauvais nom ou avatar {#notifications-use-the-wrong-name-or-avatar}

- Si le compte a un [webhook personnalisé](/docs/notifications/webhooks), les notifications utilisent le nom et l'avatar du webhook, pas ceux de Disping ni de l'identité personnalisée.
- Si le webhook a été supprimé, les notifications sont publiées par Disping à la place. Collez l'URL d'un nouveau webhook ou videz le champ.

## Un serveur n'apparaît pas dans le tableau de bord {#a-server-doesnt-appear-in-the-dashboard}

- Vous devez être propriétaire de ce serveur, ou y avoir **Gérer le serveur** ou **Administrateur**.
- Disping doit être sur le serveur. Voir [Inviter Disping](/docs/getting-started/invite).
- Cliquez sur **Actualiser la liste** dans la liste des serveurs pour l'actualiser.

## L'envoi d'un test ne fonctionne pas {#send-test-doesnt-work}

- Pour envoyer un test, vous devez avoir [voté pour Disping sur top.gg](/vote) au cours des 12 dernières heures, sauf si le serveur a [Premium](/docs/premium).
- Vous pouvez envoyer un test toutes les 15 secondes.
- Le compte doit avoir un salon enregistré.

## L'ajout d'un compte échoue {#adding-an-account-fails}

- Vérifiez le format sur la [page de la plateforme](/docs/platforms/youtube).
- La plateforme a peut-être atteint la limite de comptes : 12 par plateforme, 64 avec [Premium](/docs/premium) ou 200 avec Pro.
- X est réservé à Premium pendant la bêta, avec jusqu'à 12 comptes sur Premium, 25 sur Pro et 3 pendant l'essai gratuit. Voir [X (Twitter)](/docs/platforms/x#availability).
