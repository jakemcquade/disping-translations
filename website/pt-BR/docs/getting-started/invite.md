# Convidar o Disping

Esta página explica como adicionar o Disping a um servidor do Discord e quais permissões ele usa.

## Como convidar {#invite-steps}

Você precisa da permissão **Gerenciar servidor** no servidor.

1. Abra o [painel](/dashboard) e entre com o Discord.
2. Clique em **Convidar o Disping**.
3. Na janela do Discord, escolha o servidor e clique em **Continuar**.
4. Revise as permissões e clique em **Autorizar**.
5. De volta ao painel, clique em **Atualizar lista** se o servidor ainda não aparecer.

Na página de um servidor, você também pode abrir o seletor de servidores e escolher **Convidar o Disping**. O processo é o mesmo.

## Permissões solicitadas {#permissions-requested}

O link de convite solicita estas permissões para o cargo do Disping.

<table>
<thead><tr><th>Permissão</th><th>Usada para</th></tr></thead>
<tbody>
<tr><td>Ver canais</td><td>Ver o canal onde a notificação é publicada. Obrigatória.</td></tr>
<tr><td>Enviar mensagens</td><td>Publicar notificações. Obrigatória.</td></tr>
<tr><td>Enviar mensagens em tópicos</td><td>Publicar notificações em tópicos e posts de fórum.</td></tr>
<tr><td>Inserir links</td><td>Mostrar o embed anexado a cada notificação.</td></tr>
<tr><td>Usar emojis externos</td><td>Mostrar os emojis do Disping em mensagens e botões.</td></tr>
<tr><td>Mencionar @everyone, @here e todos os cargos</td><td>Mencionar <code>@everyone</code>, <code>@here</code> ou um cargo que não esteja com "Permitir que qualquer pessoa @mencione este cargo" ativado.</td></tr>
<tr><td>Criar tópicos públicos</td><td><a href="/docs/notifications/advanced#create-thread">Criar tópico</a>.</td></tr>
<tr><td>Gerenciar eventos</td><td><a href="/docs/notifications/advanced#create-live-event">Criar evento ao vivo</a>.</td></tr>
<tr><td>Alterar apelido</td><td>Aplicar um <a href="/docs/custom-identity">nome personalizado</a>.</td></tr>
<tr><td>Anexar arquivos</td><td>Incluída no link de convite.</td></tr>
</tbody>
</table>

Para fazer crosspost de notificações enviadas por um [webhook personalizado](/docs/notifications/webhooks), dê também ao cargo do Disping a permissão **Gerenciar mensagens** nesse canal de anúncios.

Se o Disping foi adicionado ao seu servidor antes de essas permissões fazerem parte do link de convite, o cargo dele pode não ter algumas delas. Conceda-as ao cargo do Disping em **Configurações do servidor** → **Cargos** ou convide o Disping de novo pelo painel para atualizá-las.

## Permissões do canal {#channel-permissions}

As permissões específicas do canal são aplicadas depois das do cargo. Se um canal negar **Ver canal** ou **Enviar mensagens** ao Disping, ele não poderá publicar ali, mesmo que o cargo permita. O painel marca esses canais com "Permissões ausentes: Ver canal" ou "Permissões ausentes: Enviar mensagens".

Se as permissões mudarem depois da configuração, consulte [Solução de problemas](/docs/troubleshooting).
