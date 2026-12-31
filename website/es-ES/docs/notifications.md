# Seguir una cuenta

Esta página explica cómo seguir una cuenta, cambiar dónde se publican sus notificaciones, probarlas y dejar de seguirla.

## Seguir una cuenta {#track-an-account}

1. Abre tu servidor en el [panel](/dashboard).
2. Selecciona la pestaña de la plataforma, por ejemplo **YouTube**.
3. Haz clic en **Seguir cuenta** (en el móvil: **Seguir**).
4. En **Nombre de usuario**, introduce la cuenta. Cada [página de plataforma](/docs/platforms/youtube) indica los formatos aceptados.
5. En **Canal**, selecciona el canal donde publicar las notificaciones. Puedes escribir para buscar en la lista.
6. Haz clic en **Enviar**.

Disping busca la cuenta en la plataforma. Si no la encuentra, el diálogo muestra un error y no se guarda nada.

Los canales donde a Disping le falta **Ver canal** o **Enviar mensajes** aparecen marcados en la lista de canales. Consulta [Invitar a Disping](/docs/getting-started/invite#channel-permissions).

## Límites {#limits}

Un servidor puede seguir hasta **12 cuentas por plataforma** gratis, **64** con [Disping Premium](/docs/premium) o **200** con Pro. Las cuentas añadidas antes de que cambiara el límite siguen funcionando; simplemente no puedes añadir más en esa plataforma hasta que haya menos de 12.

X tiene sus propios límites durante la beta: es solo para Premium, con hasta **12** cuentas en Premium, **25** en Pro y **3** durante la prueba gratuita. Consulta [X (Twitter)](/docs/platforms/x#availability).

## Cambiar el canal o el rol {#change-the-channel-or-role}

1. Haz clic en la cuenta en la lista de cuentas.
2. En **Dónde publicar**, selecciona un nuevo **Canal** y, si quieres, un **Rol** para mencionar. Puedes escribir para buscar en ambas listas.
3. Haz clic en **Guardar cambios** (en el móvil: **Guardar**).

El rol se inserta donde el mensaje contiene `{role}`. El mensaje predeterminado de todas las plataformas empieza por `{role}`. Si el rol seleccionado es el rol `@everyone` del servidor, la notificación menciona a `@everyone`.

Los roles que Disping no puede mencionar aparecen marcados con «Faltan permisos». Para mencionarlos, activa «Permitir que cualquiera @mencione este rol» en el rol o dale a Disping el permiso **Mencionar @everyone, @here y todos los roles**.

## Filtros de palabras clave {#keyword-filters}

Despliega **Qué notificar** para limitar qué posts activan una notificación:

- **Notificar solo si menciona**: Disping solo publica cuando el post menciona al menos una de estas palabras clave.
- **Omitir si menciona**: Disping omite cualquier post que mencione una de estas palabras clave, aunque también coincida con una de las anteriores.

Separa las palabras clave con comas. Disping revisa el título y la descripción del post y no distingue entre mayúsculas y minúsculas. Deja ambos campos vacíos para recibir una notificación de cada post. Los mensajes de prueba ignoran los filtros de palabras clave.

## Enviar un mensaje de prueba {#send-a-test-message}

En los ajustes de la cuenta, haz clic en **Enviar prueba**. Disping publica una notificación de prueba en el canal seleccionado.

- La prueba usa el post o directo más reciente de la cuenta si hay uno disponible; si no, usa uno de ejemplo.
- Los mensajes de prueba no notifican a nadie, aunque el mensaje contenga un rol, `@everyone` o `@here`.
- Para enviar una prueba necesitas haber [votado por Disping en top.gg](/vote) en las últimas 12 horas, salvo que el servidor tenga [Premium](/docs/premium).
- Puedes enviar una prueba cada 15 segundos.

Guarda los cambios antes de probar. La prueba usa los ajustes guardados, no los cambios sin guardar.

## Estado de la cuenta {#account-status}

La lista de cuentas muestra cada cuenta como **Activa**, **En pausa** o **No publica**. Disping no publica notificaciones de las cuentas en pausa.

**No publica** significa que no se pudo enviar la última notificación de la cuenta. Pasa el cursor por el estado para ver el motivo, por ejemplo «Missing Send Messages in #alerts» o «Channel was deleted or Disping can't see it». El panel de ajustes de la cuenta muestra el motivo completo. Soluciona el problema y haz clic en **Guardar cambios**: al guardar se vuelve a comprobar el canal y se quita el aviso.

Al pasar el cursor por **Activa** se muestra cuándo publicó Disping por última vez para esa cuenta.

Cuando alguna cuenta de un servidor está en estado **No publica**, la página del servidor muestra una barra roja encima de las pestañas de plataformas con el número de cuentas con errores y el motivo. Su botón abre la primera de ellas. Las pestañas de plataformas con cuentas con errores tienen un punto rojo, y la tarjeta del servidor en la lista de servidores muestra cuántas hay.

## Recargar una cuenta {#reload-an-account}

Al recargar se actualizan el nombre visible y el avatar de la cuenta desde la plataforma. Selecciona una o varias cuentas y haz clic en **Recargar** en la barra de selección. Consulta [Seleccionar varias cuentas](/docs/getting-started/dashboard#selecting-several-accounts).

## Dejar de seguir {#stop-tracking}

- Una cuenta: abre sus ajustes, haz clic en **Eliminar** y luego en **Dejar de seguir**.
- Varias cuentas: selecciónalas, haz clic en **Eliminar** en la barra de selección y luego en **Dejar de seguir**.

Esta acción no se puede deshacer. Para volver a seguir la cuenta, añádela de nuevo.
