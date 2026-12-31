# Свои сообщения

У каждого отслеживаемого аккаунта своё сообщение уведомления. На этой странице описано, как его изменить, и перечислены доступные теги.

## Как изменить сообщение {#edit-the-message}

1. Нажмите на аккаунт в списке аккаунтов.
2. Измените текст в разделе **Сообщение**.
3. Нажмите **Сохранить изменения**.

Длина сообщения должна быть **от 5 до 1500 символов**. Если после подстановки тегов сообщение длиннее 2000 символов (лимит Discord), оно сокращается. Предпросмотр под настройками обновляется по мере ввода.

## Стандартные сообщения {#default-messages}

Если не менять сообщение, Disping использует стандартное для платформы:

<table>
<thead><tr><th>Платформа</th><th>Стандартное сообщение</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code>, затем <code>{post.link}</code> с новой строки</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code>, затем <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code>, затем <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code>, затем <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code>, затем <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code>, затем <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code>, затем <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code>, затем <code>{post.link}</code></td></tr>
</tbody>
</table>

## Форматирование {#formatting}

Сообщение публикуется как обычное сообщение Discord, поэтому работает разметка Markdown из Discord: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~` и ссылки.

При вводе в поле сообщения эти символы открывают подсказки рядом с курсором:

- `@` в начале слова предлагает роли. Введите часть названия роли, чтобы сузить список. При выборе вставляется упоминание роли.
- `#` в начале слова предлагает каналы. При выборе вставляется упоминание канала.
- `{` предлагает теги, даже сразу после другого текста, например `**{`.

Используйте **↑** и **↓** для перемещения по подсказкам, **Enter** или **Tab** для вставки и **Esc**, чтобы закрыть список. На подсказку можно и нажать.

**Предпросмотр в Discord** под настройками показывает, как будет выглядеть сообщение, где вместо каждого тега подставлены примеры данных.

## Теги {#tags}

Теги — это заполнители в фигурных скобках. При отправке уведомления Disping заменяет каждый тег его значением. Теги, которых нет для платформы, остаются в сообщении без изменений.

Теги работают также в тексте автора, заголовке и описании эмбеда. Смотрите [Эмбеды](/docs/notifications/embeds).

### Теги для всех платформ {#tags-for-every-platform}

<table>
<thead><tr><th>Тег</th><th>На что заменяется</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>Упоминание роли, выбранной для аккаунта, или ничего, если роль не выбрана</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>Имя пользователя аккаунта</td></tr>
<tr><td><code>{author.username}</code></td><td>Имя пользователя аккаунта</td></tr>
<tr><td><code>{author.name}</code></td><td>Отображаемое имя аккаунта или имя пользователя, если его нет</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>Отображаемое имя, затем имя пользователя, например <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>URL аватара аккаунта</td></tr>
<tr><td><code>{post.title}</code></td><td>Название поста, видео или трансляции</td></tr>
<tr><td><code>{post.description}</code></td><td>Описание поста, видео или трансляции</td></tr>
<tr><td><code>{post.link}</code></td><td>Ссылка на пост, видео или трансляцию</td></tr>
<tr><td><code>{link}</code></td><td>То же, что <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Тег</th><th>На что заменяется</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Название видео</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> для премьеры или прямого эфира, иначе <code>post</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> для премьеры или прямого эфира, иначе <code>just posted</code></td></tr>
</tbody>
</table>

### Twitch и Kick {#twitch-and-kick}

<table>
<thead><tr><th>Тег</th><th>На что заменяется</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Название трансляции</td></tr>
<tr><td><code>{game}</code></td><td>Категория трансляции или <code>Just Chatting</code>, если она не задана</td></tr>
<tr><td><code>{category}</code></td><td>То же, что <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code>, затем категория, или <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>То же, что <code>{formattedCategory}</code>, но категория выделена жирным</td></tr>
<tr><td><code>{viewers}</code></td><td>Число зрителей, например <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Число зрителей в краткой форме, например <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Тег</th><th>На что заменяется</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Первая строка описания видео или название LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> или <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> или <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Число зрителей LIVE, например <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Число зрителей в краткой форме, например <code>1.5k</code></td></tr>
</tbody>
</table>

### X

У X нет тегов, кроме общих для всех платформ.

### Bluesky

У Bluesky нет тегов, кроме общих для всех платформ.

### Rumble

<table>
<thead><tr><th>Тег</th><th>На что заменяется</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Название видео или трансляции</td></tr>
</tbody>
</table>

### Mastodon

У Mastodon нет тегов, кроме общих для всех платформ.
