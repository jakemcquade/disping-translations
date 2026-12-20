module.exports = {
    missing_access: "L'utilisateur n'a pas les permissions pour accéder au serveur.",
    ratelimit: "La plateforme limite actuellement nos requêtes. C'est un problème interne. Merci de nous le signaler.",
    vote_required: "Vous devez voter pour Disping pour utiliser cette fonctionnalité. Rendez-vous sur https://disping.xyz/vote pour voter.",
    test_cooldown: "Vous avez déjà envoyé un message de test récemment ! Veuillez patienter {cooldown} secondes.",
    internal_error: "Erreur interne du serveur.",
    bad_request: "Requête invalide.",
    user: {
        limit: "Vous avez atteint le nombre maximum de comptes pour ce réseau social. Passez à Disping Premium pour en ajouter davantage.",
        not_found: "L'utilisateur « {username} » n'existe pas.",
        already_added: "L'utilisateur « {username} » a déjà été ajouté.",
        private: "@{username} est un compte privé, Disping ne peut donc pas voir ses publications. Seuls les comptes publics peuvent être suivis."
    },
    channel: {
        not_found: "Salon introuvable. Vérifiez que Disping peut voir le salon sélectionné et y envoyer des messages.",
        no_channel: "Aucun salon ni webhook n'a été ajouté à ce compte.",
        gone: "Le salon a été supprimé ou Disping ne peut pas le voir",
        missing: "Permission manquante : {permissions} dans #{channel}",
        missing_here: "Permission manquante : {permissions} dans ce salon",
        rejected: "Discord a refusé le message"
    },
    permission: {
        ViewChannel: "Voir le salon",
        SendMessages: "Envoyer des messages"
    },
    test: {
        cooldown: "Vous avez déjà envoyé un message de test récemment ! Veuillez patienter {cooldown} secondes.",
        failed: "Impossible d'envoyer le message de test. Vérifiez que Disping peut voir le salon sélectionné et y envoyer des messages."
    },
    session: {
        not_found: "Session introuvable.",
        expired: "Session introuvable ou expirée.",
        access_unconfirmed: "Impossible de confirmer votre accès auprès de Discord. Réessayez dans une minute.",
        access_denied: "Vous n'avez pas accès à ce serveur."
    },
    login: {
        invalid_code: "Code d'autorisation invalide ou expiré.",
        no_profile: "Discord n'a renvoyé aucun profil. Réessayez plus tard.",
        no_username: "Discord n'a renvoyé aucun nom d'utilisateur. Réessayez plus tard.",
        no_guilds: "Discord n'a renvoyé aucun serveur. Réessayez plus tard."
    },
    guild: {
        missing_access: "Accès au serveur manquant.",
        bot_missing_access: "Le bot n'a pas accès au serveur.",
        banned: "Ce serveur est banni du service.",
        data_not_found: "Données du serveur introuvables.",
        data_failed: "Impossible de trouver ou de créer les données.",
        add_first: "Ajoutez d'abord Disping à ce serveur."
    },
    premium: {
        identity: "L'identité personnalisée nécessite Disping Premium.",
        webhook: "Les webhooks personnalisés nécessitent Disping Premium.",
        crosspost: "La publication croisée nécessite Disping Premium.",
        remove_owner_only: "Seule la personne qui a activé Premium ici peut le retirer.",
        x_beta: "X est en bêta, seuls les serveurs Premium peuvent donc suivre des comptes X pour le moment.",
        x_trial_limit: "Les essais gratuits peuvent suivre jusqu'à {limit} comptes X. Vous aurez accès aux 12 dès que votre premier paiement sera validé.",
        slot_banned: "Ce serveur ne peut pas utiliser Disping.",
        slot_yours: "Vous avez déjà activé Premium sur ce serveur.",
        slot_taken: "Ce serveur a déjà Premium.",
        slot_full: "Vos {slots} serveurs Premium sont tous utilisés. Retirez d'abord Premium de l'un d'eux.",
        slot_none: "Vous n'avez pas encore Disping Premium.",
        discord_unreachable: "Impossible de joindre Discord pour vérifier les abonnements de ce serveur. Réessayez dans une minute."
    },
    billing: {
        card_unavailable: "Les paiements par carte ne sont pas encore disponibles. Vous pouvez vous abonner sur Discord en attendant.",
        plan_unavailable: "Cette offre n'est pas encore disponible.",
        already_subscribed: "Vous avez déjà un abonnement. Modifiez ou gérez votre offre depuis « Gérer la facturation » dans votre tableau de bord.",
        checkout_failed: "Impossible de lancer le paiement. Réessayez dans une minute.",
        no_card_billing: "Aucune facturation par carte trouvée pour ce compte.",
        portal_failed: "Impossible d'ouvrir la facturation. Réessayez dans une minute.",
        cancel_before_delete: "Annulez votre abonnement Premium depuis « Gérer la facturation » avant de supprimer vos données."
    },
    validation: {
        social_missing: "Veuillez choisir un réseau social à suivre.",
        social_invalid: "Le réseau social est invalide.",
        social_unknown: "Réseau social invalide.",
        author_max: "L'auteur ne peut pas dépasser 256 caractères.",
        author_url_invalid: "L'URL de l'auteur doit être une URL valide ou {author.avatar}.",
        author_url_max: "L'URL de l'auteur ne peut pas dépasser 256 caractères.",
        title_max: "Le titre ne peut pas dépasser 256 caractères.",
        description_max: "La description ne peut pas dépasser 4096 caractères.",
        footer_max: "Le pied de page ne peut pas dépasser 1024 caractères.",
        thumbnail_invalid: "La miniature doit être une URL https:// ou {author.avatar}.",
        thumbnail_max: "L'URL de la miniature ne peut pas dépasser 512 caractères.",
        keywords_max: "Les mots-clés ne peuvent pas dépasser 500 caractères.",
        blocked_keywords_max: "Les mots-clés bloqués ne peuvent pas dépasser 500 caractères.",
        color_invalid: "Couleur invalide ou non prise en charge.",
        content_type_required: "Choisissez au moins un type de contenu pour les notifications.",
        channel_invalid: "Veuillez choisir un salon valide où envoyer les publications. Si vous utilisez le nouveau système de webhooks, il sert de solution de secours.",
        username_invalid: "Veuillez saisir un nom d'utilisateur valide, entre 1 et 50 caractères.",
        role_invalid: "Veuillez choisir un rôle valide à mentionner.",
        message_min: "Le message doit contenir au moins 5 caractères.",
        message_max: "Le message ne peut pas dépasser 1500 caractères.",
        webhook_url: "Le webhook doit être une URL valide.",
        webhook_max: "L'URL du webhook ne peut pas dépasser 250 caractères.",
        webhook_discord: "L'URL du webhook doit être un webhook Discord valide.",
        name_empty: "Le nom ne peut pas être vide.",
        name_max: "Le nom ne peut pas dépasser {max} caractères.",
        name_blocked: "Ce nom n'est pas autorisé.",
        avatar_type: "L'avatar doit être une image PNG, JPEG, WebP ou GIF.",
        avatar_size: "L'avatar doit faire 256 Ko ou moins.",
        bio_max: "La bio ne peut pas dépasser {max} caractères."
    },
    identity: {
        ratelimit_retry: "Discord limite cette modification. Réessayez dans {seconds} secondes.",
        ratelimit: "Discord limite cette modification. Réessayez plus tard.",
        too_fast: "Vous modifiez cela trop vite. Réessayez dans quelques secondes.",
        rejected: "Discord a refusé la modification. Veuillez réessayer.",
        missing_nickname_permission: "Disping a besoin de la permission « Changer le pseudo » sur ce serveur.",
        invalid_image: "Discord n'a pas pu utiliser cette image.",
        reset_partial: "L'avatar et la bio ont été retirés. Disping a besoin de la permission « Changer le pseudo » pour retirer son pseudo, ou vous pouvez le réinitialiser dans les paramètres du serveur."
    }
};
