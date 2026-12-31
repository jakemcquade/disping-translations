# Panel

W [panelu](/dashboard) konfigurujesz Disping. Ta strona opisuje jego układ.

## Logowanie {#logging-in}

Kliknij **Zaloguj się** i autoryzuj dostęp przez Discord. Disping prosi o zakresy `identify` i `guilds`. Pozwalają one odczytać Twój profil Discord i listę serwerów, na których jesteś. Bot nie czyta Twoich wiadomości ani adresu e-mail.

## Lista serwerów {#server-list}

Panel pokazuje serwery, na których jest Disping i których jesteś właścicielem lub na których masz uprawnienie **Zarządzanie serwerem** albo **Administrator**.

Każda karta serwera pokazuje Twoją rolę na serwerze, liczbę śledzonych kont (lub **Jeszcze nieskonfigurowany**), plakietkę **Premium**, jeśli serwer ma [Premium](/docs/premium), oraz czerwoną liczbę kont **z błędami**, jeśli niektóre nie mogą publikować.

Jeśli masz subskrypcję Premium, karty serwerów pokazują **Włącz Premium**, dopóki masz wolne serwery Premium. Menu ⋯ zawiera **Usuń Premium** na serwerze, na którym je włączono. Przeniesienie Premium na inny serwer zwalnia miejsce. Zobacz [Używanie Premium na serwerze](/docs/premium#using-premium-on-a-server).

Menu profilu w prawym górnym rogu zawiera **Zarządzaj płatnościami**, jeśli płacisz kartą.

- Kliknij serwer, aby go otworzyć. Otworzy się na pierwszej platformie ze śledzonymi kontami.
- Kliknij **Odśwież listę**, aby odświeżyć listę, na przykład po zaproszeniu Disping lub zmianie uprawnień.
- Kliknij **Zaproś Disping**, aby dodać Disping do kolejnego serwera. Zobacz [Zapraszanie Dispinga](/docs/getting-started/invite).

Na wąskich ekranach **Odśwież listę** i **Zaproś Disping** są widoczne jako przyciski z ikonami.

## Strona serwera {#server-page}

Strona serwera składa się z tych części:

- **Nagłówek**: strzałka powrotu do listy serwerów, przełącznik serwerów, **Dostosuj bota** i **Śledź konto**. Przełącznik pokazuje Twoje pozostałe serwery oraz opcje **Zaproś Disping** i **Wszystkie serwery**.
- **Konta z błędami**: jeśli jakieś konto nie może publikować, czerwony pasek pokazuje, ile ich jest i dlaczego, z przyciskiem otwierającym pierwsze z nich. Zobacz [Status konta](/docs/notifications#account-status).
- **Karty platform**: jedna karta na platformę, z liczbą śledzonych kont. Czerwona kropka oznacza platformy z kontami z błędami. X ma plakietkę **Beta**; na serwerach bez Premium przy próbie śledzenia konta X pojawia się informacja, że w fazie beta X jest dostępny tylko w Premium. Na telefonie przesuń karty lub dotknij strzałek przy krawędziach, aby zobaczyć więcej platform.
- **Lista kont**: każdy wiersz pokazuje konto, kanał, w którym publikuje, oznaczaną rolę i status. Konta są posortowane według nazwy. Użyj pola wyszukiwania, aby filtrować listę; naciśnij **Esc** lub kliknij **×**, aby je wyczyścić.

## Ustawienia konta {#account-settings}

Kliknij konto, aby otworzyć jego ustawienia. Na szerokim ekranie otwierają się w panelu bocznym obok listy, a na telefonie na pełnym ekranie z kartami **Ustawienia** i **Podgląd**.

Ustawienia są podzielone na sekcje:

- **Gdzie publikować**: kanał i oznaczana rola. Zobacz [Śledzenie konta](/docs/notifications#change-the-channel-or-role).
- **Wiadomość**: treść wiadomości. Zobacz [Własne wiadomości](/docs/notifications/messages).
- **O czym powiadamiać**: typy treści (tylko YouTube) i filtry słów kluczowych. Zobacz [Filtry słów kluczowych](/docs/notifications#keyword-filters).
- **Embed**: embed pod wiadomością. Zobacz [Embedy](/docs/notifications/embeds).
- **Zaawansowane**: webhook, crossposting, wątki i wydarzenia na żywo. Zobacz [Opcje zaawansowane](/docs/notifications/advanced).

**Gdzie publikować** i **Wiadomość** są zawsze otwarte. Kliknij nazwy pozostałych sekcji, aby je rozwinąć lub zwinąć. Niebieska kropka obok nazwy sekcji oznacza niezapisane zmiany; czerwona kropka oznacza błąd, a taka sekcja otwiera się automatycznie. Najedź na ikonę ⓘ obok ustawienia lub ustaw na niej fokus, aby zobaczyć, do czego służy.

Listy kanałów i ról można przeszukiwać: otwórz listę i pisz albo ustaw na niej fokus i zacznij pisać.

Pod ustawieniami (na telefonie na karcie **Podgląd**) **Podgląd w Discordzie** pokazuje, jak będzie wyglądać powiadomienie, z przykładowymi danymi dla tagów takich jak `{post.title}`. Kliknij **Wyślij test**, aby opublikować prawdziwe.

Gdy klikniesz inne konto przy otwartym panelu bocznym, zachowa on pozycję przewijania i rozwinięte sekcje, dzięki czemu porównasz to samo ustawienie na różnych kontach. Zamknięcie panelu to resetuje.

## Zaznaczanie wielu kont {#selecting-several-accounts}

Na szerokim ekranie użyj pól wyboru na liście kont. Na telefonie najpierw dotknij **Zaznacz**. Po zaznaczeniu kont pojawia się pasek z opcjami:

- **Odśwież**: odświeża nazwę i awatar każdego konta z platformy.
- **Usuń**: po potwierdzeniu przestaje śledzić każde konto.
- **Wyczyść**: czyści zaznaczenie.

## Niezapisane zmiany {#unsaved-changes}

Jeśli zmienisz ustawienia konta lub [własną tożsamość](/docs/custom-identity) i spróbujesz opuścić stronę, panel zapyta, czy odrzucić zmiany. Kliknij **Edytuj dalej**, aby zostać, lub **Odrzuć**, aby wyjść bez zapisywania.
