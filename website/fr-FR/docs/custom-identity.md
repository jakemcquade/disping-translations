# Identité personnalisée

Nécessite Disping Premium.

Une identité personnalisée donne à Disping son propre nom, son avatar et sa bio sur un serveur. Tous les messages que Disping publie sur ce serveur l'utilisent, y compris les notifications.

## Configurer une identité personnalisée {#set-up-a-custom-identity}

1. Ouvrez le serveur dans le [tableau de bord](/dashboard).
2. Cliquez sur **Personnaliser le bot** dans l'en-tête.
3. Sous **Avatar**, cliquez sur **Importer** ou déposez une image sur l'avatar, ou cliquez sur **Utiliser l'icône du serveur**.
4. Dans la fenêtre **Recadrer l'avatar**, faites glisser l'image pour la positionner et utilisez **Zoom** pour la redimensionner. Cliquez sur **Appliquer**.
5. Remplissez **Nom** et, si vous le souhaitez, **Bio**.
6. Vérifiez l'aperçu dans les onglets **Message** et **Profil**.
7. Cliquez sur **Enregistrer les modifications**.

La modification est visible dans Discord en quelques secondes.

## Conditions et limites {#requirements-and-limits}

<table>
<thead><tr><th>Champ</th><th>Limite</th></tr></thead>
<tbody>
<tr><td>Avatar</td><td>PNG, JPEG, WebP ou GIF, jusqu'à 8 Mo. Disping la recadre en carré et la compresse. Pour les GIF, la première image est utilisée.</td></tr>
<tr><td>Nom</td><td>Jusqu'à 32 caractères. Les noms contenant « discord », « clyde », « system », « @everyone » ou « @here », ou composés uniquement de caractères vides, ne sont pas autorisés.</td></tr>
<tr><td>Bio</td><td>Jusqu'à 190 caractères.</td></tr>
</tbody>
</table>

- Sans Premium, la page permet quand même d'essayer une identité et de voir l'aperçu. Le bouton d'enregistrement affiche **Débloquer avec Premium** et ouvre la page d'achat. Si vous pouvez encore commencer un essai gratuit, il affiche **Essai gratuit de 14 jours** et ouvre directement le paiement.
- Un nom personnalisé nécessite la permission **Changer le pseudo**. Si elle manque, la page affiche un avertissement avec le bouton **Corriger la permission**. L'avatar et la bio peuvent être enregistrés sans elle.
- Les modifications peuvent être enregistrées une fois toutes les 30 secondes.

## Réinitialiser ou supprimer l'identité {#reset-or-remove-the-identity}

- **Rétablir par défaut**, sous l'avatar, efface l'avatar personnalisé. Laisser **Nom** ou **Bio** vide utilise le nom par défaut ou aucune bio. Enregistrez pour appliquer.
- **Réinitialiser**, en bas de page, abandonne les modifications non enregistrées.
- **Supprimer l'identité** rend à Disping son nom, son avatar et sa bio par défaut et supprime l'identité enregistrée.

## Remarques {#notes}

- Les notifications envoyées par un [webhook personnalisé](/docs/notifications/webhooks) conservent le nom et l'avatar du webhook.
- Si Premium prend fin, Disping reprend son apparence par défaut. L'identité reste enregistrée et s'applique à nouveau quand Premium est renouvelé. Voir [Quand Premium prend fin](/docs/premium#when-premium-ends).
