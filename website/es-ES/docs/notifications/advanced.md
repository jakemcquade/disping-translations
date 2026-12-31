# Opciones avanzadas

Esta página describe las opciones de la sección **Avanzado** de los ajustes de una cuenta. Haz clic en **Avanzado** para desplegarla.

Para el campo **Webhook**, consulta [Webhooks personalizados](/docs/notifications/webhooks).

## Crosspost

Cuando **Crosspost** está activado, Disping difunde cada notificación nueva para que también la reciban los servidores que siguen el canal.

- Requiere [Disping Premium](/docs/premium). Si Premium termina, las notificaciones dejan de difundirse a otros servidores.
- Disponible solo cuando el canal seleccionado es un canal de anuncios. En los demás canales, el interruptor está inhabilitado.
- Las notificaciones enviadas con un [webhook personalizado](/docs/notifications/webhooks) necesitan el permiso **Gestionar mensajes** para difundirse.

## Crear hilo {#create-thread}

Cuando **Crear hilo** está activado, Disping abre un hilo llamado «Discussion» en cada notificación nueva. El hilo se archiva tras 60 minutos sin actividad.

- Disponible para todas las plataformas.
- Funciona en canales de texto y de anuncios.
- Requiere el permiso **Crear hilos públicos**. Si Disping no lo tiene, la notificación se publica igualmente, sin hilo.

## Crear evento en directo {#create-live-event}

Cuando **Crear evento en directo** está activado, Disping crea un evento programado de Discord cuando la cuenta empieza un directo. El evento se llama `[LIVE]` seguido del nombre de usuario, enlaza al directo y usa su miniatura como imagen. Está programado para terminar dos horas después de empezar.

- Disponible para YouTube, Twitch, Kick, TikTok y Rumble. En YouTube, solo se crean eventos para estrenos y vídeos en directo. En Rumble, solo para directos.
- Requiere el permiso **Gestionar eventos**. Si Disping no lo tiene, la notificación se publica igualmente, sin evento.

La opción solo aparece en las plataformas compatibles.
