# Twitch

Disping publie une notification quand un streamer Twitch suivi lance un live.

## Formats acceptés {#accepted-formats}

Saisissez le nom d'utilisateur Twitch du streamer, la partie après `twitch.tv/`, avec ou sans `@`.

## Ce qui déclenche une notification {#what-triggers-a-notification}

Le lancement d'un live. Les notifications sont envoyées en temps réel : Twitch prévient Disping dès que le live commence, et Disping le publie aussitôt.

## Pendant le live {#while-the-stream-is-live}

Un live qui vient de commencer affiche souvent 0 spectateur. Au bout d'environ 5 minutes, Disping met à jour la notification une fois avec le nombre de spectateurs, le titre et le jeu actuels.

## À la fin du live {#when-the-stream-ends}

À la fin du live, Disping modifie la notification pour indiquer sa durée et son pic de spectateurs, par exemple « 🔴 Was live for 3h 12m · peak 1.4k viewers ». L'image d'aperçu du live est retirée. La modification ne notifie personne. Disping détecte la fin en quelques minutes.

## Options

- [Créer un fil](/docs/notifications/advanced#create-thread) est pris en charge.
- [Créer un événement live](/docs/notifications/advanced#create-live-event) est pris en charge.

## Balises {#tags}

Twitch prend en charge les balises communes à toutes les plateformes, ainsi que `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` et `{formattedViewers}`. Voir [Balises Twitch et Kick](/docs/notifications/messages#twitch-and-kick).
