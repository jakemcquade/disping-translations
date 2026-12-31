# Rumble

Disping публикует уведомление, когда отслеживаемый канал Rumble загружает видео или выходит в эфир.

## Допустимые форматы {#accepted-formats}

Введите название канала, с `@` или без, либо вставьте URL канала, например `rumble.com/c/example` или `rumble.com/user/example`.

## Что вызывает уведомление {#what-triggers-a-notification}

Новое видео или трансляция. Видео старше 6 часов не вызывают уведомлений. Disping проверяет отслеживаемые каналы Rumble по очереди, поэтому задержка зависит от того, сколько каналов Rumble отслеживается на всех серверах.

## Параметры {#options}

- [Создавать событие трансляции](/docs/notifications/advanced#create-live-event) — поддерживается для трансляций.
- [Создавать ветку](/docs/notifications/advanced#create-thread) — поддерживается.

## Теги {#tags}

Rumble поддерживает [теги для всех платформ](/docs/notifications/messages#tags-for-every-platform), а также `{title}`. Смотрите [Теги Rumble](/docs/notifications/messages#rumble).
