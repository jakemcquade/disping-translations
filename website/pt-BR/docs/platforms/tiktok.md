# TikTok

O Disping publica uma notificação quando um criador do TikTok acompanhado publica um novo vídeo ou inicia uma LIVE.

## Formatos aceitos {#accepted-formats}

Informe o nome de usuário, a parte depois de `tiktok.com/@`, com ou sem `@`. Um link completo de perfil, como `https://www.tiktok.com/@username`, também funciona.

O nome de usuário nem sempre é igual ao nome mostrado no perfil. Se o Disping não encontrar uma conta, copie o nome de usuário do link do perfil.

## O que gera uma notificação {#what-triggers-a-notification}

- **Um novo vídeo.** Os vídeos publicados nas últimas 6 horas são anunciados uma vez.
- **O início de uma LIVE.** Cada live é anunciada uma vez, com o título e o número de espectadores.

O Disping verifica as contas do TikTok periodicamente em vez de receber as novidades na hora. As contas que publicaram ou transmitiram recentemente são verificadas a cada 1 a 3 minutos, e as que estão paradas há muito tempo, com menos frequência. Uma notificação pode chegar alguns minutos depois do vídeo ou do início da live. Em servidores com [Premium](/docs/premium), todas as contas do TikTok são verificadas mais ou menos uma vez por minuto.

## Filtragem {#filtering}

Nas configurações da conta, expanda **Sobre o que notificar**. As opções **Vídeos** e **Lives (LIVE)** definem o que publica uma notificação. As duas vêm ativadas por padrão, e pelo menos uma deve continuar ativada.

## Opções {#options}

- [Criar evento ao vivo](/docs/notifications/advanced#create-live-event) é compatível com LIVEs.
- [Criar tópico](/docs/notifications/advanced#create-thread) é compatível.

## Tags

O TikTok aceita as tags para todas as plataformas, além das que estão abaixo. Consulte [Tags de mensagem](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Tag</th><th>Substituída por</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>A primeira linha da legenda do vídeo, ou o título da LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> ou <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> ou <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>O número de espectadores da LIVE no momento do anúncio, por exemplo <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>O número de espectadores abreviado, por exemplo <code>1.5k</code></td></tr>
</tbody>
</table>
