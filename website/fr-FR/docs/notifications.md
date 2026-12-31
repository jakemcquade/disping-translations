# Suivre un compte

Cette page explique comment suivre un compte, changer l'endroit où vont ses notifications, les tester et arrêter le suivi.

## Suivre un compte {#track-an-account}

1. Ouvrez votre serveur dans le [tableau de bord](/dashboard).
2. Sélectionnez l'onglet de la plateforme, par exemple **YouTube**.
3. Cliquez sur **Suivre un compte** (sur téléphone : **Suivre**).
4. Dans **Nom d'utilisateur**, saisissez le compte. Chaque [page de plateforme](/docs/platforms/youtube) indique les formats acceptés.
5. Dans **Salon**, sélectionnez le salon où publier les notifications. Vous pouvez taper pour rechercher dans la liste.
6. Cliquez sur **Envoyer**.

Disping recherche le compte sur la plateforme. S'il ne le trouve pas, la fenêtre affiche une erreur et rien n'est enregistré.

Les salons où il manque à Disping **Voir le salon** ou **Envoyer des messages** sont signalés dans la liste. Voir [Inviter Disping](/docs/getting-started/invite#channel-permissions).

## Limites {#limits}

Un serveur peut suivre jusqu'à **12 comptes par plateforme** gratuitement, **64** avec [Disping Premium](/docs/premium) ou **200** avec Pro. Les comptes ajoutés avant le changement de limite continuent de fonctionner ; vous ne pouvez simplement pas en ajouter sur cette plateforme tant qu'il n'y en a pas moins de 12.

X a ses propres limites pendant la bêta : il est réservé à Premium, avec jusqu'à **12** comptes sur Premium, **25** sur Pro et **3** pendant l'essai gratuit. Voir [X (Twitter)](/docs/platforms/x#availability).

## Changer le salon ou le rôle {#change-the-channel-or-role}

1. Cliquez sur le compte dans la liste des comptes.
2. Sous **Où publier**, sélectionnez un nouveau **Salon** et, si vous le souhaitez, un **Rôle** à mentionner. Vous pouvez taper pour rechercher dans les deux listes.
3. Cliquez sur **Enregistrer les modifications** (sur téléphone : **Enregistrer**).

Le rôle est inséré là où le message contient `{role}`. Le message par défaut de chaque plateforme commence par `{role}`. Si le rôle sélectionné est le rôle `@everyone` du serveur, la notification mentionne `@everyone`.

Les rôles que Disping ne peut pas mentionner sont signalés par « Permissions manquantes ». Pour les mentionner, activez « Permettre à tout le monde de @mentionner ce rôle » pour le rôle ou donnez à Disping la permission **Mentionner @everyone, @here et tous les rôles**.

## Filtres par mots-clés {#keyword-filters}

Dépliez **Quoi notifier** pour limiter les posts qui déclenchent une notification :

- **Notifier seulement en cas de mention de** : Disping ne publie que si le post mentionne au moins un de ces mots-clés.
- **Ignorer en cas de mention de** : Disping ignore tout post qui mentionne un de ces mots-clés, même s'il correspond aussi à un mot-clé ci-dessus.

Séparez les mots-clés par des virgules. Disping vérifie le titre et la description du post sans tenir compte des majuscules. Laissez les deux champs vides pour recevoir une notification pour chaque post. Les messages de test ignorent les filtres par mots-clés.

## Envoyer un message de test {#send-a-test-message}

Dans les paramètres du compte, cliquez sur **Envoyer un test**. Disping publie une notification de test dans le salon sélectionné.

- Le test utilise le post ou le live le plus récent du compte s'il y en a un, sinon un post d'exemple.
- Les messages de test ne notifient personne, même si le message contient un rôle, `@everyone` ou `@here`.
- Pour envoyer un test, vous devez avoir [voté pour Disping sur top.gg](/vote) au cours des 12 dernières heures, sauf si le serveur a [Premium](/docs/premium).
- Vous pouvez envoyer un test toutes les 15 secondes.

Enregistrez vos modifications avant de tester. Le test utilise les paramètres enregistrés, pas les modifications en cours.

## Statut du compte {#account-status}

La liste des comptes affiche chaque compte avec le statut **Actif**, **En pause** ou **Ne publie pas**. Disping ne publie pas de notifications pour les comptes en pause.

**Ne publie pas** signifie que la dernière notification du compte n'a pas pu être envoyée. Survolez le statut pour voir pourquoi, par exemple « Missing Send Messages in #alerts » ou « Channel was deleted or Disping can't see it ». Le panneau des paramètres du compte affiche la raison complète. Corrigez le problème, puis cliquez sur **Enregistrer les modifications** : l'enregistrement vérifie à nouveau le salon et efface l'avertissement.

Survoler **Actif** indique quand Disping a publié pour la dernière fois pour ce compte.

Quand un compte d'un serveur a le statut **Ne publie pas**, la page du serveur affiche une barre rouge au-dessus des onglets des plateformes avec le nombre de comptes en erreur et la raison. Son bouton ouvre le premier compte en erreur. Les onglets des plateformes concernées ont un point rouge, et la carte du serveur dans la liste des serveurs affiche le nombre de comptes en erreur.

## Recharger un compte {#reload-an-account}

Le rechargement actualise le nom affiché et l'avatar du compte depuis la plateforme. Sélectionnez un ou plusieurs comptes et cliquez sur **Recharger** dans la barre de sélection. Voir [Sélectionner plusieurs comptes](/docs/getting-started/dashboard#selecting-several-accounts).

## Ne plus suivre {#stop-tracking}

- Un seul compte : ouvrez ses paramètres, cliquez sur **Supprimer**, puis sur **Ne plus suivre**.
- Plusieurs comptes : sélectionnez-les, cliquez sur **Supprimer** dans la barre de sélection, puis sur **Ne plus suivre**.

L'arrêt du suivi est irréversible. Pour suivre à nouveau le compte, ajoutez-le de nouveau.
