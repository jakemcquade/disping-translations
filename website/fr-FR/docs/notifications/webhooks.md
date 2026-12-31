# Webhooks personnalisés

Par défaut, Disping publie les notifications sous sa propre identité. Avec un webhook personnalisé, les notifications d'un compte sont publiées par un webhook Discord, avec le nom et l'avatar du webhook. Ce réglage se fait par compte.

## Créer un webhook dans Discord {#create-a-webhook-in-discord}

1. Dans Discord, ouvrez les paramètres du salon où publier.
2. Allez dans **Intégrations** → **Webhooks** → **Nouveau webhook**.
3. Définissez le nom et l'avatar du webhook. Les notifications les utiliseront.
4. Cliquez sur **Copier l'URL du webhook**.

## Ajouter le webhook à un compte {#add-the-webhook-to-an-account}

1. Dans le tableau de bord, cliquez sur le compte.
2. Dépliez **Avancé** et collez l'URL dans **Webhook**. L'URL est masquée par des points ; cliquez sur l'icône en forme d'œil pour l'afficher.
3. Vérifiez que **Salon** correspond au même salon que le webhook.
4. Cliquez sur **Enregistrer les modifications**.

Pour ne plus utiliser le webhook, videz le champ et enregistrez.

## Conditions requises {#requirements}

- L'URL doit commencer par `https://discord.com/api/webhooks/` et contenir au maximum 250 caractères.
- Ajouter ou changer un webhook nécessite [Disping Premium](/docs/premium).
- Les webhooks ajoutés avant de devenir une fonctionnalité Premium continuent de fonctionner sur les serveurs gratuits et peuvent toujours être supprimés. En changer un pour un autre webhook nécessite Premium.
- Si Premium prend fin, les webhooks déjà configurés continuent de fonctionner.

## Comportement {#behavior}

- Si le salon sélectionné est un fil, le webhook publie dans ce fil.
- Si la publication par le webhook échoue, par exemple parce qu'il a été supprimé, Disping publie la notification dans le salon sélectionné sous sa propre identité.
- Les notifications par webhook conservent le nom et l'avatar du webhook, même si le serveur a une [identité personnalisée](/docs/custom-identity).
- Disping modifie les notifications YouTube avec le même webhook quand les informations d'une vidéo changent ; ne supprimez donc pas le webhook après la publication.
