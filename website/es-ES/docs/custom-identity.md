# Identidad personalizada

Requiere Disping Premium.

Una identidad personalizada le da a Disping su propio nombre, avatar y biografía en un servidor. Todos los mensajes que Disping publica en ese servidor la usan, incluidas las notificaciones.

## Configurar una identidad personalizada {#set-up-a-custom-identity}

1. Abre el servidor en el [panel](/dashboard).
2. Haz clic en **Personalizar bot** en la cabecera.
3. En **Avatar**, haz clic en **Subir** o arrastra una imagen al avatar, o haz clic en **Usar icono del servidor**.
4. En el diálogo **Recortar avatar**, arrastra la imagen para colocarla y usa **Zoom** para ajustar su tamaño. Haz clic en **Aplicar**.
5. Rellena **Nombre** y, si quieres, **Biografía**.
6. Revisa la vista previa en las pestañas **Mensaje** y **Perfil**.
7. Haz clic en **Guardar cambios**.

El cambio se ve en Discord en unos segundos.

## Requisitos y límites {#requirements-and-limits}

<table>
<thead><tr><th>Campo</th><th>Límite</th></tr></thead>
<tbody>
<tr><td>Avatar</td><td>PNG, JPEG, WebP o GIF, de hasta 8 MB. Disping la recorta en forma cuadrada y la comprime. De los GIF se usa el primer fotograma.</td></tr>
<tr><td>Nombre</td><td>Hasta 32 caracteres. No se permiten nombres que contengan «discord», «clyde», «system», «@everyone» o «@here», ni formados solo por caracteres en blanco.</td></tr>
<tr><td>Biografía</td><td>Hasta 190 caracteres.</td></tr>
</tbody>
</table>

- Sin Premium, puedes usar la página para probar una identidad y ver la vista previa. El botón de guardar dice **Desbloquear con Premium** y abre la página de compra. Si aún puedes empezar una prueba gratuita, dice **Probar 14 días gratis** y abre directamente el pago.
- Un nombre personalizado necesita el permiso **Cambiar apodo**. Si falta, la página muestra un aviso con el botón **Corregir permiso**. El avatar y la biografía se pueden guardar sin él.
- Los cambios se pueden guardar una vez cada 30 segundos.

## Restablecer o quitar la identidad {#reset-or-remove-the-identity}

- **Usar el predeterminado**, debajo del avatar, borra el avatar personalizado. Si dejas **Nombre** o **Biografía** en blanco, se usa el nombre predeterminado o ninguna biografía. Guarda para aplicarlo.
- **Restablecer**, en el pie, descarta los cambios sin guardar.
- **Quitar identidad** devuelve a Disping su nombre, avatar y biografía predeterminados y elimina la identidad guardada.

## Notas {#notes}

- Las notificaciones enviadas con un [webhook personalizado](/docs/notifications/webhooks) conservan el nombre y el avatar del webhook.
- Si Premium termina, Disping vuelve a su aspecto predeterminado. La identidad queda guardada y se aplica de nuevo cuando se renueva Premium. Consulta [Cuando termina Premium](/docs/premium#when-premium-ends).
