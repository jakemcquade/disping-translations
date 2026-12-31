# Inviter Disping

Cette page explique comment ajouter Disping à un serveur Discord et quelles permissions il utilise.

## Étapes d'invitation {#invite-steps}

Vous avez besoin de la permission **Gérer le serveur** sur le serveur.

1. Ouvrez le [tableau de bord](/dashboard) et connectez-vous avec Discord.
2. Cliquez sur **Inviter Disping**.
3. Dans la fenêtre Discord, choisissez le serveur et cliquez sur **Continuer**.
4. Vérifiez les permissions et cliquez sur **Autoriser**.
5. De retour sur le tableau de bord, cliquez sur **Actualiser la liste** si le serveur n'apparaît pas encore.

Depuis la page d'un serveur, vous pouvez aussi ouvrir le sélecteur de serveurs et choisir **Inviter Disping**. La procédure est la même.

## Permissions demandées {#permissions-requested}

Le lien d'invitation demande ces permissions pour le rôle de Disping.

<table>
<thead><tr><th>Permission</th><th>Utilisation</th></tr></thead>
<tbody>
<tr><td>Voir les salons</td><td>Voir le salon où une notification est publiée. Obligatoire.</td></tr>
<tr><td>Envoyer des messages</td><td>Publier les notifications. Obligatoire.</td></tr>
<tr><td>Envoyer des messages dans les fils</td><td>Publier des notifications dans les fils et les posts de forum.</td></tr>
<tr><td>Intégrer des liens</td><td>Afficher l'embed joint à chaque notification.</td></tr>
<tr><td>Utiliser des émojis externes</td><td>Afficher les émojis de Disping dans les messages et les boutons.</td></tr>
<tr><td>Mentionner @everyone, @here et tous les rôles</td><td>Mentionner <code>@everyone</code>, <code>@here</code> ou un rôle pour lequel « Permettre à tout le monde de @mentionner ce rôle » n'est pas activé.</td></tr>
<tr><td>Créer des fils publics</td><td><a href="/docs/notifications/advanced#create-thread">Créer un fil</a>.</td></tr>
<tr><td>Gérer les événements</td><td><a href="/docs/notifications/advanced#create-live-event">Créer un événement live</a>.</td></tr>
<tr><td>Changer le pseudo</td><td>Appliquer un <a href="/docs/custom-identity">nom personnalisé</a>.</td></tr>
<tr><td>Joindre des fichiers</td><td>Incluse dans le lien d'invitation.</td></tr>
</tbody>
</table>

Pour crossposter les notifications envoyées par un [webhook personnalisé](/docs/notifications/webhooks), donnez aussi au rôle de Disping la permission **Gérer les messages** dans ce salon d'annonces.

Si Disping a été ajouté à votre serveur avant que ces permissions ne fassent partie du lien d'invitation, il peut en manquer à son rôle. Accordez-les au rôle de Disping dans **Paramètres du serveur** → **Rôles**, ou réinvitez Disping depuis le tableau de bord pour les mettre à jour.

## Permissions du salon {#channel-permissions}

Les permissions propres à un salon s'appliquent après celles du rôle. Si un salon refuse **Voir le salon** ou **Envoyer des messages** à Disping, il ne peut pas y publier, même si son rôle l'autorise. Le tableau de bord signale ces salons avec « Permissions manquantes : Voir le salon » ou « Permissions manquantes : Envoyer des messages ».

Si les permissions changent après la configuration, consultez [Dépannage](/docs/troubleshooting).
