# Rozwiązywanie problemów

Ta strona opisuje typowe problemy, ich przyczyny i rozwiązania. Jeśli wygląda na to, że Disping nie działa u nikogo, sprawdź [stronę statusu](/status).

## Powiadomienia nie docierają {#notifications-dont-arrive}

Sprawdź po kolei:

1. **Konto jest aktywne.** Wstrzymane konta nie publikują powiadomień. Zobacz [Status konta](/docs/notifications#account-status).
2. **Disping może publikować na kanale.** Jeśli konto ma status **Nie publikuje**, najedź na niego, aby zobaczyć powód. W ustawieniach konta przy kanale nie powinno być „Brak uprawnień: Wyświetlanie kanału” ani „Brak uprawnień: Wysyłanie wiadomości”. Popraw uprawnienia kanału dla Disping. Zobacz [Uprawnienia kanału](/docs/getting-started/invite#channel-permissions).
3. **Kanał nadal istnieje.** Jeśli kanał usunięto, wybierz nowy i zapisz.
4. **Post jest świeży.** Filmy z YouTube i Rumble oraz posty z Mastodona starsze niż 6 godzin nie wywołują powiadomień.
5. **Platforma jest sprawdzana po kolei.** TikTok, Kick, Rumble i Mastodon są sprawdzane konto po koncie lub kanał po kanale, więc ich powiadomienia mogą się opóźniać. Na serwerach [Premium](/docs/premium) są sprawdzane mniej więcej raz na minutę. Zobacz [strony platform](/docs/platforms/youtube).
6. **Żaden filtr słów kluczowych nie pomija posta.** Sprawdź [filtry słów kluczowych](/docs/notifications#keyword-filters) konta.
7. **Test działa.** Kliknij **Wyślij test**. Jeśli test dociera, a prawdziwe powiadomienia nie, problem leży prawdopodobnie po stronie platformy. Zapytaj na [serwerze wsparcia](/support).

## Rola nie jest oznaczana {#the-role-isnt-mentioned}

- Wiadomość musi zawierać `{role}`. Domyślne wiadomości go zawierają.
- Rolę musi dać się oznaczyć: włącz w roli opcję „Zezwól wszystkim na @wzmiankowanie tej roli” lub nadaj Disping uprawnienie **Wzmianki @everyone, @here i wszystkich ról**. Panel oznacza role, których Disping nie może wzmiankować, adnotacją „Brak uprawnień”.
- Wiadomości testowe nigdy nie pingują. Sprawdź na prawdziwym powiadomieniu.

## Wątek, wydarzenie lub crosspost nie powstaje {#the-thread-event-or-crosspost-isnt-created}

- Wątki wymagają uprawnienia **Tworzenie publicznych wątków** oraz kanału tekstowego lub kanału ogłoszeń.
- Wydarzenia na żywo wymagają uprawnienia **Zarządzanie wydarzeniami**. Są obsługiwane dla premier i filmów na żywo na YouTube oraz transmisji na Twitchu, Kicku i Rumble.
- Crossposting wymaga kanału ogłoszeń. W przypadku powiadomień wysyłanych przez własny webhook wymaga też uprawnienia **Zarządzanie wiadomościami**.

Zobacz [Opcje zaawansowane](/docs/notifications/advanced).

## Własna nazwa nie jest stosowana {#the-custom-name-isnt-applied}

Disping potrzebuje uprawnienia **Zmień pseudonim**. Jeśli go brakuje, strona „Dostosuj bota” pokazuje ostrzeżenie z przyciskiem **Napraw uprawnienie**. Awatar i bio działają bez tego uprawnienia. Zobacz [Własna tożsamość](/docs/custom-identity).

## Powiadomienia mają złą nazwę lub awatar {#notifications-use-the-wrong-name-or-avatar}

- Jeśli konto ma [własny webhook](/docs/notifications/webhooks), powiadomienia używają nazwy i awatara webhooka, a nie Disping ani własnej tożsamości.
- Jeśli webhook usunięto, powiadomienia są publikowane jako Disping. Wklej nowy adres URL webhooka lub wyczyść pole.

## Serwer nie pojawia się w panelu {#a-server-doesnt-appear-in-the-dashboard}

- Musisz być właścicielem tego serwera albo mieć na nim uprawnienie **Zarządzanie serwerem** lub **Administrator**.
- Disping musi być na serwerze. Zobacz [Zapraszanie Dispinga](/docs/getting-started/invite).
- Kliknij **Odśwież listę** na liście serwerów, aby ją odświeżyć.

## Wysyłanie testu nie działa {#send-test-doesnt-work}

- Wysłanie testu wymaga [głosu na Disping na top.gg](/vote) oddanego w ciągu ostatnich 12 godzin, chyba że serwer ma [Premium](/docs/premium).
- Możesz wysłać jeden test co 15 sekund.
- Konto musi mieć zapisany kanał.

## Nie można dodać konta {#adding-an-account-fails}

- Sprawdź format na [stronie platformy](/docs/platforms/youtube).
- Na platformie mógł zostać osiągnięty limit kont: 12 na platformę, 64 z [Premium](/docs/premium) lub 200 z Pro.
- X jest w fazie beta dostępny tylko w Premium, do 12 kont w Premium, 25 w Pro i 3 podczas darmowego okresu próbnego. Zobacz [X (Twitter)](/docs/platforms/x#availability).
