# Mastodon

O Disping publica uma notificação quando uma conta do Mastodon acompanhada publica ou compartilha um post.

## Formatos aceitos {#accepted-formats}

Informe o identificador completo, incluindo o servidor, com ou sem o `@` inicial, por exemplo `user@mastodon.social`. Você também pode colar o URL do perfil, por exemplo `https://mastodon.social/@user`. Um nome sem servidor, como `user`, não é aceito, porque o Disping precisa saber em qual servidor a conta está.

## O que gera uma notificação {#what-triggers-a-notification}

Um novo post ou compartilhamento. Respostas não geram notificações, e posts com mais de 6 horas são ignorados. O Disping verifica as contas do Mastodon acompanhadas uma após a outra, então o atraso depende de quantas contas do Mastodon são acompanhadas em todos os servidores.

## Opções {#options}

[Criar tópico](/docs/notifications/advanced#create-thread) é compatível. Eventos ao vivo não são compatíveis com Mastodon.

## Tags

Mastodon aceita as [tags para todas as plataformas](/docs/notifications/messages#tags-for-every-platform).
