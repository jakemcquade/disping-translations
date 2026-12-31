# Solución de problemas

Esta página enumera problemas comunes, sus causas y cómo solucionarlos. Si parece que Disping no funciona para nadie, consulta la [página de estado](/status).

## Las notificaciones no llegan {#notifications-dont-arrive}

Comprueba lo siguiente, en este orden:

1. **La cuenta está activa.** Las cuentas en pausa no publican notificaciones. Consulta [Estado de la cuenta](/docs/notifications#account-status).
2. **Disping puede publicar en el canal.** Si la cuenta muestra **No publica**, pasa el cursor por encima para ver el motivo. En los ajustes de la cuenta, el canal no debe mostrar «Faltan permisos: Ver canal» ni «Faltan permisos: Enviar mensajes». Corrige los permisos del canal para Disping. Consulta [Permisos del canal](/docs/getting-started/invite#channel-permissions).
3. **El canal todavía existe.** Si se eliminó, selecciona uno nuevo y guarda.
4. **El post es reciente.** Los vídeos de YouTube y Rumble y los posts de Mastodon de más de 6 horas no activan notificaciones.
5. **La plataforma se revisa por turnos.** TikTok, Kick, Rumble y Mastodon se revisan cuenta por cuenta o canal por canal, así que sus notificaciones pueden retrasarse. En los servidores [Premium](/docs/premium) se revisan aproximadamente una vez por minuto. Consulta las [páginas de plataformas](/docs/platforms/youtube).
6. **Ningún filtro de palabras clave omite el post.** Revisa los [filtros de palabras clave](/docs/notifications#keyword-filters) de la cuenta.
7. **La prueba funciona.** Haz clic en **Enviar prueba**. Si la prueba llega pero las notificaciones reales no, es probable que el problema esté en la plataforma. Pregunta en el [servidor de soporte](/support).

## No se menciona el rol {#the-role-isnt-mentioned}

- El mensaje debe contener `{role}`. Los mensajes predeterminados lo incluyen.
- El rol debe poder mencionarse: activa «Permitir que cualquiera @mencione este rol» en el rol o dale a Disping el permiso **Mencionar @everyone, @here y todos los roles**. El panel marca los roles que Disping no puede mencionar con «Faltan permisos».
- Los mensajes de prueba nunca notifican a nadie. Compruébalo con una notificación real.

## No se crea el hilo, el evento o el crosspost {#the-thread-event-or-crosspost-isnt-created}

- Los hilos necesitan el permiso **Crear hilos públicos** y un canal de texto o de anuncios.
- Los eventos en directo necesitan el permiso **Gestionar eventos**. Son compatibles con los estrenos y vídeos en directo de YouTube y con los directos de Twitch, Kick y Rumble.
- El crosspost necesita un canal de anuncios. Para las notificaciones enviadas con un webhook personalizado, también necesita **Gestionar mensajes**.

Consulta [Opciones avanzadas](/docs/notifications/advanced).

## No se aplica el nombre personalizado {#the-custom-name-isnt-applied}

Disping necesita el permiso **Cambiar apodo**. Si falta, la página Personalizar bot muestra un aviso con el botón **Corregir permiso**. El avatar y la biografía se aplican sin este permiso. Consulta [Identidad personalizada](/docs/custom-identity).

## Las notificaciones usan un nombre o avatar incorrecto {#notifications-use-the-wrong-name-or-avatar}

- Si la cuenta tiene un [webhook personalizado](/docs/notifications/webhooks), las notificaciones usan el nombre y el avatar del webhook, no los de Disping ni los de la identidad personalizada.
- Si se eliminó el webhook, las notificaciones se publican como Disping. Pega la URL de un webhook nuevo o vacía el campo.

## Un servidor no aparece en el panel {#a-server-doesnt-appear-in-the-dashboard}

- Tienes que ser el propietario, o tener **Gestionar servidor** o **Administrador**, en ese servidor.
- Disping debe estar en el servidor. Consulta [Invitar a Disping](/docs/getting-started/invite).
- Haz clic en **Actualizar lista** en la lista de servidores para actualizarla.

## Enviar prueba no funciona {#send-test-doesnt-work}

- Para enviar una prueba necesitas haber [votado por Disping en top.gg](/vote) en las últimas 12 horas, salvo que el servidor tenga [Premium](/docs/premium).
- Puedes enviar una prueba cada 15 segundos.
- La cuenta necesita tener un canal guardado.

## No se puede añadir una cuenta {#adding-an-account-fails}

- Comprueba el formato en la [página de la plataforma](/docs/platforms/youtube).
- Puede que la plataforma haya alcanzado el límite de cuentas: 12 por plataforma, 64 con [Premium](/docs/premium) o 200 con Pro.
- X es solo para Premium durante la beta, con hasta 12 cuentas en Premium, 25 en Pro y 3 durante la prueba gratuita. Consulta [X (Twitter)](/docs/platforms/x#availability).
