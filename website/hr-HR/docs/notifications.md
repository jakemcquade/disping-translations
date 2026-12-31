# Praćenje računa

Ova stranica objašnjava kako pratiti račun, promijeniti kamo idu njegove obavijesti, isprobati ih i prestati ga pratiti.

## Praćenje računa {#track-an-account}

1. Otvori svoj poslužitelj na [nadzornoj ploči](/dashboard).
2. Odaberi karticu platforme, na primjer **YouTube**.
3. Klikni **Prati račun** (na mobitelu: **Prati**).
4. U polje **Korisničko ime** unesi račun. Svaka [stranica platforme](/docs/platforms/youtube) navodi prihvaćene oblike.
5. U polju **Kanal** odaberi kanal za objavljivanje obavijesti. Možeš tipkati za pretraživanje popisa.
6. Klikni **Pošalji**.

Disping traži račun na platformi. Ako ga ne pronađe, prozor prikazuje grešku i ništa se ne sprema.

Kanali na kojima Dispingu nedostaje **Pregled kanala** ili **Slanje poruka** označeni su na popisu kanala. Pogledaj [Pozivanje Dispinga](/docs/getting-started/invite#channel-permissions).

## Ograničenja {#limits}

Poslužitelj može besplatno pratiti do **12 računa po platformi**, **64** uz [Disping Premium](/docs/premium) ili **200** uz Pro. Računi dodani prije promjene ograničenja i dalje rade; samo ne možeš dodati nove na toj platformi dok ih ne bude manje od 12.

X tijekom beta faze ima vlastita ograničenja: dostupan je samo uz Premium, do **12** računa uz Premium, **25** uz Pro i **3** tijekom besplatnog probnog razdoblja. Pogledaj [X (Twitter)](/docs/platforms/x#availability).

## Promjena kanala ili uloge {#change-the-channel-or-role}

1. Klikni račun na popisu računa.
2. U odjeljku **Gdje objavljivati** odaberi novi **Kanal** i po želji ulogu za spominjanje u polju **Uloga**. Oba se popisa mogu pretraživati tipkanjem.
3. Klikni **Spremi promjene** (na mobitelu: **Spremi**).

Uloga se umeće na mjesto gdje poruka sadrži `{role}`. Zadana poruka svake platforme počinje s `{role}`. Ako je odabrana uloga `@everyone` poslužitelja, obavijest spominje `@everyone`.

Uloge koje Disping ne može spomenuti označene su s „Nedostaju dopuštenja”. Da ih spominje, na ulozi uključi „Dopusti svima da @spominju ovu ulogu” ili Dispingu daj dozvolu **Spominjanje @everyone, @here i svih uloga**.

## Filtri ključnih riječi {#keyword-filters}

Proširi **O čemu obavijestiti** da ograničiš koje objave pokreću obavijest:

- **Obavijesti samo ako spominje**: Disping objavljuje samo kada objava spominje barem jednu od ovih ključnih riječi.
- **Preskoči ako spominje**: Disping preskače svaku objavu koja spominje jednu od ovih ključnih riječi, čak i ako odgovara i ključnoj riječi iznad.

Ključne riječi odvoji zarezima. Disping provjerava naslov i opis objave i ne razlikuje velika i mala slova. Ostavi oba polja prazna za obavijest o svakoj objavi. Testne poruke zanemaruju filtre ključnih riječi.

## Slanje testne poruke {#send-a-test-message}

U postavkama računa klikni **Pošalji probu**. Disping objavljuje testnu obavijest u odabranom kanalu.

- Test koristi najnoviju objavu ili prijenos računa ako su dostupni, a inače oglednu objavu.
- Testne poruke nikoga ne pingaju, čak ni ako poruka sadrži ulogu, `@everyone` ili `@here`.
- Za slanje testa potreban je [glas za Disping na top.gg](/vote) u posljednjih 12 sati, osim ako poslužitelj ima [Premium](/docs/premium).
- Možeš poslati jedan test svakih 15 sekundi.

Spremi promjene prije testiranja. Test koristi spremljene postavke, a ne nespremljene izmjene.

## Status računa {#account-status}

Popis računa svaki račun prikazuje kao **Aktivno**, **Pauzirano** ili **Ne objavljuje**. Disping ne objavljuje obavijesti za pauzirane račune.

**Ne objavljuje** znači da posljednju obavijest za račun nije bilo moguće poslati. Prijeđi pokazivačem preko statusa da vidiš razlog, na primjer „Missing Send Messages in #alerts” ili „Channel was deleted or Disping can't see it”. Ploča s postavkama računa prikazuje cijeli razlog. Riješi problem, a zatim klikni **Spremi promjene**: spremanje ponovno provjerava kanal i uklanja upozorenje.

Prijeđi pokazivačem preko **Aktivno** da vidiš kada je Disping zadnji put objavio za taj račun.

Kada neki račun na poslužitelju ima status **Ne objavljuje**, stranica poslužitelja iznad kartica platformi prikazuje crvenu traku s brojem računa s greškom i razlogom. Njezin gumb otvara prvi takav račun. Kartice platformi s takvim računima imaju crvenu točku, a kartica poslužitelja na popisu prikazuje njihov broj.

## Ponovno učitavanje računa {#reload-an-account}

Ponovno učitavanje osvježava prikazano ime i avatar računa s platforme. Odaberi jedan ili više računa i klikni **Ponovno učitaj** na traci odabira. Pogledaj [Odabir više računa](/docs/getting-started/dashboard#selecting-several-accounts).

## Prestani pratiti {#stop-tracking}

- Jedan račun: otvori njegove postavke, klikni **Izbriši**, a zatim **Prestani pratiti**.
- Više računa: odaberi ih, klikni **Izbriši** na traci odabira, a zatim **Prestani pratiti**.

To se ne može poništiti. Da ponovno pratiš račun, dodaj ga iznova.
