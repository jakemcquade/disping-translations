# Opções avançadas

Esta página descreve as opções da seção **Avançado** das configurações de uma conta. Clique em **Avançado** para expandi-la.

Sobre o campo **Webhook**, consulte [Webhooks personalizados](/docs/notifications/webhooks).

## Crosspost

Quando **Crosspost** está ativado, o Disping divulga cada nova notificação, para que os servidores que seguem o canal também a recebam.

- Requer o [Disping Premium](/docs/premium). Se o Premium terminar, o crosspost das notificações é interrompido.
- Disponível apenas quando o canal selecionado é um canal de anúncios. Nos outros canais, a opção fica desativada.
- As notificações enviadas por um [webhook personalizado](/docs/notifications/webhooks) precisam da permissão **Gerenciar mensagens** para serem divulgadas.

## Criar tópico {#create-thread}

Quando **Criar tópico** está ativado, o Disping abre um tópico chamado "Discussion" em cada nova notificação. O tópico é arquivado após 60 minutos sem atividade.

- Disponível para todas as plataformas.
- Funciona em canais de texto e canais de anúncios.
- Requer a permissão **Criar tópicos públicos**. Se o Disping não a tiver, a notificação é publicada mesmo assim, sem tópico.

## Criar evento ao vivo {#create-live-event}

Quando **Criar evento ao vivo** está ativado, o Disping cria um evento agendado do Discord quando a conta entra ao vivo. O evento se chama `[LIVE]` seguido do nome de usuário, leva à live e usa a miniatura dela como imagem. O término é agendado para duas horas depois do início.

- Disponível para YouTube, Twitch, Kick, TikTok e Rumble. No YouTube, os eventos são criados apenas para estreias e vídeos ao vivo. No Rumble, apenas para lives.
- Requer a permissão **Gerenciar eventos**. Se o Disping não a tiver, a notificação é publicada mesmo assim, sem evento.

A opção aparece apenas nas plataformas compatíveis.
