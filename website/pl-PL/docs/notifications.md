# Śledzenie konta

Ta strona wyjaśnia, jak śledzić konto, zmienić miejsce publikacji jego powiadomień, przetestować je i przestać śledzić.

## Śledź konto {#track-an-account}

1. Otwórz swój serwer w [panelu](/dashboard).
2. Wybierz kartę platformy, na przykład **YouTube**.
3. Kliknij **Śledź konto** (na telefonie: **Śledź**).
4. W polu **Nazwa użytkownika** wpisz konto. Każda [strona platformy](/docs/platforms/youtube) podaje akceptowane formaty.
5. W polu **Kanał** wybierz kanał, w którym mają być publikowane powiadomienia. Możesz pisać, aby przeszukać listę.
6. Kliknij **Wyślij**.

Disping wyszukuje konto na platformie. Jeśli go nie znajdzie, okno pokaże błąd i nic nie zostanie zapisane.

Kanały, na których Disping nie ma uprawnienia **Wyświetlanie kanału** lub **Wysyłanie wiadomości**, są oznaczone na liście kanałów. Zobacz [Zapraszanie Dispinga](/docs/getting-started/invite#channel-permissions).

## Limity {#limits}

Serwer może śledzić za darmo do **12 kont na platformę**, **64** z [Disping Premium](/docs/premium) lub **200** z Pro. Konta dodane przed zmianą limitu dalej działają; po prostu nie możesz dodać kolejnych na tej platformie, dopóki ich liczba nie spadnie poniżej 12.

X ma w fazie beta własne limity: jest dostępny tylko w Premium, do **12** kont w Premium, **25** w Pro i **3** podczas darmowego okresu próbnego. Zobacz [X (Twitter)](/docs/platforms/x#availability).

## Zmień kanał lub rolę {#change-the-channel-or-role}

1. Kliknij konto na liście kont.
2. W sekcji **Gdzie publikować** wybierz nowy **Kanał** i opcjonalnie oznaczaną rolę w polu **Rola**. Obie listy można przeszukiwać, pisząc.
3. Kliknij **Zapisz zmiany** (na telefonie: **Zapisz**).

Rola jest wstawiana tam, gdzie wiadomość zawiera `{role}`. Domyślna wiadomość każdej platformy zaczyna się od `{role}`. Jeśli wybrana rola to rola `@everyone` serwera, powiadomienie oznacza `@everyone`.

Role, których Disping nie może oznaczyć, mają adnotację „Brak uprawnień”. Aby je oznaczać, włącz w roli opcję „Zezwól wszystkim na @wzmiankowanie tej roli” lub nadaj Disping uprawnienie **Wzmianki @everyone, @here i wszystkich ról**.

## Filtry słów kluczowych {#keyword-filters}

Rozwiń **O czym powiadamiać**, aby ograniczyć, które posty wywołują powiadomienie:

- **Powiadamiaj tylko, jeśli wspomina**: Disping publikuje tylko wtedy, gdy post wspomina co najmniej jedno z tych słów kluczowych.
- **Pomiń, jeśli wspomina**: Disping pomija każdy post, który wspomina jedno z tych słów kluczowych, nawet jeśli pasuje też do słowa powyżej.

Oddzielaj słowa kluczowe przecinkami. Disping sprawdza tytuł i opis posta, bez rozróżniania wielkości liter. Zostaw oba pola puste, aby dostawać powiadomienie o każdym poście. Wiadomości testowe ignorują filtry słów kluczowych.

## Wyślij wiadomość testową {#send-a-test-message}

W ustawieniach konta kliknij **Wyślij test**. Disping opublikuje powiadomienie testowe na wybranym kanale.

- Test używa najnowszego posta lub transmisji konta, jeśli są dostępne, a w przeciwnym razie przykładowego posta.
- Wiadomości testowe nikogo nie pingują, nawet jeśli wiadomość zawiera rolę, `@everyone` lub `@here`.
- Wysłanie testu wymaga [głosu na Disping na top.gg](/vote) oddanego w ciągu ostatnich 12 godzin, chyba że serwer ma [Premium](/docs/premium).
- Możesz wysłać jeden test co 15 sekund.

Zapisz zmiany przed testem. Test używa zapisanych ustawień, a nie niezapisanych zmian.

## Status konta {#account-status}

Lista kont pokazuje przy każdym koncie status **Aktywne**, **Wstrzymane** lub **Nie publikuje**. Disping nie publikuje powiadomień dla wstrzymanych kont.

**Nie publikuje** oznacza, że nie udało się wysłać ostatniego powiadomienia dla konta. Najedź na status, aby zobaczyć powód, na przykład „Missing Send Messages in #alerts” lub „Channel was deleted or Disping can't see it”. Panel ustawień konta pokazuje pełny powód. Usuń problem, a potem kliknij **Zapisz zmiany**: zapisanie ponownie sprawdza kanał i usuwa ostrzeżenie.

Po najechaniu na **Aktywne** zobaczysz, kiedy Disping ostatnio opublikował coś dla tego konta.

Gdy jakieś konto na serwerze ma status **Nie publikuje**, strona serwera pokazuje nad kartami platform czerwony pasek z liczbą kont z błędami i powodem. Jego przycisk otwiera pierwsze takie konto. Karty platform z takimi kontami mają czerwoną kropkę, a karta serwera na liście serwerów pokazuje ich liczbę.

## Przeładuj konto {#reload-an-account}

Przeładowanie odświeża wyświetlaną nazwę i awatar konta z platformy. Zaznacz jedno lub więcej kont i kliknij **Odśwież** na pasku zaznaczenia. Zobacz [Zaznaczanie wielu kont](/docs/getting-started/dashboard#selecting-several-accounts).

## Przestań śledzić {#stop-tracking}

- Jedno konto: otwórz jego ustawienia, kliknij **Usuń**, a potem **Przestań śledzić**.
- Wiele kont: zaznacz je, kliknij **Usuń** na pasku zaznaczenia, a potem **Przestań śledzić**.

Tej operacji nie można cofnąć. Aby znów śledzić konto, dodaj je ponownie.
