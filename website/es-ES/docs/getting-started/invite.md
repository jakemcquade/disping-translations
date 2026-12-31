# Invitar a Disping

Esta página explica cómo añadir Disping a un servidor de Discord y qué permisos usa.

## Pasos para invitarlo {#invite-steps}

Necesitas el permiso **Gestionar servidor** en el servidor.

1. Abre el [panel](/dashboard) e inicia sesión con Discord.
2. Haz clic en **Invitar a Disping**.
3. En la ventana de Discord, elige el servidor y haz clic en **Continuar**.
4. Revisa los permisos y haz clic en **Autorizar**.
5. De vuelta en el panel, haz clic en **Actualizar lista** si el servidor aún no aparece.

Desde la página de un servidor también puedes abrir el selector de servidores y elegir **Invitar a Disping**. El proceso es el mismo.

## Permisos solicitados {#permissions-requested}

El enlace de invitación solicita estos permisos para el rol de Disping.

<table>
<thead><tr><th>Permiso</th><th>Para qué se usa</th></tr></thead>
<tbody>
<tr><td>Ver canales</td><td>Ver el canal donde se publica una notificación. Obligatorio.</td></tr>
<tr><td>Enviar mensajes</td><td>Publicar notificaciones. Obligatorio.</td></tr>
<tr><td>Enviar mensajes en hilos</td><td>Publicar notificaciones en hilos y publicaciones de foro.</td></tr>
<tr><td>Insertar enlaces</td><td>Mostrar el embed adjunto a cada notificación.</td></tr>
<tr><td>Usar emojis externos</td><td>Mostrar los emojis de Disping en mensajes y botones.</td></tr>
<tr><td>Mencionar @everyone, @here y todos los roles</td><td>Mencionar <code>@everyone</code>, <code>@here</code> o un rol que no tenga activado «Permitir que cualquiera @mencione este rol».</td></tr>
<tr><td>Crear hilos públicos</td><td><a href="/docs/notifications/advanced#create-thread">Crear hilo</a>.</td></tr>
<tr><td>Gestionar eventos</td><td><a href="/docs/notifications/advanced#create-live-event">Crear evento en directo</a>.</td></tr>
<tr><td>Cambiar apodo</td><td>Aplicar un <a href="/docs/custom-identity">nombre personalizado</a>.</td></tr>
<tr><td>Adjuntar archivos</td><td>Incluido en el enlace de invitación.</td></tr>
</tbody>
</table>

Para hacer crosspost de las notificaciones enviadas con un [webhook personalizado](/docs/notifications/webhooks), dale también al rol de Disping el permiso **Gestionar mensajes** en ese canal de anuncios.

Si Disping se añadió a tu servidor antes de que estos permisos formaran parte del enlace de invitación, es posible que a su rol le falten algunos. Concédeselos al rol de Disping en **Ajustes del servidor** → **Roles**, o vuelve a invitar a Disping desde el panel para actualizarlos.

## Permisos del canal {#channel-permissions}

Los permisos específicos del canal se aplican después de los del rol. Si un canal le deniega a Disping **Ver canal** o **Enviar mensajes**, no podrá publicar allí aunque su rol lo permita. El panel marca esos canales con «Faltan permisos: Ver canal» o «Faltan permisos: Enviar mensajes».

Si los permisos cambian después de la configuración, consulta [Solución de problemas](/docs/troubleshooting).
