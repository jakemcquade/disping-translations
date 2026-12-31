# Embedy

Każde powiadomienie może zawierać embed pod wiadomością. Ta strona opisuje ustawienia embeda.

## Pokaż lub ukryj embed {#show-or-hide-the-embed}

W ustawieniach konta rozwiń **Embed** i włącz lub wyłącz **Pokaż embed**. Gdy opcja jest wyłączona, Disping publikuje tylko wiadomość, a pozostałe ustawienia embeda są nieaktywne.

## Ustawienia embeda {#embed-settings}

<table>
<thead><tr><th>Ustawienie</th><th>Opis</th><th>Limit</th></tr></thead>
<tbody>
<tr><td>URL obrazu autora</td><td>Mały obraz obok tekstu autora. Użyj <code>{author.avatar}</code>, aby wstawić awatar konta.</td><td>256 znaków</td></tr>
<tr><td>Nazwa autora</td><td>Tekst na górze embeda. Obsługuje tagi.</td><td>256 znaków</td></tr>
<tr><td>Tytuł embeda</td><td>Tytuł embeda. Prowadzi do posta. Obsługuje tagi.</td><td>256 znaków</td></tr>
<tr><td>Opis embeda</td><td>Tekst pod tytułem. Obsługuje tagi.</td><td>4096 znaków</td></tr>
<tr><td>URL miniatury</td><td>Mały obraz w prawym górnym rogu embeda. Użyj <code>{author.avatar}</code>, aby wstawić awatar konta. Musi zaczynać się od <code>https://</code>.</td><td>512 znaków</td></tr>
<tr><td>Tekst stopki</td><td>Tekst na dole embeda. Obsługuje tagi. Jeśli pole jest puste, wyświetlana jest nazwa platformy.</td><td>1024 znaki</td></tr>
<tr><td>Pokaż obraz posta</td><td>Pokazuje miniaturę lub obraz posta jako duży obraz w embedzie. Wyłącz, aby powiadomienie było mniejsze.</td><td></td></tr>
<tr><td>Kolor embeda</td><td>Kolor paska po lewej stronie embeda.</td><td>Zobacz poniżej</td></tr>
</tbody>
</table>

Puste pola nie są wyświetlane. O tagach przeczytasz w sekcji [Własne wiadomości](/docs/notifications/messages#tags).

## Kolory {#colors}

Kliknij jedną z próbek koloru: Czerwony, Pomarańczowy, Żółty, Zielony, Niebieski, Fioletowy, Karmazynowy, Brązowy, Czarny, Ciemnoszary lub Biały. Aby użyć innego koloru, kliknij **Własny** i wybierz kolor. Wybrany kolor jest otoczony pierścieniem.

Jeśli nie wybrano koloru, Disping używa koloru platformy: czerwonego dla YouTube, fioletowego dla Twitcha i Mastodona, karmazynowego dla TikToka, zielonego dla Kicka i Rumble, niebieskiego dla Bluesky i prawie czarnego (<code>#0F1419</code>) dla X.

**Podgląd w Discordzie** pod ustawieniami pokazuje embed z przykładowymi danymi podczas edycji.

## Elementy, których nie można zmienić {#parts-you-cant-change}

- **Ikona stopki**: ikona platformy obok tekstu stopki.
- **Przycisk wyświetlania**: przycisk pod powiadomieniem, który otwiera post.
