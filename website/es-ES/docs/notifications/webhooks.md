# Webhooks personalizados

De forma predeterminada, Disping publica las notificaciones con su propia identidad. Con un webhook personalizado, las notificaciones de una cuenta se publican mediante un webhook de Discord, con el nombre y el avatar del webhook. Se configura por cuenta.

## Crear un webhook en Discord {#create-a-webhook-in-discord}

1. En Discord, abre los ajustes del canal donde quieres publicar.
2. Ve a **Integraciones** → **Webhooks** → **Nuevo webhook**.
3. Define el nombre y el avatar del webhook. Las notificaciones los usarán.
4. Haz clic en **Copiar URL del webhook**.

## Añadir el webhook a una cuenta {#add-the-webhook-to-an-account}

1. En el panel, haz clic en la cuenta.
2. Despliega **Avanzado** y pega la URL en **Webhook**. La URL se oculta con puntos; haz clic en el icono del ojo para mostrarla.
3. Asegúrate de que **Canal** sea el mismo canal que el del webhook.
4. Haz clic en **Guardar cambios**.

Para dejar de usar el webhook, vacía el campo y guarda.

## Requisitos {#requirements}

- La URL debe empezar por `https://discord.com/api/webhooks/` y tener como máximo 250 caracteres.
- Para añadir o cambiar un webhook se necesita [Disping Premium](/docs/premium).
- Los webhooks añadidos antes de que fueran una función Premium siguen funcionando en los servidores gratuitos y se pueden quitar. Cambiar uno por otro distinto requiere Premium.
- Si Premium termina, los webhooks ya configurados siguen funcionando.

## Comportamiento {#behavior}

- Si el canal seleccionado es un hilo, el webhook publica en ese hilo.
- Si falla la publicación con el webhook, por ejemplo porque se eliminó, Disping publica la notificación en el canal seleccionado con su propia identidad.
- Las notificaciones con webhook conservan el nombre y el avatar del webhook aunque el servidor tenga una [identidad personalizada](/docs/custom-identity).
- Disping edita las notificaciones de YouTube con el mismo webhook cuando cambian los datos de un vídeo, así que no elimines el webhook después de publicar.
