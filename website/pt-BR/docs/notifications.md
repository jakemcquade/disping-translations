# Acompanhar uma conta

Esta página explica como acompanhar uma conta, mudar para onde vão as notificações, testá-las e parar de acompanhar.

## Acompanhar uma conta {#track-an-account}

1. Abra seu servidor no [painel](/dashboard).
2. Selecione a aba da plataforma, por exemplo **YouTube**.
3. Clique em **Acompanhar conta** (no celular: **Acompanhar**).
4. Em **Nome de usuário**, informe a conta. Cada [página de plataforma](/docs/platforms/youtube) lista os formatos aceitos.
5. Em **Canal**, selecione o canal onde publicar as notificações. Você pode digitar para pesquisar na lista.
6. Clique em **Enviar**.

O Disping procura a conta na plataforma. Se não a encontrar, a janela mostra um erro e nada é salvo.

Os canais em que o Disping não tem **Ver canal** ou **Enviar mensagens** aparecem marcados na lista de canais. Consulte [Convidar o Disping](/docs/getting-started/invite#channel-permissions).

## Limites {#limits}

Um servidor pode acompanhar até **12 contas por plataforma** de graça, **64** com o [Disping Premium](/docs/premium) ou **200** com o Pro. As contas adicionadas antes da mudança do limite continuam funcionando; você só não pode adicionar outras nessa plataforma até ficar abaixo de 12.

O X tem limites próprios durante o beta: é exclusivo do Premium, com até **12** contas no Premium, **25** no Pro e **3** durante o teste grátis. Consulte [X (Twitter)](/docs/platforms/x#availability).

## Mudar o canal ou o cargo {#change-the-channel-or-role}

1. Clique na conta na lista de contas.
2. Em **Onde postar**, selecione um novo **Canal** e, se quiser, um **Cargo** para mencionar. Você pode pesquisar nas duas listas digitando.
3. Clique em **Salvar alterações** (no celular: **Salvar**).

O cargo é inserido onde a mensagem contém `{role}`. A mensagem padrão de todas as plataformas começa com `{role}`. Se o cargo selecionado for o cargo `@everyone` do servidor, a notificação menciona `@everyone`.

Os cargos que o Disping não pode mencionar aparecem marcados com "Permissões ausentes". Para mencioná-los, ative "Permitir que qualquer pessoa @mencione este cargo" no cargo ou dê ao Disping a permissão **Mencionar @everyone, @here e todos os cargos**.

## Filtros de palavras-chave {#keyword-filters}

Expanda **Sobre o que notificar** para limitar quais posts geram uma notificação:

- **Notificar só se mencionar**: o Disping só publica quando o post menciona pelo menos uma dessas palavras-chave.
- **Ignorar se mencionar**: o Disping ignora qualquer post que mencione uma dessas palavras-chave, mesmo que também corresponda a uma palavra-chave acima.

Separe as palavras-chave com vírgulas. O Disping verifica o título e a descrição do post e não diferencia maiúsculas de minúsculas. Deixe os dois campos vazios para receber uma notificação de cada post. As mensagens de teste ignoram os filtros de palavras-chave.

## Enviar uma mensagem de teste {#send-a-test-message}

Nas configurações da conta, clique em **Enviar teste**. O Disping publica uma notificação de teste no canal selecionado.

- O teste usa o post ou a live mais recente da conta, quando houver, ou um post de exemplo.
- As mensagens de teste não notificam ninguém, mesmo que a mensagem contenha um cargo, `@everyone` ou `@here`.
- Para enviar um teste, você precisa ter [votado no Disping no top.gg](/vote) nas últimas 12 horas, a menos que o servidor tenha [Premium](/docs/premium).
- Você pode enviar um teste a cada 15 segundos.

Salve as alterações antes de testar. O teste usa as configurações salvas, não as alterações não salvas.

## Status da conta {#account-status}

A lista de contas mostra cada conta como **Ativo**, **Pausado** ou **Sem postar**. O Disping não publica notificações de contas pausadas.

**Sem postar** significa que a última notificação da conta não pôde ser enviada. Passe o cursor sobre o status para ver o motivo, por exemplo "Missing Send Messages in #alerts" ou "Channel was deleted or Disping can't see it". O painel de configurações da conta mostra o motivo completo. Corrija o problema e clique em **Salvar alterações**: ao salvar, o canal é verificado de novo e o aviso some.

Passar o cursor sobre **Ativo** mostra quando o Disping publicou pela última vez para a conta.

Quando alguma conta de um servidor está com o status **Sem postar**, a página do servidor mostra uma barra vermelha acima das abas das plataformas com o número de contas com falha e o motivo. O botão dela abre a primeira conta com falha. As abas das plataformas afetadas têm um ponto vermelho, e o cartão do servidor na lista mostra a quantidade de contas com falha.

## Recarregar uma conta {#reload-an-account}

Recarregar atualiza o nome de exibição e o avatar da conta a partir da plataforma. Selecione uma ou mais contas e clique em **Recarregar** na barra de seleção. Consulte [Selecionar várias contas](/docs/getting-started/dashboard#selecting-several-accounts).

## Parar de acompanhar {#stop-tracking}

- Uma conta: abra as configurações dela, clique em **Excluir** e depois em **Parar de acompanhar**.
- Várias contas: selecione-as, clique em **Excluir** na barra de seleção e depois em **Parar de acompanhar**.

Essa ação não pode ser desfeita. Para voltar a acompanhar a conta, adicione-a de novo.
