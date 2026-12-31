# Rumble

O Disping publica uma notificação quando um canal do Rumble acompanhado envia um vídeo ou entra ao vivo.

## Formatos aceitos {#accepted-formats}

Informe o nome do canal, com ou sem `@`, ou cole o URL do canal, por exemplo `rumble.com/c/example` ou `rumble.com/user/example`.

## O que gera uma notificação {#what-triggers-a-notification}

Um novo vídeo ou uma live. Vídeos com mais de 6 horas não geram notificações. O Disping verifica os canais do Rumble acompanhados um após o outro, então o atraso depende de quantos canais do Rumble são acompanhados em todos os servidores.

## Opções {#options}

- [Criar evento ao vivo](/docs/notifications/advanced#create-live-event) é compatível com lives.
- [Criar tópico](/docs/notifications/advanced#create-thread) é compatível.

## Tags

O Rumble aceita as [tags para todas as plataformas](/docs/notifications/messages#tags-for-every-platform), além de `{title}`. Consulte [Tags do Rumble](/docs/notifications/messages#rumble).
