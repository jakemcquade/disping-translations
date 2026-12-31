# Le tableau de bord

Le [tableau de bord](/dashboard) est l'endroit où vous configurez Disping. Cette page décrit son organisation.

## Se connecter {#logging-in}

Cliquez sur **Connexion** et autorisez l'accès avec Discord. Disping demande les autorisations `identify` et `guilds`, qui lui permettent de lire votre profil Discord et la liste des serveurs où vous êtes. Il ne lit ni vos messages ni votre adresse e-mail.

## Liste des serveurs {#server-list}

Le tableau de bord affiche les serveurs où Disping est présent et dont vous êtes propriétaire ou sur lesquels vous avez la permission **Gérer le serveur** ou **Administrateur**.

Chaque carte de serveur indique votre rôle sur le serveur, le nombre de comptes suivis (ou **Pas encore configuré**), un badge **Premium** si le serveur a [Premium](/docs/premium) et, en rouge, le nombre de comptes **en erreur** si certains ne peuvent pas publier.

Si vous avez un abonnement Premium, les cartes affichent **Activer Premium** tant qu'il vous reste des serveurs Premium. Le menu ⋯ propose **Retirer Premium** sur un serveur où vous l'avez activé. Déplacer Premium vers un autre serveur libère la place. Voir [Utiliser Premium sur un serveur](/docs/premium#using-premium-on-a-server).

Votre menu de profil, en haut à droite, propose **Gérer la facturation** si vous êtes abonné par carte.

- Cliquez sur un serveur pour l'ouvrir. Il s'ouvre sur la première plateforme qui a des comptes suivis.
- Cliquez sur **Actualiser la liste** pour actualiser la liste, par exemple après avoir invité Disping ou modifié vos permissions.
- Cliquez sur **Inviter Disping** pour ajouter Disping à un autre serveur. Voir [Inviter Disping](/docs/getting-started/invite).

Sur les écrans étroits, **Actualiser la liste** et **Inviter Disping** s'affichent sous forme d'icônes.

## Page du serveur {#server-page}

La page du serveur comprend ces éléments :

- **En-tête** : une flèche de retour vers la liste des serveurs, le sélecteur de serveurs, **Personnaliser le bot** et **Suivre un compte**. Le sélecteur affiche vos autres serveurs, ainsi que **Inviter Disping** et **Tous les serveurs**.
- **Comptes en erreur** : si un compte ne peut pas publier, une barre rouge indique combien sont concernés et pourquoi, avec un bouton qui ouvre le premier. Voir [Statut du compte](/docs/notifications#account-status).
- **Onglets des plateformes** : un onglet par plateforme, avec le nombre de comptes suivis. Un point rouge signale les plateformes qui ont des comptes en erreur. X a un badge **Bêta** ; sur les serveurs sans Premium, suivre un compte X affiche que X est réservé à Premium pendant la bêta. Sur téléphone, faites glisser les onglets ou touchez les flèches sur les bords pour voir plus de plateformes.
- **Liste des comptes** : chaque ligne indique le compte, le salon où il publie, le rôle mentionné et son statut. Les comptes sont triés par nom. Utilisez le champ de recherche pour filtrer la liste ; appuyez sur **Échap** ou cliquez sur **×** pour l'effacer.

## Paramètres du compte {#account-settings}

Cliquez sur un compte pour ouvrir ses paramètres. Sur un écran large, ils s'ouvrent dans un panneau latéral à côté de la liste ; sur téléphone, ils s'ouvrent en plein écran avec les onglets **Paramètres** et **Aperçu**.

Les paramètres sont regroupés en sections :

- **Où publier** : le salon et le rôle à mentionner. Voir [Suivre un compte](/docs/notifications#change-the-channel-or-role).
- **Message** : le texte du message. Voir [Messages personnalisés](/docs/notifications/messages).
- **Quoi notifier** : types de contenu (YouTube uniquement) et filtres par mots-clés. Voir [Filtres par mots-clés](/docs/notifications#keyword-filters).
- **Embed** : l'embed sous le message. Voir [Embeds](/docs/notifications/embeds).
- **Avancé** : webhook, crosspost, fils et événements live. Voir [Options avancées](/docs/notifications/advanced).

**Où publier** et **Message** sont toujours ouvertes. Cliquez sur le nom des autres sections pour les déplier ou les replier. Un point bleu à côté du nom d'une section signifie qu'elle contient des modifications non enregistrées ; un point rouge signifie qu'elle contient une erreur, et cette section s'ouvre automatiquement. Survolez l'icône ⓘ à côté d'un paramètre, ou placez-y le focus, pour voir à quoi il sert.

Vous pouvez rechercher dans les listes de salons et de rôles : ouvrez la liste et tapez, ou placez-y le focus et commencez à taper.

Sous les paramètres (sur téléphone, dans l'onglet **Aperçu**), **Aperçu dans Discord** montre à quoi ressemblera la notification, avec des données d'exemple pour les balises comme `{post.title}`. Cliquez sur **Envoyer un test** pour en publier une vraie.

Si vous cliquez sur un autre compte pendant que le panneau est ouvert, celui-ci conserve sa position de défilement et les sections dépliées, ce qui permet de comparer un même paramètre entre plusieurs comptes. Fermer le panneau réinitialise tout cela.

## Sélectionner plusieurs comptes {#selecting-several-accounts}

Sur un écran large, utilisez les cases à cocher de la liste des comptes. Sur téléphone, touchez d'abord **Sélectionner**. Quand des comptes sont sélectionnés, une barre apparaît avec :

- **Recharger** : actualise le nom et l'avatar de chaque compte depuis la plateforme.
- **Supprimer** : arrête le suivi de chaque compte, après confirmation.
- **Effacer** : efface la sélection.

## Modifications non enregistrées {#unsaved-changes}

Si vous modifiez les paramètres d'un compte ou l'[identité personnalisée](/docs/custom-identity) et essayez de quitter la page, le tableau de bord demande s'il faut abandonner les modifications. Cliquez sur **Continuer à modifier** pour rester ou sur **Abandonner** pour partir sans enregistrer.
