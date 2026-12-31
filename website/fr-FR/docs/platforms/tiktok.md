# TikTok

Disping publie une notification quand un créateur TikTok suivi publie une nouvelle vidéo ou lance un LIVE.

## Formats acceptés {#accepted-formats}

Saisissez le nom d'utilisateur, la partie après `tiktok.com/@`, avec ou sans `@`. Un lien de profil complet comme `https://www.tiktok.com/@username` fonctionne aussi.

Le nom d'utilisateur n'est pas toujours le même que le nom affiché sur le profil. Si Disping ne trouve pas un compte, copiez le nom d'utilisateur depuis le lien du profil.

## Ce qui déclenche une notification {#what-triggers-a-notification}

- **Une nouvelle vidéo.** Les vidéos publiées au cours des 6 dernières heures sont annoncées une fois.
- **Le lancement d'un LIVE.** Chaque live est annoncé une fois, avec son titre et son nombre de spectateurs.

Disping vérifie les comptes TikTok à intervalles réguliers au lieu de recevoir les nouveautés instantanément. Les comptes qui ont publié ou streamé récemment sont vérifiés toutes les 1 à 3 minutes, et ceux qui sont inactifs depuis longtemps le sont moins souvent. Une notification peut arriver quelques minutes après la vidéo ou le début du live. Sur les serveurs avec [Premium](/docs/premium), tous les comptes TikTok sont vérifiés environ une fois par minute.

## Filtrage {#filtering}

Dans les paramètres du compte, dépliez **Quoi notifier**. Les options **Vidéos** et **Lives (LIVE)** déterminent ce qui publie une notification. Les deux sont activées par défaut, et au moins une doit le rester.

## Options

- [Créer un événement live](/docs/notifications/advanced#create-live-event) est pris en charge pour les LIVE.
- [Créer un fil](/docs/notifications/advanced#create-thread) est pris en charge.

## Balises {#tags}

TikTok prend en charge les balises communes à toutes les plateformes, ainsi que celles ci-dessous. Voir [Balises des messages](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Balise</th><th>Remplacée par</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>La première ligne de la légende de la vidéo, ou le titre du LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> ou <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> ou <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Le nombre de spectateurs du LIVE au moment de l'annonce, par exemple <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Le nombre de spectateurs abrégé, par exemple <code>1.5k</code></td></tr>
</tbody>
</table>
