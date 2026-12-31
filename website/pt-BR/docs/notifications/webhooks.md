# Webhooks personalizados

Por padrão, o Disping publica as notificações com a própria identidade. Com um webhook personalizado, as notificações de uma conta são publicadas por um webhook do Discord, com o nome e o avatar do webhook. Isso é definido por conta.

## Criar um webhook no Discord {#create-a-webhook-in-discord}

1. No Discord, abra as configurações do canal onde publicar.
2. Vá em **Integrações** → **Webhooks** → **Novo webhook**.
3. Defina o nome e o avatar do webhook. As notificações vão usá-los.
4. Clique em **Copiar URL do webhook**.

## Adicionar o webhook a uma conta {#add-the-webhook-to-an-account}

1. No painel, clique na conta.
2. Expanda **Avançado** e cole o URL em **Webhook**. O URL fica oculto por pontos; clique no ícone de olho para mostrá-lo.
3. Confira se **Canal** está definido como o mesmo canal do webhook.
4. Clique em **Salvar alterações**.

Para parar de usar o webhook, limpe o campo e salve.

## Requisitos {#requirements}

- O URL deve começar com `https://discord.com/api/webhooks/` e ter no máximo 250 caracteres.
- Adicionar ou trocar um webhook requer o [Disping Premium](/docs/premium).
- Os webhooks adicionados antes de virarem um recurso Premium continuam funcionando em servidores gratuitos e ainda podem ser removidos. Trocar um deles por outro webhook requer o Premium.
- Se o Premium terminar, os webhooks já configurados continuam funcionando.

## Comportamento {#behavior}

- Se o canal selecionado for um tópico, o webhook publica nesse tópico.
- Se a publicação pelo webhook falhar, por exemplo porque ele foi excluído, o Disping publica a notificação no canal selecionado com a própria identidade.
- As notificações por webhook mantêm o nome e o avatar do webhook mesmo quando o servidor tem uma [identidade personalizada](/docs/custom-identity).
- O Disping edita as notificações do YouTube pelo mesmo webhook quando os dados de um vídeo mudam, então não exclua o webhook depois da publicação.
