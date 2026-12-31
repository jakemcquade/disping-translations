# Zapraszanie Dispinga

Ta strona wyjaśnia, jak dodać Disping do serwera Discord i jakich uprawnień używa.

## Jak zaprosić bota {#invite-steps}

Potrzebujesz na serwerze uprawnienia **Zarządzanie serwerem**.

1. Otwórz [panel](/dashboard) i zaloguj się przez Discord.
2. Kliknij **Zaproś Disping**.
3. W oknie Discorda wybierz serwer i kliknij **Kontynuuj**.
4. Sprawdź uprawnienia i kliknij **Autoryzuj**.
5. Po powrocie do panelu kliknij **Odśwież listę**, jeśli serwer jeszcze się nie pojawił.

Na stronie serwera możesz też otworzyć przełącznik serwerów i wybrać **Zaproś Disping**. Proces jest taki sam.

## Wymagane uprawnienia {#permissions-requested}

Link zaproszenia prosi o te uprawnienia dla roli Disping.

<table>
<thead><tr><th>Uprawnienie</th><th>Do czego służy</th></tr></thead>
<tbody>
<tr><td>Wyświetlanie kanałów</td><td>Widzenie kanału, w którym publikowane jest powiadomienie. Wymagane.</td></tr>
<tr><td>Wysyłanie wiadomości</td><td>Publikowanie powiadomień. Wymagane.</td></tr>
<tr><td>Wysyłanie wiadomości w wątkach</td><td>Publikowanie powiadomień w wątkach i postach na forum.</td></tr>
<tr><td>Osadzanie linków</td><td>Wyświetlanie embeda dołączonego do każdego powiadomienia.</td></tr>
<tr><td>Używanie zewnętrznych emoji</td><td>Wyświetlanie emoji Disping w wiadomościach i przyciskach.</td></tr>
<tr><td>Wzmianki @everyone, @here i wszystkich ról</td><td>Oznaczanie <code>@everyone</code>, <code>@here</code> lub roli, która nie ma włączonej opcji „Zezwól wszystkim na @wzmiankowanie tej roli”.</td></tr>
<tr><td>Tworzenie publicznych wątków</td><td><a href="/docs/notifications/advanced#create-thread">Utwórz wątek</a>.</td></tr>
<tr><td>Zarządzanie wydarzeniami</td><td><a href="/docs/notifications/advanced#create-live-event">Utwórz wydarzenie na żywo</a>.</td></tr>
<tr><td>Zmień pseudonim</td><td>Ustawianie <a href="/docs/custom-identity">własnej nazwy</a>.</td></tr>
<tr><td>Załączanie plików</td><td>Zawarte w linku zaproszenia.</td></tr>
</tbody>
</table>

Aby crosspostować powiadomienia wysyłane przez [własny webhook](/docs/notifications/webhooks), nadaj też roli Disping uprawnienie **Zarządzanie wiadomościami** na tym kanale ogłoszeń.

Jeśli Disping został dodany do serwera, zanim te uprawnienia trafiły do linku zaproszenia, jego roli może brakować niektórych z nich. Nadaj je roli Disping w **Ustawienia serwera** → **Role** albo zaproś Disping ponownie z panelu, aby je zaktualizować.

## Uprawnienia kanału {#channel-permissions}

Uprawnienia kanału są stosowane po uprawnieniach roli. Jeśli kanał odmawia Disping uprawnienia **Wyświetlanie kanału** lub **Wysyłanie wiadomości**, bot nie może tam publikować, nawet jeśli jego rola na to pozwala. Panel oznacza takie kanały komunikatem „Brak uprawnień: Wyświetlanie kanału” lub „Brak uprawnień: Wysyłanie wiadomości”.

Jeśli uprawnienia zmienią się po konfiguracji, zobacz [Rozwiązywanie problemów](/docs/troubleshooting).
