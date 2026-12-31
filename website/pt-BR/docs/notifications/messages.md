# Mensagens personalizadas

Cada conta acompanhada tem sua própria mensagem de notificação. Esta página explica como editá-la e lista as tags que você pode usar.

## Editar a mensagem {#edit-the-message}

1. Clique na conta na lista de contas.
2. Edite o texto na seção **Mensagem**.
3. Clique em **Salvar alterações**.

A mensagem deve ter entre **5 e 1500 caracteres**. Depois que as tags são preenchidas, mensagens com mais de 2000 caracteres, o limite do Discord, são encurtadas para caber. A prévia abaixo das configurações é atualizada enquanto você digita.

## Mensagens padrão {#default-messages}

Se você não mudar a mensagem, o Disping usa a padrão da plataforma:

<table>
<thead><tr><th>Plataforma</th><th>Mensagem padrão</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code> seguido de <code>{post.link}</code> em uma nova linha</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code> seguido de <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code> seguido de <code>{post.link}</code></td></tr>
</tbody>
</table>

## Formatação {#formatting}

A mensagem é publicada como uma mensagem normal do Discord, então o Markdown do Discord se aplica: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` e links.

Ao digitar no campo da mensagem, estes caracteres abrem sugestões ao lado do cursor:

- `@` no início de uma palavra sugere cargos. Digite parte do nome de um cargo para refinar a lista. Selecionar um insere uma menção ao cargo.
- `#` no início de uma palavra sugere canais. Selecionar um insere uma menção ao canal.
- `{` sugere tags, mesmo logo depois de outro texto, por exemplo `**{`.

Use **↑** e **↓** para percorrer as sugestões, **Enter** ou **Tab** para inserir uma e **Esc** para fechar a lista. Você também pode clicar em uma sugestão.

**Prévia no Discord**, abaixo das configurações, mostra como a mensagem vai ficar, com cada tag substituída por dados de exemplo.

## Tags

Tags são marcadores entre chaves. Quando uma notificação é enviada, o Disping substitui cada tag pelo valor correspondente. As tags que não existem para a plataforma permanecem na mensagem sem alteração.

As tags também funcionam no texto do autor, no título e na descrição do embed. Consulte [Embeds](/docs/notifications/embeds).

### Tags para todas as plataformas {#tags-for-every-platform}

<table>
<thead><tr><th>Tag</th><th>Substituída por</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>Uma menção ao cargo selecionado para a conta, ou nada se nenhum cargo estiver selecionado</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>O nome de usuário da conta</td></tr>
<tr><td><code>{author.username}</code></td><td>O nome de usuário da conta</td></tr>
<tr><td><code>{author.name}</code></td><td>O nome de exibição da conta, ou o nome de usuário se ela não tiver um</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>O nome de exibição seguido do nome de usuário, por exemplo <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>O URL do avatar da conta</td></tr>
<tr><td><code>{post.title}</code></td><td>O título do post, vídeo ou live</td></tr>
<tr><td><code>{post.description}</code></td><td>A descrição do post, vídeo ou live</td></tr>
<tr><td><code>{post.link}</code></td><td>O link do post, vídeo ou live</td></tr>
<tr><td><code>{link}</code></td><td>O mesmo que <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Tag</th><th>Substituída por</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>O título do vídeo</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> para uma estreia ou vídeo ao vivo; <code>post</code> nos demais casos</td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> para uma estreia ou vídeo ao vivo; <code>just posted</code> nos demais casos</td></tr>
</tbody>
</table>

### Twitch e Kick {#twitch-and-kick}

<table>
<thead><tr><th>Tag</th><th>Substituída por</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>O título da live</td></tr>
<tr><td><code>{game}</code></td><td>A categoria da live, ou <code>Just Chatting</code> se nenhuma estiver definida</td></tr>
<tr><td><code>{category}</code></td><td>O mesmo que <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code> seguido da categoria, ou <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>O mesmo que <code>{formattedCategory}</code>, com a categoria em negrito</td></tr>
<tr><td><code>{viewers}</code></td><td>O número de espectadores, por exemplo <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>O número de espectadores abreviado, por exemplo <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Tag</th><th>Substituída por</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>A primeira linha da legenda do vídeo, ou o título da LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> ou <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> ou <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>O número de espectadores da LIVE, por exemplo <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>O número de espectadores abreviado, por exemplo <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X não tem outras tags além das que valem para todas as plataformas.

### Bluesky

Bluesky não tem outras tags além das que valem para todas as plataformas.

### Rumble

<table>
<thead><tr><th>Tag</th><th>Substituída por</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>O título do vídeo ou da live</td></tr>
</tbody>
</table>

### Mastodon

Mastodon não tem outras tags além das que valem para todas as plataformas.
