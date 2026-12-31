# Messages personnalisés

Chaque compte suivi a son propre message de notification. Cette page explique comment le modifier et répertorie les balises que vous pouvez utiliser.

## Modifier le message {#edit-the-message}

1. Cliquez sur le compte dans la liste des comptes.
2. Modifiez le texte dans la section **Message**.
3. Cliquez sur **Enregistrer les modifications**.

Le message doit contenir entre **5 et 1500 caractères**. Une fois les balises remplacées, les messages de plus de 2000 caractères, la limite de Discord, sont raccourcis. L'aperçu sous les paramètres se met à jour pendant que vous tapez.

## Messages par défaut {#default-messages}

Si vous ne modifiez pas le message, Disping utilise celui par défaut de la plateforme :

<table>
<thead><tr><th>Plateforme</th><th>Message par défaut</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code> suivi de <code>{post.link}</code> sur une nouvelle ligne</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code> suivi de <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code> suivi de <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code> suivi de <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code> suivi de <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code> suivi de <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code> suivi de <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code> suivi de <code>{post.link}</code></td></tr>
</tbody>
</table>

## Mise en forme {#formatting}

Le message est publié comme un message Discord normal, donc le Markdown de Discord s'applique : `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` et les liens.

Pendant que vous tapez dans le champ du message, ces caractères ouvrent des suggestions à côté du curseur :

- `@` au début d'un mot suggère des rôles. Tapez une partie du nom d'un rôle pour affiner la liste. En sélectionner un insère une mention du rôle.
- `#` au début d'un mot suggère des salons. En sélectionner un insère une mention du salon.
- `{` suggère des balises, même juste après un autre texte, par exemple `**{`.

Utilisez **↑** et **↓** pour parcourir les suggestions, **Entrée** ou **Tab** pour en insérer une et **Échap** pour fermer la liste. Vous pouvez aussi cliquer sur une suggestion.

**Aperçu dans Discord**, sous les paramètres, montre à quoi ressemblera le message, chaque balise étant remplacée par des données d'exemple.

## Balises {#tags}

Les balises sont des espaces réservés entre accolades. À l'envoi d'une notification, Disping remplace chaque balise par sa valeur. Les balises qui n'existent pas pour la plateforme restent telles quelles dans le message.

Les balises fonctionnent aussi dans le texte de l'auteur, le titre et la description de l'embed. Voir [Embeds](/docs/notifications/embeds).

### Balises pour toutes les plateformes {#tags-for-every-platform}

<table>
<thead><tr><th>Balise</th><th>Remplacée par</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>Une mention du rôle sélectionné pour le compte, ou rien si aucun rôle n'est sélectionné</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>Le nom d'utilisateur du compte</td></tr>
<tr><td><code>{author.username}</code></td><td>Le nom d'utilisateur du compte</td></tr>
<tr><td><code>{author.name}</code></td><td>Le nom affiché du compte, ou son nom d'utilisateur s'il n'en a pas</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>Le nom affiché suivi du nom d'utilisateur, par exemple <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>L'URL de l'avatar du compte</td></tr>
<tr><td><code>{post.title}</code></td><td>Le titre du post, de la vidéo ou du live</td></tr>
<tr><td><code>{post.description}</code></td><td>La description du post, de la vidéo ou du live</td></tr>
<tr><td><code>{post.link}</code></td><td>Le lien vers le post, la vidéo ou le live</td></tr>
<tr><td><code>{link}</code></td><td>Identique à <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Balise</th><th>Remplacée par</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Le titre de la vidéo</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> pour une première ou une vidéo en direct, <code>post</code> sinon</td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> pour une première ou une vidéo en direct, <code>just posted</code> sinon</td></tr>
</tbody>
</table>

### Twitch et Kick {#twitch-and-kick}

<table>
<thead><tr><th>Balise</th><th>Remplacée par</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Le titre du live</td></tr>
<tr><td><code>{game}</code></td><td>La catégorie du live, ou <code>Just Chatting</code> si aucune n'est définie</td></tr>
<tr><td><code>{category}</code></td><td>Identique à <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code> suivi de la catégorie, ou <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>Identique à <code>{formattedCategory}</code>, avec la catégorie en gras</td></tr>
<tr><td><code>{viewers}</code></td><td>Le nombre de spectateurs, par exemple <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Le nombre de spectateurs abrégé, par exemple <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Balise</th><th>Remplacée par</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>La première ligne de la légende de la vidéo, ou le titre du LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> ou <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> ou <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Le nombre de spectateurs du LIVE, par exemple <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Le nombre de spectateurs abrégé, par exemple <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X n'a pas d'autres balises que celles communes à toutes les plateformes.

### Bluesky

Bluesky n'a pas d'autres balises que celles communes à toutes les plateformes.

### Rumble

<table>
<thead><tr><th>Balise</th><th>Remplacée par</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Le titre de la vidéo ou du live</td></tr>
</tbody>
</table>

### Mastodon

Mastodon n'a pas d'autres balises que celles communes à toutes les plateformes.
