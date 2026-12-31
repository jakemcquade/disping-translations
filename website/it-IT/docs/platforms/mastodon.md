# Mastodon

Disping pubblica una notifica quando un account Mastodon seguito pubblica o condivide un post.

## Formati accettati {#accepted-formats}

Inserisci l'handle completo, compreso il server, con o senza `@` iniziale, ad esempio `user@mastodon.social`. Puoi anche incollare l'URL del profilo, ad esempio `https://mastodon.social/@user`. Un nome senza server, come `user`, non viene accettato, perché Disping deve sapere su quale server si trova l'account.

## Cosa attiva una notifica {#what-triggers-a-notification}

Un nuovo post o una condivisione. Le risposte non attivano notifiche, e i post più vecchi di 6 ore vengono saltati. Disping controlla gli account Mastodon seguiti uno dopo l'altro, quindi il ritardo dipende da quanti account Mastodon sono seguiti in tutti i server.

## Opzioni {#options}

[Crea thread](/docs/notifications/advanced#create-thread) è supportato. Gli eventi live non sono supportati per Mastodon.

## Tag {#tags}

Mastodon supporta i [tag per tutte le piattaforme](/docs/notifications/messages#tags-for-every-platform).
