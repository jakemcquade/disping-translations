# Embeds

Cada notificação pode incluir um embed abaixo da mensagem. Esta página descreve as configurações do embed.

## Mostrar ou ocultar o embed {#show-or-hide-the-embed}

Nas configurações da conta, expanda **Embed** e ative ou desative **Mostrar embed**. Quando está desativado, o Disping publica apenas a mensagem, e as outras configurações do embed ficam indisponíveis.

## Configurações do embed {#embed-settings}

<table>
<thead><tr><th>Configuração</th><th>Descrição</th><th>Limite</th></tr></thead>
<tbody>
<tr><td>URL da imagem do autor</td><td>Uma imagem pequena ao lado do texto do autor. Use <code>{author.avatar}</code> para o avatar da conta.</td><td>256 caracteres</td></tr>
<tr><td>Nome do autor</td><td>Texto na parte superior do embed. Aceita tags.</td><td>256 caracteres</td></tr>
<tr><td>Título do embed</td><td>O título do embed. Leva ao post. Aceita tags.</td><td>256 caracteres</td></tr>
<tr><td>Descrição do embed</td><td>Texto abaixo do título. Aceita tags.</td><td>4096 caracteres</td></tr>
<tr><td>URL da miniatura</td><td>Uma imagem pequena no canto superior direito do embed. Use <code>{author.avatar}</code> para o avatar da conta. Deve começar com <code>https://</code>.</td><td>512 caracteres</td></tr>
<tr><td>Texto do rodapé</td><td>Texto na parte inferior do embed. Aceita tags. Se estiver vazio, o nome da plataforma é mostrado.</td><td>1024 caracteres</td></tr>
<tr><td>Mostrar imagem do post</td><td>Mostra a miniatura ou imagem do post como a imagem grande do embed. Desative para uma notificação menor.</td><td></td></tr>
<tr><td>Cor do embed</td><td>A cor da barra à esquerda do embed.</td><td>Veja abaixo</td></tr>
</tbody>
</table>

Campos vazios não são mostrados. Sobre as tags, consulte [Mensagens personalizadas](/docs/notifications/messages#tags).

## Cores {#colors}

Clique em uma das amostras de cor: Vermelho, Laranja, Amarelo, Verde, Azul, Roxo, Carmesim, Marrom, Preto, Cinza-escuro ou Branco. Para qualquer outra cor, clique em **Personalizada** e escolha uma. A cor selecionada tem um anel em volta.

Se nenhuma cor estiver selecionada, o Disping usa a cor da plataforma: vermelho para YouTube, roxo para Twitch e Mastodon, carmesim para TikTok, verde para Kick e Rumble, azul para Bluesky e quase preto (<code>#0F1419</code>) para X.

**Prévia no Discord**, abaixo das configurações, mostra o embed com dados de exemplo enquanto você o edita.

## Partes que você não pode mudar {#parts-you-cant-change}

- **Ícone do rodapé**: o ícone da plataforma, ao lado do texto do rodapé.
- **Botão de visualização**: um botão abaixo da notificação que abre o post.
