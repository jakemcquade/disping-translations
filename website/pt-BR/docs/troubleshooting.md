# Solução de problemas

Esta página lista problemas comuns, suas causas e como resolvê-los. Se o Disping parecer fora do ar para todos, confira a [página de status](/status).

## As notificações não chegam {#notifications-dont-arrive}

Verifique o seguinte, em ordem:

1. **A conta está ativa.** Contas pausadas não publicam notificações. Consulte [Status da conta](/docs/notifications#account-status).
2. **O Disping pode publicar no canal.** Se a conta mostrar **Sem postar**, passe o cursor sobre o status para ver o motivo. Nas configurações da conta, o canal não deve mostrar "Permissões ausentes: Ver canal" nem "Permissões ausentes: Enviar mensagens". Corrija as permissões do canal para o Disping. Consulte [Permissões do canal](/docs/getting-started/invite#channel-permissions).
3. **O canal ainda existe.** Se ele foi excluído, selecione um novo e salve.
4. **O post é recente.** Vídeos do YouTube e do Rumble e posts do Mastodon com mais de 6 horas não geram notificações.
5. **A plataforma é verificada em fila.** TikTok, Kick, Rumble e Mastodon são verificados uma conta ou canal por vez, então as notificações podem atrasar. Em servidores [Premium](/docs/premium), a verificação acontece mais ou menos uma vez por minuto. Consulte as [páginas das plataformas](/docs/platforms/youtube).
6. **Nenhum filtro de palavras-chave está ignorando o post.** Confira os [filtros de palavras-chave](/docs/notifications#keyword-filters) da conta.
7. **Um teste funciona.** Clique em **Enviar teste**. Se o teste chegar mas as notificações reais não, o problema provavelmente está na plataforma. Pergunte no [servidor de suporte](/support).

## O cargo não é mencionado {#the-role-isnt-mentioned}

- A mensagem deve conter `{role}`. As mensagens padrão contêm.
- O cargo precisa ser mencionável: ative "Permitir que qualquer pessoa @mencione este cargo" no cargo ou dê ao Disping a permissão **Mencionar @everyone, @here e todos os cargos**. O painel marca os cargos que o Disping não pode mencionar com "Permissões ausentes".
- As mensagens de teste nunca notificam ninguém. Verifique com uma notificação real.

## O tópico, evento ou crosspost não é criado {#the-thread-event-or-crosspost-isnt-created}

- Os tópicos precisam da permissão **Criar tópicos públicos** e de um canal de texto ou de anúncios.
- Os eventos ao vivo precisam da permissão **Gerenciar eventos**. Eles são compatíveis com estreias e vídeos ao vivo do YouTube e com lives da Twitch, do Kick e do Rumble.
- O crosspost precisa de um canal de anúncios. Para notificações enviadas por um webhook personalizado, também é preciso **Gerenciar mensagens**.

Consulte [Opções avançadas](/docs/notifications/advanced).

## O nome personalizado não é aplicado {#the-custom-name-isnt-applied}

O Disping precisa da permissão **Alterar apelido**. Se ela faltar, a página "Personalizar bot" mostra um aviso com o botão **Corrigir permissão**. O avatar e a bio são aplicados sem essa permissão. Consulte [Identidade personalizada](/docs/custom-identity).

## As notificações usam o nome ou avatar errado {#notifications-use-the-wrong-name-or-avatar}

- Se a conta tiver um [webhook personalizado](/docs/notifications/webhooks), as notificações usam o nome e o avatar do webhook, não os do Disping nem os da identidade personalizada.
- Se o webhook foi excluído, as notificações são publicadas como Disping. Cole o URL de um novo webhook ou limpe o campo.

## Um servidor não aparece no painel {#a-server-doesnt-appear-in-the-dashboard}

- Você precisa ser o dono ou ter **Gerenciar servidor** ou **Administrador** nesse servidor.
- O Disping precisa estar no servidor. Consulte [Convidar o Disping](/docs/getting-started/invite).
- Clique em **Atualizar lista** na lista de servidores para atualizá-la.

## O envio de teste não funciona {#send-test-doesnt-work}

- Para enviar um teste, você precisa ter [votado no Disping no top.gg](/vote) nas últimas 12 horas, a menos que o servidor tenha [Premium](/docs/premium).
- Você pode enviar um teste a cada 15 segundos.
- A conta precisa ter um canal salvo.

## Não é possível adicionar uma conta {#adding-an-account-fails}

- Confira o formato na [página da plataforma](/docs/platforms/youtube).
- A plataforma pode ter atingido o limite de contas: 12 por plataforma, 64 com o [Premium](/docs/premium) ou 200 com o Pro.
- O X é exclusivo do Premium durante o beta, com até 12 contas no Premium, 25 no Pro e 3 durante o teste grátis. Consulte [X (Twitter)](/docs/platforms/x#availability).
