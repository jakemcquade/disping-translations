# Kick

Disping publikuje powiadomienie, gdy śledzony streamer na Kick rozpoczyna transmisję.

## Akceptowane formaty {#accepted-formats}

Wpisz nazwę kanału, czyli część po `kick.com/`, z `@` lub bez.

## Co wywołuje powiadomienie {#what-triggers-a-notification}

Rozpoczęcie transmisji. Disping sprawdza śledzone kanały Kick po kolei, więc opóźnienie zależy od liczby kanałów Kick śledzonych na wszystkich serwerach.

## Podczas transmisji {#while-the-stream-is-live}

Świeżo rozpoczęta transmisja często pokazuje 0 widzów. Po około 5 minutach Disping jednorazowo aktualizuje powiadomienie o bieżącą liczbę widzów, tytuł i grę.

## Po zakończeniu transmisji {#when-the-stream-ends}

Po zakończeniu transmisji Disping edytuje powiadomienie, aby pokazać, jak długo trwała i ilu miała widzów w szczycie, na przykład „🔴 Was live for 3h 12m · peak 1.4k viewers”. Obraz podglądu transmisji jest usuwany. Edycja nikogo nie pinguje. Disping zauważa koniec w ciągu kilku minut.

## Opcje {#options}

- [Utwórz wydarzenie na żywo](/docs/notifications/advanced#create-live-event): obsługiwane.
- [Utwórz wątek](/docs/notifications/advanced#create-thread): obsługiwane.

## Tagi {#tags}

Kick obsługuje tagi dla wszystkich platform oraz `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}` i `{formattedViewers}`. Zobacz [Tagi Twitch i Kick](/docs/notifications/messages#twitch-and-kick).
