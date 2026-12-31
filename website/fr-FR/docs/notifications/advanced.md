# Options avancées

Cette page décrit les options de la section **Avancé** des paramètres d'un compte. Cliquez sur **Avancé** pour la déplier.

Pour le champ **Webhook**, voir [Webhooks personnalisés](/docs/notifications/webhooks).

## Crosspost

Quand **Crosspost** est activé, Disping diffuse chaque nouvelle notification afin que les serveurs qui suivent le salon la reçoivent aussi.

- Nécessite [Disping Premium](/docs/premium). Si Premium prend fin, les notifications ne sont plus crosspostées.
- Disponible uniquement si le salon sélectionné est un salon d'annonces. L'option est désactivée pour les autres salons.
- Les notifications envoyées par un [webhook personnalisé](/docs/notifications/webhooks) ont besoin de la permission **Gérer les messages** pour être diffusées.

## Créer un fil {#create-thread}

Quand **Créer un fil** est activé, Disping ouvre un fil nommé « Discussion » sur chaque nouvelle notification. Le fil est archivé après 60 minutes sans activité.

- Disponible pour toutes les plateformes.
- Fonctionne dans les salons textuels et les salons d'annonces.
- Nécessite la permission **Créer des fils publics**. Si Disping ne l'a pas, la notification est quand même publiée, sans fil.

## Créer un événement live {#create-live-event}

Quand **Créer un événement live** est activé, Disping crée un événement programmé Discord quand le compte lance un live. L'événement s'appelle `[LIVE]` suivi du nom d'utilisateur, renvoie vers le live et utilise sa miniature comme image. Sa fin est prévue deux heures après son début.

- Disponible pour YouTube, Twitch, Kick, TikTok et Rumble. Sur YouTube, des événements ne sont créés que pour les premières et les vidéos en direct. Sur Rumble, uniquement pour les lives.
- Nécessite la permission **Gérer les événements**. Si Disping ne l'a pas, la notification est quand même publiée, sans événement.

L'option n'apparaît que sur les plateformes compatibles.
