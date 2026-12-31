# Embeds

Chaque notification peut inclure un embed sous le message. Cette page décrit les paramètres de l'embed.

## Afficher ou masquer l'embed {#show-or-hide-the-embed}

Dans les paramètres du compte, dépliez **Embed** et activez ou désactivez **Afficher l'embed**. Si l'option est désactivée, Disping publie uniquement le message et les autres paramètres de l'embed sont désactivés.

## Paramètres de l'embed {#embed-settings}

<table>
<thead><tr><th>Paramètre</th><th>Description</th><th>Limite</th></tr></thead>
<tbody>
<tr><td>URL de l'image de l'auteur</td><td>Une petite image à côté du texte de l'auteur. Utilisez <code>{author.avatar}</code> pour l'avatar du compte.</td><td>256 caractères</td></tr>
<tr><td>Nom de l'auteur</td><td>Texte en haut de l'embed. Les balises sont prises en charge.</td><td>256 caractères</td></tr>
<tr><td>Titre de l'embed</td><td>Le titre de l'embed. Il renvoie vers le post. Les balises sont prises en charge.</td><td>256 caractères</td></tr>
<tr><td>Description de l'embed</td><td>Texte sous le titre. Les balises sont prises en charge.</td><td>4096 caractères</td></tr>
<tr><td>URL de la miniature</td><td>Une petite image dans le coin supérieur droit de l'embed. Utilisez <code>{author.avatar}</code> pour l'avatar du compte. Doit commencer par <code>https://</code>.</td><td>512 caractères</td></tr>
<tr><td>Texte du pied de page</td><td>Texte en bas de l'embed. Les balises sont prises en charge. S'il est vide, le nom de la plateforme s'affiche.</td><td>1024 caractères</td></tr>
<tr><td>Afficher l'image de la publication</td><td>Affiche la miniature ou l'image du post en grand dans l'embed. Désactivez cette option pour une notification plus petite.</td><td></td></tr>
<tr><td>Couleur de l'embed</td><td>La couleur de la barre à gauche de l'embed.</td><td>Voir ci-dessous</td></tr>
</tbody>
</table>

Les champs laissés vides ne s'affichent pas. Pour les balises, voir [Messages personnalisés](/docs/notifications/messages#tags).

## Couleurs {#colors}

Cliquez sur l'une des pastilles de couleur : Rouge, Orange, Jaune, Vert, Bleu, Violet, Cramoisi, Marron, Noir, Gris foncé ou Blanc. Pour toute autre couleur, cliquez sur **Personnalisée** et choisissez-en une. La couleur sélectionnée est entourée d'un anneau.

Si aucune couleur n'est sélectionnée, Disping utilise celle de la plateforme : rouge pour YouTube, violet pour Twitch et Mastodon, cramoisi pour TikTok, vert pour Kick et Rumble, bleu pour Bluesky et presque noir (<code>#0F1419</code>) pour X.

**Aperçu dans Discord**, sous les paramètres, montre l'embed avec des données d'exemple pendant que vous le modifiez.

## Ce que vous ne pouvez pas changer {#parts-you-cant-change}

- **Icône du pied de page** : l'icône de la plateforme, à côté du texte du pied de page.
- **Bouton de consultation** : un bouton sous la notification qui ouvre le post.
