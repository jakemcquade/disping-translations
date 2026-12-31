# TikTok

Disping publica una notificación cuando un creador de TikTok que sigues publica un vídeo nuevo o inicia un LIVE.

## Formatos aceptados {#accepted-formats}

Introduce el nombre de usuario, la parte después de `tiktok.com/@`, con o sin `@`. También sirve un enlace completo al perfil, como `https://www.tiktok.com/@username`.

El nombre de usuario no siempre coincide con el nombre que aparece en el perfil. Si Disping no encuentra una cuenta, copia el nombre de usuario del enlace al perfil.

## Qué activa una notificación {#what-triggers-a-notification}

- **Un vídeo nuevo.** Los vídeos publicados en las últimas 6 horas se anuncian una vez.
- **El inicio de un LIVE.** Cada directo se anuncia una vez, con su título y número de espectadores.

Disping revisa las cuentas de TikTok periódicamente en lugar de recibir las novedades al instante. Las cuentas que han publicado o emitido hace poco se revisan cada 1 a 3 minutos, y las que llevan mucho tiempo inactivas, con menos frecuencia. Una notificación puede llegar unos minutos después del vídeo o del inicio del directo. En los servidores con [Premium](/docs/premium), todas las cuentas de TikTok se revisan aproximadamente una vez por minuto.

## Filtrado {#filtering}

En los ajustes de la cuenta, despliega **Qué notificar**. Los interruptores **Vídeos** y **Directos LIVE** determinan qué publica una notificación. Ambos están activados de forma predeterminada y al menos uno debe seguir activado.

## Opciones {#options}

- [Crear evento en directo](/docs/notifications/advanced#create-live-event) es compatible con los directos LIVE.
- [Crear hilo](/docs/notifications/advanced#create-thread) es compatible.

## Etiquetas {#tags}

TikTok admite las etiquetas comunes a todas las plataformas, además de las siguientes. Consulta [Etiquetas de mensajes](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Etiqueta</th><th>Se sustituye por</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>La primera línea de la descripción del vídeo, o el título del LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> o <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> o <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>El número de espectadores del LIVE cuando se anunció, por ejemplo <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>El número de espectadores abreviado, por ejemplo <code>1.5k</code></td></tr>
</tbody>
</table>
