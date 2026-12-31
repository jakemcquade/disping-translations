# Własna tożsamość

Wymaga Disping Premium.

Własna tożsamość nadaje Disping osobną nazwę, awatar i bio na jednym serwerze. Używają jej wszystkie wiadomości publikowane przez Disping na tym serwerze, także powiadomienia.

## Skonfiguruj własną tożsamość {#set-up-a-custom-identity}

1. Otwórz serwer w [panelu](/dashboard).
2. Kliknij **Dostosuj bota** w nagłówku.
3. W sekcji **Awatar** kliknij **Prześlij** lub upuść obraz na awatar albo kliknij **Użyj ikony serwera**.
4. W oknie **Przytnij awatar** przeciągnij obraz, aby go ustawić, i użyj opcji **Powiększenie**, aby go przeskalować. Kliknij **Zastosuj**.
5. Wypełnij pole **Nazwa** i opcjonalnie **Opis**.
6. Sprawdź podgląd na kartach **Wiadomość** i **Profil**.
7. Kliknij **Zapisz zmiany**.

Zmiana jest widoczna na Discordzie w ciągu kilku sekund.

## Wymagania i limity {#requirements-and-limits}

<table>
<thead><tr><th>Pole</th><th>Limit</th></tr></thead>
<tbody>
<tr><td>Awatar</td><td>PNG, JPEG, WebP lub GIF, do 8 MB. Disping przycina obraz do kwadratu i go kompresuje. W przypadku plików GIF używana jest pierwsza klatka.</td></tr>
<tr><td>Nazwa</td><td>Do 32 znaków. Nazwy zawierające „discord”, „clyde”, „system”, „@everyone” lub „@here” albo złożone wyłącznie z pustych znaków są niedozwolone.</td></tr>
<tr><td>Opis</td><td>Do 190 znaków.</td></tr>
</tbody>
</table>

- Bez Premium nadal możesz na tej stronie wypróbować tożsamość i zobaczyć podgląd. Przycisk zapisu ma wtedy napis **Odblokuj z Premium** i otwiera stronę zakupu. Jeśli możesz jeszcze rozpocząć darmowy okres próbny, ma napis **Rozpocznij 14-dniowy darmowy okres próbny** i od razu otwiera płatność.
- Własna nazwa wymaga uprawnienia **Zmień pseudonim**. Jeśli go brakuje, strona pokazuje ostrzeżenie z przyciskiem **Napraw uprawnienie**. Awatar i bio można zapisać bez niego.
- Zmiany można zapisywać raz na 30 sekund.

## Zresetuj lub usuń tożsamość {#reset-or-remove-the-identity}

- **Przywróć domyślny** pod awatarem usuwa własny awatar. Puste pole **Nazwa** lub **Opis** oznacza domyślną nazwę lub brak bio. Zapisz, aby zastosować.
- **Resetuj** w stopce odrzuca niezapisane zmiany.
- **Usuń tożsamość** przywraca Disping domyślną nazwę, awatar i bio oraz usuwa zapisaną tożsamość.

## Uwagi {#notes}

- Powiadomienia wysyłane przez [własny webhook](/docs/notifications/webhooks) zachowują nazwę i awatar webhooka.
- Po zakończeniu Premium Disping wraca do domyślnego wyglądu. Tożsamość pozostaje zapisana i zostanie przywrócona po odnowieniu Premium. Zobacz [Gdy Premium się kończy](/docs/premium#when-premium-ends).
