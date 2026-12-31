# O painel

O [painel](/dashboard) é onde você configura o Disping. Esta página descreve como ele é organizado.

## Como entrar {#logging-in}

Clique em **Entrar** e autorize com o Discord. O Disping solicita os escopos `identify` e `guilds`, que permitem ler seu perfil do Discord e a lista de servidores em que você está. Ele não lê suas mensagens nem seu endereço de e-mail.

## Lista de servidores {#server-list}

O painel lista os servidores em que o Disping está presente e nos quais você é o dono ou tem a permissão **Gerenciar servidor** ou **Administrador**.

Cada cartão de servidor mostra seu cargo no servidor, quantas contas ele acompanha (ou **Ainda não configurado**), um selo **Premium** se o servidor tiver [Premium](/docs/premium) e, em vermelho, o número de contas **com falha** se alguma não conseguir publicar.

Se você tem uma assinatura Premium, os cartões mostram **Ativar Premium** enquanto você ainda tiver servidores Premium disponíveis. O menu ⋯ tem **Remover Premium** nos servidores em que você o ativou. Mover o Premium para outro servidor libera a vaga. Consulte [Usar o Premium em um servidor](/docs/premium#using-premium-on-a-server).

Seu menu de perfil, no canto superior direito, tem **Gerenciar cobrança** quando você assina com cartão.

- Clique em um servidor para abri-lo. Ele abre na primeira plataforma que tiver contas acompanhadas.
- Clique em **Atualizar lista** para atualizar a lista, por exemplo depois de convidar o Disping ou mudar suas permissões.
- Clique em **Convidar o Disping** para adicionar o Disping a outro servidor. Consulte [Convidar o Disping](/docs/getting-started/invite).

Em telas estreitas, **Atualizar lista** e **Convidar o Disping** aparecem como botões de ícone.

## Página do servidor {#server-page}

A página do servidor tem estas partes:

- **Cabeçalho**: uma seta para voltar à lista de servidores, o seletor de servidores, **Personalizar bot** e **Acompanhar conta**. O seletor lista seus outros servidores e também tem **Convidar o Disping** e **Todos os servidores**.
- **Contas com falha**: se alguma conta não conseguir publicar, uma barra vermelha mostra quantas são e por quê, com um botão que abre a primeira. Consulte [Status da conta](/docs/notifications#account-status).
- **Abas das plataformas**: uma aba por plataforma, com o número de contas acompanhadas. Um ponto vermelho marca as plataformas com contas com falha. O X tem o selo **Beta**; em servidores sem Premium, ao acompanhar uma conta do X aparece o aviso de que o X é exclusivo do Premium durante o beta. No celular, deslize as abas ou toque nas setas das bordas para ver mais plataformas.
- **Lista de contas**: cada linha mostra a conta, o canal em que ela publica, o cargo que menciona e o status. As contas são ordenadas por nome. Use o campo de busca para filtrar a lista; pressione **Esc** ou clique em **×** para limpá-lo.

## Configurações da conta {#account-settings}

Clique em uma conta para abrir as configurações dela. Em uma tela larga, elas abrem em um painel lateral ao lado da lista; no celular, abrem em tela cheia com as abas **Configurações** e **Prévia**.

As configurações são agrupadas em seções:

- **Onde postar**: o canal e o cargo a mencionar. Consulte [Acompanhar uma conta](/docs/notifications#change-the-channel-or-role).
- **Mensagem**: o texto da mensagem. Consulte [Mensagens personalizadas](/docs/notifications/messages).
- **Sobre o que notificar**: tipos de conteúdo (somente YouTube) e filtros de palavras-chave. Consulte [Filtros de palavras-chave](/docs/notifications#keyword-filters).
- **Embed**: o embed abaixo da mensagem. Consulte [Embeds](/docs/notifications/embeds).
- **Avançado**: webhook, crosspost, tópicos e eventos ao vivo. Consulte [Opções avançadas](/docs/notifications/advanced).

**Onde postar** e **Mensagem** ficam sempre abertas. Clique no nome das outras seções para expandi-las ou recolhê-las. Um ponto azul ao lado do nome de uma seção indica alterações não salvas; um ponto vermelho indica um erro, e essa seção abre automaticamente. Passe o cursor sobre o ícone ⓘ ao lado de uma configuração, ou coloque o foco nele, para ver o que ela faz.

Você pode pesquisar nas listas de canais e cargos: abra a lista e digite, ou coloque o foco nela e comece a digitar.

Abaixo das configurações (no celular, na aba **Prévia**), **Prévia no Discord** mostra como a notificação vai ficar, usando dados de exemplo para tags como `{post.title}`. Clique em **Enviar teste** para publicar uma de verdade.

Quando você clica em outra conta com o painel lateral aberto, ele mantém a posição de rolagem e as seções expandidas, para você comparar a mesma configuração entre contas. Fechar o painel redefine isso.

## Selecionar várias contas {#selecting-several-accounts}

Em uma tela larga, use as caixas de seleção da lista de contas. No celular, toque primeiro em **Selecionar**. Com contas selecionadas, aparece uma barra com:

- **Recarregar**: atualiza o nome e o avatar de cada conta a partir da plataforma.
- **Excluir**: para de acompanhar cada conta, após a confirmação.
- **Limpar**: limpa a seleção.

## Alterações não salvas {#unsaved-changes}

Se você alterar as configurações de uma conta ou a [identidade personalizada](/docs/custom-identity) e tentar sair da página, o painel pergunta se deseja descartar as alterações. Clique em **Continuar editando** para ficar ou em **Descartar** para sair sem salvar.
