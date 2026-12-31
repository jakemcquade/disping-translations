# Mastodon

Disping publie une notification quand un compte Mastodon suivi publie ou partage un post.

## Formats acceptés {#accepted-formats}

Saisissez l'identifiant complet, serveur compris, avec ou sans le `@` initial, par exemple `user@mastodon.social`. Vous pouvez aussi coller l'URL du profil, par exemple `https://mastodon.social/@user`. Un nom sans serveur, comme `user`, n'est pas accepté, car Disping doit savoir sur quel serveur se trouve le compte.

## Ce qui déclenche une notification {#what-triggers-a-notification}

Un nouveau post ou un partage. Les réponses ne déclenchent pas de notification, et les posts de plus de 6 heures sont ignorés. Disping vérifie les comptes Mastodon suivis l'un après l'autre, donc le délai dépend du nombre de comptes Mastodon suivis sur l'ensemble des serveurs.

## Options

[Créer un fil](/docs/notifications/advanced#create-thread) est pris en charge. Les événements live ne sont pas pris en charge pour Mastodon.

## Balises {#tags}

Mastodon prend en charge les [balises pour toutes les plateformes](/docs/notifications/messages#tags-for-every-platform).
