# Prilagođeni identitet

Zahtijeva Disping Premium.

Prilagođeni identitet Dispingu daje vlastito ime, avatar i biografiju na jednom poslužitelju. Koriste ga sve poruke koje Disping objavi na tom poslužitelju, uključujući obavijesti.

## Postavljanje prilagođenog identiteta {#set-up-a-custom-identity}

1. Otvori poslužitelj na [nadzornoj ploči](/dashboard).
2. Klikni **Prilagodi bota** u zaglavlju.
3. U odjeljku **Avatar** klikni **Učitaj** ili ispusti sliku na avatar, ili klikni **Koristi ikonu servera**.
4. U prozoru **Izreži avatar** povuci sliku da je namjestiš i koristi **Zum** za promjenu veličine. Klikni **Primijeni**.
5. Ispuni **Ime** i po želji **Opis**.
6. Provjeri pregled na karticama **Poruka** i **Profil**.
7. Klikni **Spremi promjene**.

Promjena je vidljiva na Discordu u roku od nekoliko sekundi.

## Zahtjevi i ograničenja {#requirements-and-limits}

<table>
<thead><tr><th>Polje</th><th>Ograničenje</th></tr></thead>
<tbody>
<tr><td>Avatar</td><td>PNG, JPEG, WebP ili GIF, do 8 MB. Disping sliku obrezuje na kvadrat i komprimira. Za GIF-ove se koristi prva sličica.</td></tr>
<tr><td>Ime</td><td>Do 32 znaka. Nisu dopuštena imena koja sadrže „discord”, „clyde”, „system”, „@everyone” ili „@here” ili se sastoje samo od praznih znakova.</td></tr>
<tr><td>Opis</td><td>Do 190 znakova.</td></tr>
</tbody>
</table>

- Bez Premiuma na stranici i dalje možeš isprobati identitet i vidjeti pregled. Gumb za spremanje prikazuje **Otključaj uz Premium** i otvara stranicu za kupnju. Ako još možeš započeti besplatno probno razdoblje, prikazuje **Započni besplatno probno razdoblje od 14 dana** i izravno otvara plaćanje.
- Prilagođeno ime zahtijeva dozvolu **Promijeni nadimak**. Ako nedostaje, stranica prikazuje upozorenje s gumbom **Popravi dopuštenje**. Avatar i biografija mogu se spremiti i bez nje.
- Promjene se mogu spremiti jednom svakih 30 sekundi.

## Vraćanje ili uklanjanje identiteta {#reset-or-remove-the-identity}

- **Vrati na zadano** ispod avatara uklanja prilagođeni avatar. Ako **Ime** ili **Opis** ostane prazno, koristi se zadano ime odnosno nema biografije. Spremi za primjenu.
- **Poništi** u podnožju odbacuje nespremljene promjene.
- **Ukloni identitet** vraća Dispingu zadano ime, avatar i biografiju te briše spremljeni identitet.

## Napomene {#notes}

- Obavijesti poslane putem [prilagođenog webhooka](/docs/notifications/webhooks) zadržavaju ime i avatar webhooka.
- Ako Premium završi, Disping se vraća na zadani izgled. Identitet ostaje spremljen i ponovno se primjenjuje kada se Premium obnovi. Pogledaj [Kada Premium završi](/docs/premium#when-premium-ends).
