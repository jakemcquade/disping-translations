# X (Twitter)

O Disping publica uma notificação quando uma conta do X acompanhada publica um post. O X está em beta e faz parte do [Disping Premium](/docs/premium).

## Disponibilidade {#availability}

Durante o beta, o X está disponível apenas em servidores Premium e Pro, porque o X cobra por cada post que o Disping lê.

- **Premium:** até 12 contas do X por servidor.
- **Pro:** até 25 contas do X por servidor.
- **Teste grátis:** até 3 contas do X por servidor. O limite completo é liberado após o primeiro pagamento.

Se um servidor perder o Premium, as contas do X continuam salvas, mas param de publicar até o Premium voltar.

## Formatos aceitos {#accepted-formats}

Informe o nome de usuário da conta, com ou sem `@`, ou cole um link de perfil, por exemplo `example`, `@example` ou `https://x.com/example`. Links de `twitter.com` também funcionam.

Só é possível acompanhar contas públicas. O Disping não consegue ver os posts de contas protegidas (privadas), então elas não podem ser adicionadas.

## O que gera uma notificação {#what-triggers-a-notification}

Um novo post. Respostas e reposts não geram notificações. O Disping procura novos posts mais ou menos a cada 5 minutos.

## Opções {#options}

Os embeds vêm desativados por padrão no X, então a notificação mostra a prévia de link do próprio Discord, com imagens e vídeos. Ative o embed nas configurações da conta para usar um [embed](/docs/notifications/embeds) personalizado no lugar.

[Criar tópico](/docs/notifications/advanced#create-thread) é compatível. Eventos ao vivo não são compatíveis com X.

## Tags

X aceita as [tags para todas as plataformas](/docs/notifications/messages#tags-for-every-platform).
