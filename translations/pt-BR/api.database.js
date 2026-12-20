module.exports = {
    missing_access: 'O usuário não tem permissão para acessar o servidor.',
    ratelimit:
        'A plataforma está limitando nossas solicitações no momento. Este é um problema interno. Por favor, nos avise.',
    vote_required: 'Você precisa votar no Disping para usar este recurso. Acesse https://disping.xyz/vote para votar.',
    test_cooldown: 'Você já enviou uma mensagem de teste recentemente! Aguarde {cooldown} segundos.',
    internal_error: 'Erro interno do servidor.',
    bad_request: 'Solicitação inválida.',
    user: {
        limit: 'Você atingiu o número máximo de contas para esta rede social. Assine o Disping Premium para adicionar mais.',
        not_found: 'O usuário "{username}" não existe.',
        already_added: 'O usuário "{username}" já foi adicionado.',
        private:
            '@{username} é uma conta privada, então o Disping não consegue ver as publicações. Só contas públicas podem ser acompanhadas.',
    },
    channel: {
        not_found:
            'Canal não encontrado. Verifique se o Disping consegue ver o canal selecionado e enviar mensagens nele.',
        no_channel: 'Nenhum canal ou webhook foi adicionado a esta conta.',
        gone: "Channel was deleted or Disping can't see it",
        missing: 'Missing {permissions} in #{channel}',
        missing_here: 'Missing {permissions} in this channel',
        rejected: 'Discord rejected the message',
    },
    permission: {
        ViewChannel: 'View Channel',
        SendMessages: 'Send Messages',
    },
    test: {
        cooldown: 'Você já enviou uma mensagem de teste recentemente! Aguarde {cooldown} segundos.',
        failed: 'Não foi possível enviar a mensagem de teste. Verifique se o Disping consegue ver o canal selecionado e enviar mensagens nele.',
    },
    session: {
        not_found: 'Sessão não encontrada.',
        expired: 'Sessão não encontrada ou expirada.',
        access_unconfirmed: 'Não foi possível confirmar seu acesso com o Discord. Tente novamente em um minuto.',
        access_denied: 'Você não tem acesso a este servidor.',
    },
    login: {
        invalid_code: 'Código de autorização inválido ou expirado.',
        no_profile: 'O Discord não retornou nenhum perfil. Tente novamente mais tarde.',
        no_username: 'O Discord não retornou o nome de usuário. Tente novamente mais tarde.',
        no_guilds: 'O Discord não retornou os servidores. Tente novamente mais tarde.',
    },
    guild: {
        missing_access: 'Sem acesso ao servidor.',
        bot_missing_access: 'O bot não tem acesso ao servidor.',
        banned: 'Este servidor está banido do serviço.',
        data_not_found: 'Dados do servidor não encontrados.',
        data_failed: 'Não foi possível encontrar ou criar os dados.',
        add_first: 'Adicione o Disping a este servidor primeiro.',
    },
    premium: {
        identity: 'A identidade personalizada exige o Disping Premium.',
        webhook: 'Webhooks personalizados exigem o Disping Premium.',
        crosspost: 'A publicação cruzada exige o Disping Premium.',
        remove_owner_only: 'Só quem ativou o Premium aqui pode removê-lo.',
        x_beta: 'O X está em beta, então por enquanto só servidores Premium podem acompanhar contas do X.',
        x_trial_limit:
            'Testes gratuitos podem acompanhar até {limit} contas do X. Você terá todas as 12 assim que o primeiro pagamento for confirmado.',
        slot_banned: 'Este servidor não pode usar o Disping.',
        slot_yours: 'Você já ativou o Premium neste servidor.',
        slot_taken: 'Este servidor já tem Premium.',
        slot_full: 'Todos os seus {slots} servidores Premium estão em uso. Remova o Premium de um deles primeiro.',
        slot_none: 'Você ainda não tem o Disping Premium.',
        discord_unreachable:
            'Não foi possível falar com o Discord para verificar as assinaturas deste servidor. Tente novamente em um minuto.',
    },
    billing: {
        card_unavailable:
            'Pagamentos com cartão ainda não estão disponíveis. Por enquanto, você pode assinar pelo Discord.',
        plan_unavailable: 'Este plano ainda não está disponível.',
        already_subscribed:
            'Você já tem uma assinatura. Altere ou gerencie seu plano em "Gerenciar cobrança" no seu painel.',
        checkout_failed: 'Não foi possível iniciar o pagamento. Tente novamente em um minuto.',
        no_card_billing: 'Nenhuma cobrança por cartão encontrada para esta conta.',
        portal_failed: 'Não foi possível abrir a cobrança. Tente novamente em um minuto.',
        cancel_before_delete: 'Cancele sua assinatura Premium em "Gerenciar cobrança" antes de excluir seus dados.',
    },
    identity: {
        ratelimit_retry: 'O Discord está limitando esta alteração. Tente novamente em {seconds} segundos.',
        ratelimit: 'O Discord está limitando esta alteração. Tente novamente mais tarde.',
        too_fast: 'Você está alterando isso rápido demais. Tente novamente em alguns segundos.',
        rejected: 'O Discord recusou a alteração. Tente novamente.',
    },
};
