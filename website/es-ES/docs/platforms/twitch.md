# Twitch

Disping publica una notificación cuando un streamer de Twitch que sigues empieza un directo.

## Formatos aceptados {#accepted-formats}

Introduce el nombre de usuario de Twitch del streamer, la parte después de `twitch.tv/`, con o sin `@`.

## Qué activa una notificación {#what-triggers-a-notification}

El inicio de un directo. Las notificaciones se envían en tiempo real: Twitch avisa a Disping en cuanto empieza el directo, y Disping lo publica de inmediato.

## Mientras dura el directo {#while-the-stream-is-live}

Un directo recién empezado suele mostrar 0 espectadores. A los 5 minutos aproximadamente, Disping actualiza la notificación una vez con el número de espectadores, el título y el juego actuales.

## Cuando termina el directo {#when-the-stream-ends}

Cuando termina el directo, Disping edita la notificación para mostrar cuánto duró y su pico de espectadores, por ejemplo «🔴 Was live for 3h 12m · peak 1.4k viewers». La imagen de vista previa del directo se quita. La edición no notifica a nadie. Disping detecta el final en unos minutos.

## Opciones {#options}

- [Crear hilo](/docs/notifications/advanced#create-thread) es compatible.
- [Crear evento en directo](/docs/notifications/advanced#create-live-event) es compatible.

## Etiquetas {#tags}

Twitch admite las etiquetas comunes a todas las plataformas, además de `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` y `{formattedViewers}`. Consulta [Etiquetas de Twitch y Kick](/docs/notifications/messages#twitch-and-kick).
