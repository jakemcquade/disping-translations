# Mensajes personalizados

Cada cuenta que sigues tiene su propio mensaje de notificación. Esta página explica cómo editarlo y enumera las etiquetas que puedes usar.

## Editar el mensaje {#edit-the-message}

1. Haz clic en la cuenta en la lista de cuentas.
2. Edita el texto en la sección **Mensaje**.
3. Haz clic en **Guardar cambios**.

El mensaje debe tener entre **5 y 1500 caracteres**. Los mensajes que superen los 2000 caracteres (el límite de Discord) una vez sustituidas las etiquetas se acortan para que quepan. La vista previa debajo de los ajustes se actualiza mientras escribes.

## Mensajes predeterminados {#default-messages}

Si no cambias el mensaje, Disping usa el predeterminado de la plataforma:

<table>
<thead><tr><th>Plataforma</th><th>Mensaje predeterminado</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code> seguido de <code>{post.link}</code> en una línea nueva</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code> seguido de <code>{post.link}</code></td></tr>
</tbody>
</table>

## Formato {#formatting}

El mensaje se publica como un mensaje normal de Discord, así que se aplica el Markdown de Discord: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` y enlaces.

Mientras escribes en el campo del mensaje, estos caracteres abren sugerencias junto al cursor:

- `@` al principio de una palabra sugiere roles. Escribe parte del nombre de un rol para acotar la lista. Al seleccionar uno se inserta una mención del rol.
- `#` al principio de una palabra sugiere canales. Al seleccionar uno se inserta una mención del canal.
- `{` sugiere etiquetas, incluso justo después de otro texto, por ejemplo `**{`.

Usa **↑** y **↓** para moverte por las sugerencias, **Intro** o **Tab** para insertar una y **Esc** para cerrar la lista. También puedes hacer clic en una sugerencia.

**Vista previa en Discord**, debajo de los ajustes, muestra cómo se verá el mensaje, con cada etiqueta sustituida por datos de ejemplo.

## Etiquetas {#tags}

Las etiquetas son marcadores entre llaves. Al enviar una notificación, Disping sustituye cada etiqueta por su valor. Las etiquetas que no existen para la plataforma se dejan tal cual en el mensaje.

Las etiquetas también funcionan en el texto del autor, el título y la descripción del embed. Consulta [Embeds](/docs/notifications/embeds).

### Etiquetas para todas las plataformas {#tags-for-every-platform}

<table>
<thead><tr><th>Etiqueta</th><th>Se sustituye por</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>Una mención del rol seleccionado para la cuenta, o nada si no hay ningún rol seleccionado</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>El nombre de usuario de la cuenta</td></tr>
<tr><td><code>{author.username}</code></td><td>El nombre de usuario de la cuenta</td></tr>
<tr><td><code>{author.name}</code></td><td>El nombre visible de la cuenta, o su nombre de usuario si no tiene</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>El nombre visible seguido del nombre de usuario, por ejemplo <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>La URL del avatar de la cuenta</td></tr>
<tr><td><code>{post.title}</code></td><td>El título del post, vídeo o directo</td></tr>
<tr><td><code>{post.description}</code></td><td>La descripción del post, vídeo o directo</td></tr>
<tr><td><code>{post.link}</code></td><td>El enlace al post, vídeo o directo</td></tr>
<tr><td><code>{link}</code></td><td>Igual que <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Etiqueta</th><th>Se sustituye por</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>El título del vídeo</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> si es un estreno o vídeo en directo; <code>post</code> en los demás casos</td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> si es un estreno o vídeo en directo; <code>just posted</code> en los demás casos</td></tr>
</tbody>
</table>

### Twitch y Kick {#twitch-and-kick}

<table>
<thead><tr><th>Etiqueta</th><th>Se sustituye por</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>El título del directo</td></tr>
<tr><td><code>{game}</code></td><td>La categoría del directo, o <code>Just Chatting</code> si no hay ninguna</td></tr>
<tr><td><code>{category}</code></td><td>Igual que <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code> seguido de la categoría, o <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>Igual que <code>{formattedCategory}</code>, con la categoría en negrita</td></tr>
<tr><td><code>{viewers}</code></td><td>El número de espectadores, por ejemplo <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>El número de espectadores abreviado, por ejemplo <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Etiqueta</th><th>Se sustituye por</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>La primera línea de la descripción del vídeo, o el título del LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> o <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> o <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>El número de espectadores del LIVE, por ejemplo <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>El número de espectadores abreviado, por ejemplo <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X no tiene más etiquetas que las comunes a todas las plataformas.

### Bluesky

Bluesky no tiene más etiquetas que las comunes a todas las plataformas.

### Rumble

<table>
<thead><tr><th>Etiqueta</th><th>Se sustituye por</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>El título del vídeo o directo</td></tr>
</tbody>
</table>

### Mastodon

Mastodon no tiene más etiquetas que las comunes a todas las plataformas.
