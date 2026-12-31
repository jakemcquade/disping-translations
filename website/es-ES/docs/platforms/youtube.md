# YouTube

Disping publica una notificación cuando un canal de YouTube que sigues sube un vídeo o Short, inicia un estreno o empieza un directo. Puedes elegir de cuáles quieres recibir notificaciones.

## Formatos aceptados {#accepted-formats}

Introduce uno de estos en **Nombre de usuario**:

- El identificador del canal, con o sin `@`, por ejemplo `@example`
- El ID del canal, que empieza por `UC`
- El nombre de una URL personalizada antigua, la parte después de `youtube.com/c/`

## Qué activa una notificación {#what-triggers-a-notification}

- Un vídeo o Short nuevo.
- Un estreno o vídeo en directo. En ese caso, el mensaje predeterminado dice «is premiering» en lugar de «just posted». De forma predeterminada, esto ocurre al programarse. Consulta [Directos programados y estrenos](/docs/platforms/youtube#scheduled-streams-and-premieres).

Puedes desactivar cada uno de estos en [Filtrado](/docs/platforms/youtube#filtering).

Las notificaciones se envían en tiempo real: YouTube avisa a Disping de cada vídeo nuevo en cuanto se publica, y Disping lo publica de inmediato. Solo los vídeos publicados en las últimas 6 horas activan una notificación.

Si YouTube envía una actualización de un vídeo que ya tiene notificación, por ejemplo tras un cambio de título, Disping edita la notificación existente en lugar de publicar otra. Las notificaciones de vídeos eliminados no se editan.

## Filtrado {#filtering}

En los ajustes de la cuenta, despliega **Qué notificar**. Los interruptores **Vídeos**, **Directos** y **Shorts** determinan qué contenido publica una notificación. Los tres están activados de forma predeterminada y al menos uno debe seguir activado.

<table>
<thead><tr><th>Ajuste</th><th>Incluye</th></tr></thead>
<tbody>
<tr><td>Vídeos</td><td>Vídeos normales y estrenos.</td></tr>
<tr><td>Directos</td><td>Directos, incluidos los programados. La grabación de un directo terminado cuenta como directo, así que no activa una segunda notificación.</td></tr>
<tr><td>Shorts</td><td>Vídeos publicados como YouTube Shorts.</td></tr>
</tbody>
</table>

Por ejemplo, desactiva **Shorts** para recibir solo vídeos y directos, o desactiva **Vídeos** y **Shorts** para recibir solo directos. Si Disping no puede determinar si algo es un Short, lo trata como un vídeo normal.

## Directos programados y estrenos {#scheduled-streams-and-premieres}

De forma predeterminada, Disping publica un directo programado o un estreno en cuanto el creador lo programa. Para publicarlo cuando empiece, activa **Esperar a que empiece** en **Qué notificar**.

Con este ajuste activado, Disping empieza a comprobar 10 minutos antes de la hora programada y publica pocos minutos después de que empiece el directo. Si el directo se cancela o no ha empezado 12 horas después de la hora programada, no se publica ninguna notificación.

## Opciones {#options}

- [Crear hilo](/docs/notifications/advanced#create-thread) es compatible.
- [Crear evento en directo](/docs/notifications/advanced#create-live-event) es compatible con estrenos y vídeos en directo.

## Etiquetas {#tags}

YouTube admite las etiquetas comunes a todas las plataformas, además de `{title}`, `{postType}` y `{postTypeWithGrammar}`. Consulta [Etiquetas de YouTube](/docs/notifications/messages#youtube).
