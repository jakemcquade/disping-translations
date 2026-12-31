# X (Twitter)

Disping publie une notification quand un compte X suivi publie un post. X est en bêta et fait partie de [Disping Premium](/docs/premium).

## Disponibilité {#availability}

Pendant la bêta, X n'est disponible que sur les serveurs Premium et Pro, car X facture chaque post lu par Disping.

- **Premium :** jusqu'à 12 comptes X par serveur.
- **Pro :** jusqu'à 25 comptes X par serveur.
- **Essai gratuit :** jusqu'à 3 comptes X par serveur. La limite complète est débloquée après le premier paiement.

Si un serveur perd Premium, ses comptes X restent enregistrés mais cessent de publier jusqu'au retour de Premium.

## Formats acceptés {#accepted-formats}

Saisissez le nom d'utilisateur du compte, avec ou sans `@`, ou collez un lien de profil, par exemple `example`, `@example` ou `https://x.com/example`. Les liens de `twitter.com` fonctionnent aussi.

Seuls les comptes publics peuvent être suivis. Disping ne voit pas les posts des comptes protégés (privés), ils ne peuvent donc pas être ajoutés.

## Ce qui déclenche une notification {#what-triggers-a-notification}

Un nouveau post. Les réponses et les reposts ne déclenchent pas de notification. Disping vérifie les nouveaux posts environ toutes les 5 minutes.

## Options

Les embeds sont désactivés par défaut pour X ; la notification affiche donc l'aperçu de lien de Discord, avec les images et les vidéos. Activez l'embed dans les paramètres du compte pour utiliser un [embed](/docs/notifications/embeds) personnalisé à la place.

[Créer un fil](/docs/notifications/advanced#create-thread) est pris en charge. Les événements live ne sont pas pris en charge pour X.

## Balises {#tags}

X prend en charge les [balises pour toutes les plateformes](/docs/notifications/messages#tags-for-every-platform).
