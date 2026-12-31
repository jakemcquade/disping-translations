# YouTube

O Disping publica uma notificação quando um canal do YouTube acompanhado envia um vídeo ou Short, inicia uma estreia ou entra ao vivo. Você pode escolher sobre quais deles ser notificado.

## Formatos aceitos {#accepted-formats}

Informe um destes em **Nome de usuário**:

- O identificador do canal, com ou sem `@`, por exemplo `@example`
- O ID do canal, que começa com `UC`
- O nome de um URL personalizado antigo, a parte depois de `youtube.com/c/`

## O que gera uma notificação {#what-triggers-a-notification}

- Um novo vídeo ou Short.
- Uma estreia ou vídeo ao vivo. Nesse caso, a mensagem padrão diz "is premiering" em vez de "just posted". Por padrão, isso acontece no momento do agendamento. Consulte [Lives agendadas e estreias](/docs/platforms/youtube#scheduled-streams-and-premieres).

Você pode desativar cada um deles em [Filtragem](/docs/platforms/youtube#filtering).

As notificações são enviadas em tempo real: o YouTube avisa o Disping de cada novo vídeo assim que ele é publicado, e o Disping o publica na hora. Apenas vídeos publicados nas últimas 6 horas geram uma notificação.

Se o YouTube enviar uma atualização de um vídeo que já tem notificação, por exemplo após uma mudança de título, o Disping edita a notificação existente em vez de publicar outra. As notificações de vídeos excluídos não são editadas.

## Filtragem {#filtering}

Nas configurações da conta, expanda **Sobre o que notificar**. As opções **Vídeos**, **Lives** e **Shorts** definem quais envios publicam uma notificação. As três vêm ativadas por padrão, e pelo menos uma deve continuar ativada.

<table>
<thead><tr><th>Configuração</th><th>Inclui</th></tr></thead>
<tbody>
<tr><td>Vídeos</td><td>Vídeos comuns e estreias.</td></tr>
<tr><td>Lives</td><td>Lives, inclusive as agendadas. A gravação de uma live encerrada conta como live, então não gera uma segunda notificação.</td></tr>
<tr><td>Shorts</td><td>Vídeos publicados como YouTube Shorts.</td></tr>
</tbody>
</table>

Por exemplo, desative **Shorts** para receber apenas vídeos e lives, ou desative **Vídeos** e **Shorts** para receber apenas lives. Se o Disping não conseguir identificar se um envio é um Short, ele o trata como um vídeo comum.

## Lives agendadas e estreias {#scheduled-streams-and-premieres}

Por padrão, o Disping publica uma live agendada ou estreia assim que o criador a agenda. Para publicar quando ela começar, ative **Esperar começar** em **Sobre o que notificar**.

Com essa configuração ativada, o Disping começa a verificar 10 minutos antes do horário agendado e publica poucos minutos depois que a live começa. Se a live for cancelada ou não tiver começado 12 horas depois do horário agendado, nenhuma notificação é publicada.

## Opções {#options}

- [Criar tópico](/docs/notifications/advanced#create-thread) é compatível.
- [Criar evento ao vivo](/docs/notifications/advanced#create-live-event) é compatível com estreias e vídeos ao vivo.

## Tags

O YouTube aceita as tags para todas as plataformas, além de `{title}`, `{postType}` e `{postTypeWithGrammar}`. Consulte [Tags do YouTube](/docs/notifications/messages#youtube).
