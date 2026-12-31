# Mastodon

Disping publica una notificación cuando una cuenta de Mastodon que sigues publica o impulsa un post.

## Formatos aceptados {#accepted-formats}

Introduce el identificador completo, incluido el servidor, con o sin `@` inicial, por ejemplo `user@mastodon.social`. También puedes pegar la URL del perfil, por ejemplo `https://mastodon.social/@user`. No se acepta un nombre sin servidor, como `user`, porque Disping necesita saber en qué servidor está la cuenta.

## Qué activa una notificación {#what-triggers-a-notification}

Un post nuevo o un impulso. Las respuestas no activan notificaciones, y los posts de más de 6 horas se omiten. Disping revisa las cuentas de Mastodon una tras otra, así que el retraso depende de cuántas cuentas de Mastodon se sigan en todos los servidores.

## Opciones {#options}

[Crear hilo](/docs/notifications/advanced#create-thread) es compatible. Los eventos en directo no son compatibles con Mastodon.

## Etiquetas {#tags}

Mastodon admite las [etiquetas para todas las plataformas](/docs/notifications/messages#tags-for-every-platform).
