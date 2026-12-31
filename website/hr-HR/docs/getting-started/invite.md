# Pozivanje Dispinga

Ova stranica objašnjava kako dodati Disping na Discord poslužitelj i koje dozvole koristi.

## Koraci za pozivanje {#invite-steps}

Na poslužitelju ti treba dozvola **Upravljanje poslužiteljem**.

1. Otvori [nadzornu ploču](/dashboard) i prijavi se putem Discorda.
2. Klikni **Pozovi Disping**.
3. U prozoru Discorda odaberi poslužitelj i klikni **Nastavi**.
4. Pregledaj dozvole i klikni **Autoriziraj**.
5. Kad se vratiš na nadzornu ploču, klikni **Osvježi popis** ako se poslužitelj još ne prikazuje.

Na stranici poslužitelja možeš i otvoriti izbornik poslužitelja i odabrati **Pozovi Disping**. Postupak je isti.

## Tražene dozvole {#permissions-requested}

Poveznica za pozivanje traži ove dozvole za Dispingovu ulogu.

<table>
<thead><tr><th>Dozvola</th><th>Čemu služi</th></tr></thead>
<tbody>
<tr><td>Pregled kanala</td><td>Pristup kanalu u kojem se obavijest objavljuje. Obavezno.</td></tr>
<tr><td>Slanje poruka</td><td>Objavljivanje obavijesti. Obavezno.</td></tr>
<tr><td>Slanje poruka u nitima</td><td>Objavljivanje obavijesti u nitima i objavama na forumu.</td></tr>
<tr><td>Ugradnja poveznica</td><td>Prikaz embeda priloženog svakoj obavijesti.</td></tr>
<tr><td>Korištenje vanjskih emojija</td><td>Prikaz Dispingovih emojija u porukama i gumbima.</td></tr>
<tr><td>Spominjanje @everyone, @here i svih uloga</td><td>Spominjanje <code>@everyone</code>, <code>@here</code> ili uloge koja nema uključenu opciju „Dopusti svima da @spominju ovu ulogu”.</td></tr>
<tr><td>Stvaranje javnih niti</td><td><a href="/docs/notifications/advanced#create-thread">Stvori nit</a>.</td></tr>
<tr><td>Upravljanje događajima</td><td><a href="/docs/notifications/advanced#create-live-event">Stvori događaj uživo</a>.</td></tr>
<tr><td>Promijeni nadimak</td><td>Primjena <a href="/docs/custom-identity">prilagođenog imena</a>.</td></tr>
<tr><td>Prilaganje datoteka</td><td>Uključeno u poveznicu za pozivanje.</td></tr>
</tbody>
</table>

Za crosspostanje obavijesti poslanih putem [prilagođenog webhooka](/docs/notifications/webhooks) Dispingovoj ulozi daj i dozvolu **Upravljanje porukama** na tom kanalu za objave.

Ako je Disping dodan na tvoj poslužitelj prije nego što su te dozvole postale dio poveznice za pozivanje, njegovoj ulozi neke od njih možda nedostaju. Dodijeli ih Dispingovoj ulozi u **Postavke poslužitelja** → **Uloge** ili ponovno pozovi Disping s nadzorne ploče kako bi ih ažurirao.

## Dozvole kanala {#channel-permissions}

Dozvole kanala primjenjuju se nakon dozvola uloge. Ako kanal Dispingu uskraćuje **Pregled kanala** ili **Slanje poruka**, ondje ne može objavljivati, čak ni ako njegova uloga to dopušta. Nadzorna ploča takve kanale označava s „Nedostaju dopuštenja: Pregled kanala” ili „Nedostaju dopuštenja: Slanje poruka”.

Ako se dozvole promijene nakon postavljanja, pogledaj [Rješavanje problema](/docs/troubleshooting).
