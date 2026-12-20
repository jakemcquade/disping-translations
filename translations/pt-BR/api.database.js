module.exports = {
    missing_access: "O usuário não tem permissão para acessar o servidor.",
    ratelimit: "A plataforma está limitando nossas solicitações no momento. Este é um problema interno. Por favor, nos avise.",
    vote_required: "Você precisa votar no Disping para usar este recurso. Acesse https://disping.xyz/vote para votar.",
    test_cooldown: "Você já enviou uma mensagem de teste recentemente! Aguarde {cooldown} segundos.",
    internal_error: "Erro interno do servidor.",
    bad_request: "Solicitação inválida.",
    user: {
        limit: "Você atingiu o número máximo de contas para esta rede social. Assine o Disping Premium para adicionar mais.",
        not_found: "O usuário \"{username}\" não existe.",
        already_added: "O usuário \"{username}\" já foi adicionado.",
        private: "@{username} é uma conta privada, então o Disping não consegue ver as publicações. Só contas públicas podem ser acompanhadas."
    },
    channel: {
        not_found: "Canal não encontrado. Verifique se o Disping consegue ver o canal selecionado e enviar mensagens nele.",
        no_channel: "Nenhum canal ou webhook foi adicionado a esta conta.",
        gone: "O canal foi excluído ou o Disping não consegue vê-lo",
        missing: "Falta a permissão {permissions} em #{channel}",
        missing_here: "Falta a permissão {permissions} neste canal",
        rejected: "O Discord recusou a mensagem"
    },
    permission: {
        ViewChannel: "Ver canal",
        SendMessages: "Enviar mensagens"
    },
    test: {
        cooldown: "Você já enviou uma mensagem de teste recentemente! Aguarde {cooldown} segundos.",
        failed: "Não foi possível enviar a mensagem de teste. Verifique se o Disping consegue ver o canal selecionado e enviar mensagens nele."
    },
    session: {
        not_found: "Sessão não encontrada.",
        expired: "Sessão não encontrada ou expirada.",
        access_unconfirmed: "Não foi possível confirmar seu acesso com o Discord. Tente novamente em um minuto.",
        access_denied: "Você não tem acesso a este servidor."
    },
    login: {
        invalid_code: "Código de autorização inválido ou expirado.",
        no_profile: "O Discord não retornou nenhum perfil. Tente novamente mais tarde.",
        no_username: "O Discord não retornou o nome de usuário. Tente novamente mais tarde.",
        no_guilds: "O Discord não retornou os servidores. Tente novamente mais tarde."
    },
    guild: {
        missing_access: "Sem acesso ao servidor.",
        bot_missing_access: "O bot não tem acesso ao servidor.",
        banned: "Este servidor está banido do serviço.",
        data_not_found: "Dados do servidor não encontrados.",
        data_failed: "Não foi possível encontrar ou criar os dados.",
        add_first: "Adicione o Disping a este servidor primeiro."
    },
    premium: {
        identity: "A identidade personalizada exige o Disping Premium.",
        webhook: "Webhooks personalizados exigem o Disping Premium.",
        crosspost: "A publicação cruzada exige o Disping Premium.",
        remove_owner_only: "Só quem ativou o Premium aqui pode removê-lo.",
        x_beta: "O X está em beta, então por enquanto só servidores Premium podem acompanhar contas do X.",
        x_trial_limit: "Testes gratuitos podem acompanhar até {limit} contas do X. Você terá todas as 12 assim que o primeiro pagamento for confirmado.",
        slot_banned: "Este servidor não pode usar o Disping.",
        slot_yours: "Você já ativou o Premium neste servidor.",
        slot_taken: "Este servidor já tem Premium.",
        slot_full: "Todos os seus {slots} servidores Premium estão em uso. Remova o Premium de um deles primeiro.",
        slot_none: "Você ainda não tem o Disping Premium.",
        discord_unreachable: "Não foi possível falar com o Discord para verificar as assinaturas deste servidor. Tente novamente em um minuto."
    },
    billing: {
        card_unavailable: "Pagamentos com cartão ainda não estão disponíveis. Por enquanto, você pode assinar pelo Discord.",
        plan_unavailable: "Este plano ainda não está disponível.",
        already_subscribed: "Você já tem uma assinatura. Altere ou gerencie seu plano em \"Gerenciar cobrança\" no seu painel.",
        checkout_failed: "Não foi possível iniciar o pagamento. Tente novamente em um minuto.",
        no_card_billing: "Nenhuma cobrança por cartão encontrada para esta conta.",
        portal_failed: "Não foi possível abrir a cobrança. Tente novamente em um minuto.",
        cancel_before_delete: "Cancele sua assinatura Premium em \"Gerenciar cobrança\" antes de excluir seus dados."
    },
    validation: {
        social_missing: "Selecione uma rede social para acompanhar.",
        social_invalid: "A rede social é inválida.",
        social_unknown: "Rede social inválida.",
        author_max: "O autor não pode ter mais de 256 caracteres.",
        author_url_invalid: "A URL do autor deve ser uma URL válida ou {author.avatar}.",
        author_url_max: "A URL do autor não pode ter mais de 256 caracteres.",
        title_max: "O título não pode ter mais de 256 caracteres.",
        description_max: "A descrição não pode ter mais de 4096 caracteres.",
        footer_max: "O rodapé não pode ter mais de 1024 caracteres.",
        thumbnail_invalid: "A miniatura deve ser uma URL https:// ou {author.avatar}.",
        thumbnail_max: "A URL da miniatura não pode ter mais de 512 caracteres.",
        keywords_max: "As palavras-chave não podem ter mais de 500 caracteres.",
        blocked_keywords_max: "As palavras-chave bloqueadas não podem ter mais de 500 caracteres.",
        color_invalid: "Cor inválida ou não suportada.",
        content_type_required: "Selecione pelo menos um tipo de conteúdo para receber notificações.",
        channel_invalid: "Selecione um canal válido para enviar as publicações. Se você usa o novo sistema de webhooks, ele serve como alternativa.",
        username_invalid: "Digite um nome de usuário válido, entre 1 e 50 caracteres.",
        role_invalid: "Selecione um cargo válido para mencionar.",
        message_min: "A mensagem deve ter pelo menos 5 caracteres.",
        message_max: "A mensagem não pode ter mais de 1500 caracteres.",
        webhook_url: "O webhook deve ser uma URL válida.",
        webhook_max: "A URL do webhook não pode ter mais de 250 caracteres.",
        webhook_discord: "A URL do webhook deve ser um webhook válido do Discord.",
        name_empty: "O nome não pode ficar vazio.",
        name_max: "O nome não pode ter mais de {max} caracteres.",
        name_blocked: "Este nome não é permitido.",
        avatar_type: "O avatar deve ser uma imagem PNG, JPEG, WebP ou GIF.",
        avatar_size: "O avatar deve ter no máximo 256 KB.",
        bio_max: "A bio não pode ter mais de {max} caracteres."
    },
    identity: {
        ratelimit_retry: "O Discord está limitando esta alteração. Tente novamente em {seconds} segundos.",
        ratelimit: "O Discord está limitando esta alteração. Tente novamente mais tarde.",
        too_fast: "Você está alterando isso rápido demais. Tente novamente em alguns segundos.",
        rejected: "O Discord recusou a alteração. Tente novamente.",
        missing_nickname_permission: "O Disping precisa da permissão \"Alterar apelido\" neste servidor.",
        invalid_image: "O Discord não conseguiu usar esta imagem.",
        reset_partial: "O avatar e a bio foram removidos. O Disping precisa da permissão \"Alterar apelido\" para remover o apelido, ou você pode redefini-lo nas configurações do servidor."
    }
};
