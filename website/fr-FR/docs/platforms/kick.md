# Kick

Disping publie une notification quand un streamer Kick suivi lance un live.

## Formats acceptés {#accepted-formats}

Saisissez le nom de la chaîne, la partie après `kick.com/`, avec ou sans `@`.

## Ce qui déclenche une notification {#what-triggers-a-notification}

Le lancement d'un live. Disping vérifie les chaînes Kick suivies l'une après l'autre, donc le délai dépend du nombre de chaînes Kick suivies sur l'ensemble des serveurs.

## Pendant le live {#while-the-stream-is-live}

Un live qui vient de commencer affiche souvent 0 spectateur. Au bout d'environ 5 minutes, Disping met à jour la notification une fois avec le nombre de spectateurs, le titre et le jeu actuels.

## À la fin du live {#when-the-stream-ends}

À la fin du live, Disping modifie la notification pour indiquer sa durée et son pic de spectateurs, par exemple « 🔴 Was live for 3h 12m · peak 1.4k viewers ». L'image d'aperçu du live est retirée. La modification ne notifie personne. Disping détecte la fin en quelques minutes.

## Options

- [Créer un événement live](/docs/notifications/advanced#create-live-event) est pris en charge.
- [Créer un fil](/docs/notifications/advanced#create-thread) est pris en charge.

## Balises {#tags}

Kick prend en charge les balises communes à toutes les plateformes, ainsi que `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` et `{formattedViewers}`. Voir [Balises Twitch et Kick](/docs/notifications/messages#twitch-and-kick).
