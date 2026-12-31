# Twitch

Disping publikuje powiadomienie, gdy śledzony streamer na Twitch rozpoczyna transmisję.

## Akceptowane formaty {#accepted-formats}

Wpisz nazwę użytkownika streamera na Twitchu, czyli część po `twitch.tv/`, z `@` lub bez.

## Co wywołuje powiadomienie {#what-triggers-a-notification}

Rozpoczęcie transmisji. Powiadomienia są wysyłane w czasie rzeczywistym: Twitch informuje Disping zaraz po rozpoczęciu transmisji, a Disping od razu publikuje.

## Podczas transmisji {#while-the-stream-is-live}

Świeżo rozpoczęta transmisja często pokazuje 0 widzów. Po około 5 minutach Disping jednorazowo aktualizuje powiadomienie o bieżącą liczbę widzów, tytuł i grę.

## Po zakończeniu transmisji {#when-the-stream-ends}

Po zakończeniu transmisji Disping edytuje powiadomienie, aby pokazać, jak długo trwała i ilu miała widzów w szczycie, na przykład „🔴 Was live for 3h 12m · peak 1.4k viewers”. Obraz podglądu transmisji jest usuwany. Edycja nikogo nie pinguje. Disping zauważa koniec w ciągu kilku minut.

## Opcje {#options}

- [Utwórz wątek](/docs/notifications/advanced#create-thread): obsługiwane.
- [Utwórz wydarzenie na żywo](/docs/notifications/advanced#create-live-event): obsługiwane.

## Tagi {#tags}

Twitch obsługuje tagi dla wszystkich platform oraz `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` i `{formattedViewers}`. Zobacz [Tagi Twitch i Kick](/docs/notifications/messages#twitch-and-kick).
