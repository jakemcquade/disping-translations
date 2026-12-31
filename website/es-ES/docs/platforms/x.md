# X (Twitter)

Disping publica una notificación cuando una cuenta de X que sigues publica un post. X está en beta y forma parte de [Disping Premium](/docs/premium).

## Disponibilidad {#availability}

Durante la beta, X solo está disponible en servidores Premium y Pro, porque X cobra por cada post que lee Disping.

- **Premium:** hasta 12 cuentas de X por servidor.
- **Pro:** hasta 25 cuentas de X por servidor.
- **Prueba gratuita:** hasta 3 cuentas de X por servidor. El límite completo se desbloquea tras el primer pago.

Si un servidor pierde Premium, sus cuentas de X siguen guardadas pero dejan de publicar hasta que lo recupere.

## Formatos aceptados {#accepted-formats}

Introduce el nombre de usuario de la cuenta, con o sin `@`, o pega un enlace al perfil, por ejemplo `example`, `@example` o `https://x.com/example`. También sirven los enlaces de `twitter.com`.

Solo se pueden seguir cuentas públicas. Disping no puede ver los posts de las cuentas protegidas (privadas), así que no se pueden añadir.

## Qué activa una notificación {#what-triggers-a-notification}

Un post nuevo. Las respuestas y los reposts no activan notificaciones. Disping busca posts nuevos aproximadamente cada 5 minutos.

## Opciones {#options}

Los embeds están desactivados de forma predeterminada en X, así que la notificación muestra la vista previa del enlace de Discord, con imágenes y vídeos incluidos. Activa el embed en los ajustes de la cuenta para usar un [embed](/docs/notifications/embeds) personalizado en su lugar.

[Crear hilo](/docs/notifications/advanced#create-thread) es compatible. Los eventos en directo no son compatibles con X.

## Etiquetas {#tags}

X admite las [etiquetas para todas las plataformas](/docs/notifications/messages#tags-for-every-platform).
