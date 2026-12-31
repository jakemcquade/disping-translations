# Embeds

Cada notificación puede incluir un embed debajo del mensaje. Esta página describe los ajustes del embed.

## Mostrar u ocultar el embed {#show-or-hide-the-embed}

En los ajustes de la cuenta, despliega **Embed** y activa o desactiva **Mostrar embed**. Si está desactivado, Disping publica solo el mensaje y los demás ajustes del embed quedan inhabilitados.

## Ajustes del embed {#embed-settings}

<table>
<thead><tr><th>Ajuste</th><th>Descripción</th><th>Límite</th></tr></thead>
<tbody>
<tr><td>URL de la imagen del autor</td><td>Una imagen pequeña junto al texto del autor. Usa <code>{author.avatar}</code> para el avatar de la cuenta.</td><td>256 caracteres</td></tr>
<tr><td>Nombre del autor</td><td>Texto en la parte superior del embed. Admite etiquetas.</td><td>256 caracteres</td></tr>
<tr><td>Título del embed</td><td>El título del embed. Enlaza al post. Admite etiquetas.</td><td>256 caracteres</td></tr>
<tr><td>Descripción del embed</td><td>Texto debajo del título. Admite etiquetas.</td><td>4096 caracteres</td></tr>
<tr><td>URL de la miniatura</td><td>Una imagen pequeña en la esquina superior derecha del embed. Usa <code>{author.avatar}</code> para el avatar de la cuenta. Debe empezar por <code>https://</code>.</td><td>512 caracteres</td></tr>
<tr><td>Texto del pie</td><td>Texto en la parte inferior del embed. Admite etiquetas. Si está vacío, se muestra el nombre de la plataforma.</td><td>1024 caracteres</td></tr>
<tr><td>Mostrar imagen de la publicación</td><td>Muestra la miniatura o imagen del post como imagen grande en el embed. Desactívalo para que la notificación sea más pequeña.</td><td></td></tr>
<tr><td>Color del embed</td><td>El color de la barra a la izquierda del embed.</td><td>Ver más abajo</td></tr>
</tbody>
</table>

Los campos vacíos no se muestran. Para las etiquetas, consulta [Mensajes personalizados](/docs/notifications/messages#tags).

## Colores {#colors}

Haz clic en una de las muestras de color: Rojo, Naranja, Amarillo, Verde, Azul, Morado, Carmesí, Marrón, Negro, Gris oscuro o Blanco. Para cualquier otro color, haz clic en **Personalizado** y elige uno. El color seleccionado aparece rodeado por un anillo.

Si no hay ningún color seleccionado, Disping usa el de la plataforma: rojo para YouTube, morado para Twitch y Mastodon, carmesí para TikTok, verde para Kick y Rumble, azul para Bluesky y casi negro (<code>#0F1419</code>) para X.

**Vista previa en Discord**, debajo de los ajustes, muestra el embed con datos de ejemplo mientras lo editas.

## Partes que no puedes cambiar {#parts-you-cant-change}

- **Icono del pie**: el icono de la plataforma, junto al texto del pie.
- **Botón para ver**: un botón debajo de la notificación que abre el post.
