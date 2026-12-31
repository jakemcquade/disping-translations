# Kick

O Disping publica uma notificação quando um streamer acompanhado entra ao vivo em Kick.

## Formatos aceitos {#accepted-formats}

Informe o nome do canal, a parte depois de `kick.com/`, com ou sem `@`.

## O que gera uma notificação {#what-triggers-a-notification}

O início de uma live. O Disping verifica os canais do Kick acompanhados um após o outro, então o atraso depende de quantos canais do Kick são acompanhados em todos os servidores.

## Durante a live {#while-the-stream-is-live}

Uma live que acabou de começar costuma mostrar 0 espectadores. Depois de cerca de 5 minutos, o Disping atualiza a notificação uma vez com o número de espectadores, o título e o jogo atuais.

## Quando a live termina {#when-the-stream-ends}

Quando a live termina, o Disping edita a notificação para mostrar a duração e o pico de espectadores, por exemplo "🔴 Was live for 3h 12m · peak 1.4k viewers". A imagem de prévia da live é removida. A edição não notifica ninguém. O Disping percebe o fim em poucos minutos.

## Opções {#options}

- [Criar evento ao vivo](/docs/notifications/advanced#create-live-event) é compatível.
- [Criar tópico](/docs/notifications/advanced#create-thread) é compatível.

## Tags

Kick aceita as tags para todas as plataformas, além de `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` e `{formattedViewers}`. Consulte [Tags da Twitch e do Kick](/docs/notifications/messages#twitch-and-kick).
