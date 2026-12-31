# El panel

El [panel](/dashboard) es donde se configura Disping. Esta página describe cómo está organizado.

## Iniciar sesión {#logging-in}

Haz clic en **Iniciar sesión** y autoriza el acceso con Discord. Disping solicita los permisos de acceso `identify` y `guilds`, que le permiten leer tu perfil de Discord y la lista de servidores en los que estás. No lee tus mensajes ni tu correo electrónico.

## Lista de servidores {#server-list}

El panel muestra los servidores donde está Disping y en los que eres el propietario o tienes el permiso **Gestionar servidor** o **Administrador**.

Cada tarjeta de servidor muestra tu rol en el servidor, cuántas cuentas sigue (o **Aún sin configurar**), una insignia **Premium** si el servidor tiene [Premium](/docs/premium) y, en rojo, el número de cuentas **con errores** si alguna no puede publicar.

Si tienes una suscripción Premium, las tarjetas muestran **Activar Premium** mientras te queden servidores Premium. El menú ⋯ incluye **Quitar Premium** en los servidores donde lo activaste. Al mover Premium a otro servidor se libera la plaza. Consulta [Usar Premium en un servidor](/docs/premium#using-premium-on-a-server).

Tu menú de perfil, arriba a la derecha, incluye **Gestionar facturación** si te suscribiste con tarjeta.

- Haz clic en un servidor para abrirlo. Se abre en la primera plataforma que tenga cuentas seguidas.
- Haz clic en **Actualizar lista** para actualizar la lista, por ejemplo después de invitar a Disping o de cambiar tus permisos.
- Haz clic en **Invitar a Disping** para añadir Disping a otro servidor. Consulta [Invitar a Disping](/docs/getting-started/invite).

En pantallas estrechas, **Actualizar lista** y **Invitar a Disping** aparecen como botones con icono.

## Página del servidor {#server-page}

La página del servidor tiene estas partes:

- **Cabecera**: una flecha para volver a la lista de servidores, el selector de servidores, **Personalizar bot** y **Seguir cuenta**. El selector muestra tus otros servidores, además de **Invitar a Disping** y **Todos los servidores**.
- **Cuentas con errores**: si alguna cuenta no puede publicar, una barra roja indica cuántas son y por qué, con un botón que abre la primera. Consulta [Estado de la cuenta](/docs/notifications#account-status).
- **Pestañas de plataformas**: una pestaña por plataforma, con el número de cuentas seguidas. Un punto rojo marca las plataformas con cuentas con errores. X tiene la insignia **Beta**; en los servidores sin Premium, al seguir una cuenta de X se indica que X es solo para Premium durante la beta. En el móvil, desliza las pestañas o toca las flechas de los bordes para ver más plataformas.
- **Lista de cuentas**: cada fila muestra la cuenta, el canal donde publica, el rol que menciona y su estado. Las cuentas se ordenan por nombre. Usa el campo de búsqueda para filtrar la lista; pulsa **Esc** o haz clic en **×** para borrarlo.

## Ajustes de la cuenta {#account-settings}

Haz clic en una cuenta para abrir sus ajustes. En una pantalla ancha se abren en un panel lateral junto a la lista; en el móvil se abren a pantalla completa con las pestañas **Ajustes** y **Vista previa**.

Los ajustes se agrupan en secciones:

- **Dónde publicar**: el canal y el rol que se menciona. Consulta [Seguir una cuenta](/docs/notifications#change-the-channel-or-role).
- **Mensaje**: el texto del mensaje. Consulta [Mensajes personalizados](/docs/notifications/messages).
- **Qué notificar**: tipos de contenido (solo YouTube) y filtros de palabras clave. Consulta [Filtros de palabras clave](/docs/notifications#keyword-filters).
- **Embed**: el embed que aparece debajo del mensaje. Consulta [Embeds](/docs/notifications/embeds).
- **Avanzado**: webhook, crosspost, hilos y eventos en directo. Consulta [Opciones avanzadas](/docs/notifications/advanced).

**Dónde publicar** y **Mensaje** están siempre abiertas. Haz clic en el nombre de las demás secciones para desplegarlas o contraerlas. Un punto azul junto al nombre de una sección significa que tiene cambios sin guardar; un punto rojo significa que tiene un error, y esa sección se abre automáticamente. Pasa el cursor por el icono ⓘ junto a un ajuste, o enfócalo, para ver qué hace.

Puedes buscar en las listas de canales y roles: abre la lista y escribe, o enfócala y empieza a escribir.

Debajo de los ajustes (en el móvil, en la pestaña **Vista previa**), **Vista previa en Discord** muestra cómo se verá la notificación, con datos de ejemplo para etiquetas como `{post.title}`. Haz clic en **Enviar prueba** para publicar una de verdad.

Si haces clic en otra cuenta con el panel lateral abierto, este conserva la posición de desplazamiento y las secciones desplegadas, para que puedas comparar el mismo ajuste entre cuentas. Al cerrarlo, se restablece.

## Seleccionar varias cuentas {#selecting-several-accounts}

En una pantalla ancha, usa las casillas de la lista de cuentas. En el móvil, toca primero **Seleccionar**. Con cuentas seleccionadas, aparece una barra con:

- **Recargar**: actualiza el nombre y el avatar de cada cuenta desde la plataforma.
- **Eliminar**: deja de seguir cada cuenta, tras confirmarlo.
- **Limpiar**: borra la selección.

## Cambios sin guardar {#unsaved-changes}

Si cambias los ajustes de una cuenta o la [identidad personalizada](/docs/custom-identity) e intentas salir de la página, el panel te pregunta si quieres descartar los cambios. Haz clic en **Seguir editando** para quedarte o en **Descartar** para salir sin guardar.
