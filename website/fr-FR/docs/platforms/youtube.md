# YouTube

Disping publie une notification quand une chaîne YouTube suivie met en ligne une vidéo ou un Short, lance une première ou passe en live. Vous pouvez choisir ceux pour lesquels être notifié.

## Formats acceptés {#accepted-formats}

Saisissez l'un des éléments suivants dans **Nom d'utilisateur** :

- L'identifiant de la chaîne, avec ou sans `@`, par exemple `@example`
- L'ID de la chaîne, qui commence par `UC`
- Le nom d'une ancienne URL personnalisée, la partie après `youtube.com/c/`

## Ce qui déclenche une notification {#what-triggers-a-notification}

- Une nouvelle vidéo ou un nouveau Short.
- Une première ou une vidéo en direct. Le message par défaut indique alors « is premiering » au lieu de « just posted ». Par défaut, cela se produit dès la programmation. Voir [Lives programmés et premières](/docs/platforms/youtube#scheduled-streams-and-premieres).

Vous pouvez désactiver chacun d'eux dans [Filtrage](/docs/platforms/youtube#filtering).

Les notifications sont envoyées en temps réel : YouTube signale chaque nouvelle vidéo à Disping dès sa publication, et Disping la publie aussitôt. Seules les vidéos publiées au cours des 6 dernières heures déclenchent une notification.

Si YouTube envoie une mise à jour pour une vidéo qui a déjà une notification, par exemple après un changement de titre, Disping modifie la notification existante au lieu d'en publier une nouvelle. Les notifications des vidéos supprimées ne sont pas modifiées.

## Filtrage {#filtering}

Dans les paramètres du compte, dépliez **Quoi notifier**. Les options **Vidéos**, **Lives** et **Shorts** déterminent les mises en ligne qui publient une notification. Les trois sont activées par défaut, et au moins une doit le rester.

<table>
<thead><tr><th>Paramètre</th><th>Comprend</th></tr></thead>
<tbody>
<tr><td>Vidéos</td><td>Vidéos classiques et premières.</td></tr>
<tr><td>Lives</td><td>Les lives, y compris ceux programmés. L'enregistrement d'un live terminé compte comme un live et ne déclenche donc pas de seconde notification.</td></tr>
<tr><td>Shorts</td><td>Vidéos publiées en tant que YouTube Shorts.</td></tr>
</tbody>
</table>

Par exemple, désactivez **Shorts** pour ne recevoir que les vidéos et les lives, ou désactivez **Vidéos** et **Shorts** pour ne recevoir que les lives. Si Disping ne peut pas déterminer si une vidéo est un Short, il la traite comme une vidéo classique.

## Lives programmés et premières {#scheduled-streams-and-premieres}

Par défaut, Disping publie un live programmé ou une première dès que le créateur le programme. Pour le publier plutôt à son début, activez **Attendre le début** sous **Quoi notifier**.

Avec ce réglage, Disping commence à vérifier 10 minutes avant l'heure prévue et publie dans les minutes qui suivent le début du live. Si le live est annulé ou n'a pas commencé 12 heures après l'heure prévue, aucune notification n'est publiée.

## Options

- [Créer un fil](/docs/notifications/advanced#create-thread) est pris en charge.
- [Créer un événement live](/docs/notifications/advanced#create-live-event) est pris en charge pour les premières et les vidéos en direct.

## Balises {#tags}

YouTube prend en charge les balises communes à toutes les plateformes, ainsi que `{title}`, `{postType}` et `{postTypeWithGrammar}`. Voir [Balises YouTube](/docs/notifications/messages#youtube).
