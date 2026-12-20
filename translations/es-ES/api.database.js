module.exports = {
    missing_access: 'El usuario no tiene permisos para acceder al servidor.',
    ratelimit:
        'La plataforma está limitando nuestras solicitudes en este momento. Es un problema interno. Por favor, repórtalo.',
    vote_required: 'Debes votar por Disping para usar esta función. Visita https://disping.xyz/vote para votar.',
    test_cooldown: '¡Ya has enviado un mensaje de prueba hace poco! Por favor, espera {cooldown} segundos.',
    internal_error: 'Error interno del servidor.',
    bad_request: 'Solicitud no válida.',
    user: {
        limit: 'Has alcanzado el número máximo de cuentas que puedes añadir para esta red social. Consigue Disping Premium para añadir más.',
        not_found: 'El usuario "{username}" no existe.',
        already_added: 'El usuario "{username}" ya ha sido añadido.',
        private:
            '@{username} es una cuenta privada, así que Disping no puede ver sus publicaciones. Solo se pueden seguir cuentas públicas.',
    },
    channel: {
        not_found:
            'No se encontró el canal. Asegúrate de que Disping pueda ver el canal seleccionado y enviar mensajes en él.',
        no_channel: 'No se ha añadido ningún canal ni webhook a esta cuenta.',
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
        cooldown: '¡Ya has enviado un mensaje de prueba hace poco! Por favor, espera {cooldown} segundos.',
        failed: 'No se pudo enviar el mensaje de prueba. Asegúrate de que Disping pueda ver el canal seleccionado y enviar mensajes en él.',
    },
    session: {
        not_found: 'Sesión no encontrada.',
        expired: 'Sesión no encontrada o caducada.',
        access_unconfirmed: 'No pudimos confirmar tu acceso con Discord. Inténtalo de nuevo en un minuto.',
        access_denied: 'No tienes acceso a este servidor.',
    },
    login: {
        invalid_code: 'Código de autorización no válido o caducado.',
        no_profile: 'Discord no devolvió ningún perfil. Inténtalo de nuevo más tarde.',
        no_username: 'Discord no devolvió ningún nombre de usuario. Inténtalo de nuevo más tarde.',
        no_guilds: 'Discord no devolvió ningún servidor. Inténtalo de nuevo más tarde.',
    },
    guild: {
        missing_access: 'Sin acceso al servidor.',
        bot_missing_access: 'El bot no tiene acceso al servidor.',
        banned: 'Este servidor tiene prohibido usar el servicio.',
        data_not_found: 'No se encontraron los datos del servidor.',
        data_failed: 'No se pudieron encontrar ni crear los datos.',
        add_first: 'Primero añade Disping a este servidor.',
    },
    premium: {
        identity: 'La identidad personalizada requiere Disping Premium.',
        webhook: 'Los webhooks personalizados requieren Disping Premium.',
        crosspost: 'La publicación cruzada requiere Disping Premium.',
        remove_owner_only: 'Solo la persona que activó Premium aquí puede quitarlo.',
        x_beta: 'X está en beta, así que por ahora solo los servidores Premium pueden seguir cuentas de X.',
        x_trial_limit:
            'Las pruebas gratuitas pueden seguir hasta {limit} cuentas de X. Tendrás las 12 en cuanto se procese tu primer pago.',
        slot_banned: 'Este servidor no puede usar Disping.',
        slot_yours: 'Ya activaste Premium en este servidor.',
        slot_taken: 'Este servidor ya tiene Premium.',
        slot_full: 'Tus {slots} servidores Premium están en uso. Quita Premium de uno primero.',
        slot_none: 'Todavía no tienes Disping Premium.',
        discord_unreachable:
            'No pudimos contactar con Discord para comprobar las suscripciones de este servidor. Inténtalo de nuevo en un minuto.',
    },
    billing: {
        card_unavailable: 'Los pagos con tarjeta aún no están disponibles. Por ahora puedes suscribirte en Discord.',
        plan_unavailable: 'Este plan aún no está disponible.',
        already_subscribed:
            'Ya tienes una suscripción. Cambia o gestiona tu plan desde «Gestionar facturación» en tu panel.',
        checkout_failed: 'No se pudo iniciar el pago. Inténtalo de nuevo en un minuto.',
        no_card_billing: 'No se encontró facturación con tarjeta para esta cuenta.',
        portal_failed: 'No se pudo abrir la facturación. Inténtalo de nuevo en un minuto.',
        cancel_before_delete:
            'Cancela tu suscripción Premium desde «Gestionar facturación» antes de eliminar tus datos.',
    },
    identity: {
        ratelimit_retry: 'Discord está limitando este cambio. Inténtalo de nuevo en {seconds} segundos.',
        ratelimit: 'Discord está limitando este cambio. Inténtalo de nuevo más tarde.',
        too_fast: 'Estás cambiando esto demasiado rápido. Inténtalo de nuevo en unos segundos.',
        rejected: 'Discord rechazó el cambio. Inténtalo de nuevo.',
    },
};
