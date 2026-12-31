# Nadzorna ploča

Na [nadzornoj ploči](/dashboard) postavljaš Disping. Ova stranica opisuje njezin raspored.

## Prijava {#logging-in}

Klikni **Prijava** i autoriziraj putem Discorda. Disping traži opsege `identify` i `guilds`. Oni mu omogućuju čitanje tvog Discord profila i popisa poslužitelja na kojima se nalaziš. Ne čita tvoje poruke ni adresu e-pošte.

## Popis poslužitelja {#server-list}

Nadzorna ploča prikazuje poslužitelje na kojima je Disping prisutan i na kojima si vlasnik ili imaš dozvolu **Upravljanje poslužiteljem** ili **Administrator**.

Svaka kartica poslužitelja prikazuje tvoju ulogu na poslužitelju, koliko računa prati (ili **Još nije postavljeno**), značku **Premium** ako poslužitelj ima [Premium](/docs/premium) i crveni broj računa **s greškom** ako neki ne mogu objavljivati.

Ako imaš pretplatu Premium, kartice poslužitelja prikazuju **Uključi Premium** dok imaš slobodnih Premium poslužitelja. Izbornik ⋯ sadrži **Ukloni Premium** na poslužitelju na kojem je uključen. Premještanje Premiuma na drugi poslužitelj oslobađa mjesto. Pogledaj [Korištenje Premiuma na poslužitelju](/docs/premium#using-premium-on-a-server).

Izbornik profila u gornjem desnom kutu sadrži **Upravljanje naplatom** ako plaćaš karticom.

- Klikni poslužitelj da ga otvoriš. Otvara se na prvoj platformi koja ima praćene račune.
- Klikni **Osvježi popis** za osvježavanje popisa, na primjer nakon pozivanja Dispinga ili promjene dozvola.
- Klikni **Pozovi Disping** za dodavanje Dispinga na drugi poslužitelj. Pogledaj [Pozivanje Dispinga](/docs/getting-started/invite).

Na uskim zaslonima **Osvježi popis** i **Pozovi Disping** prikazuju se kao gumbi s ikonama.

## Stranica poslužitelja {#server-page}

Stranica poslužitelja ima ove dijelove:

- **Zaglavlje**: strelica za povratak na popis poslužitelja, izbornik poslužitelja, **Prilagodi bota** i **Prati račun**. Izbornik prikazuje tvoje ostale poslužitelje te sadrži **Pozovi Disping** i **Svi poslužitelji**.
- **Računi s greškom**: ako neki račun ne može objavljivati, crvena traka prikazuje koliko ih je i zašto, uz gumb koji otvara prvi. Pogledaj [Status računa](/docs/notifications#account-status).
- **Kartice platformi**: jedna kartica po platformi, s brojem praćenih računa. Crvena točka označava platforme s računima s greškom. X ima značku **Beta**; na poslužiteljima bez Premiuma pri praćenju X računa prikazuje se da je X tijekom beta faze dostupan samo uz Premium. Na mobitelu povuci kartice ili dodirni strelice na rubovima da vidiš više platformi.
- **Popis računa**: svaki redak prikazuje račun, kanal u kojem objavljuje, ulogu koju spominje i status. Računi su poredani po imenu. Koristi polje za pretraživanje za filtriranje popisa; pritisni **Esc** ili klikni **×** da ga očistiš.

## Postavke računa {#account-settings}

Klikni račun da otvoriš njegove postavke. Na širokom zaslonu otvaraju se u bočnoj ploči pokraj popisa, a na mobitelu preko cijelog zaslona s karticama **Postavke** i **Pregled**.

Postavke su grupirane u odjeljke:

- **Gdje objavljivati**: kanal i uloga za spominjanje. Pogledaj [Praćenje računa](/docs/notifications#change-the-channel-or-role).
- **Poruka**: tekst poruke. Pogledaj [Prilagođene poruke](/docs/notifications/messages).
- **O čemu obavijestiti**: vrste sadržaja (samo YouTube) i filtri ključnih riječi. Pogledaj [Filtri ključnih riječi](/docs/notifications#keyword-filters).
- **Embed**: embed ispod poruke. Pogledaj [Embedovi](/docs/notifications/embeds).
- **Napredno**: webhook, crosspostanje, niti i događaji uživo. Pogledaj [Napredne opcije](/docs/notifications/advanced).

**Gdje objavljivati** i **Poruka** uvijek su otvoreni. Klikni nazive ostalih odjeljaka da ih proširiš ili sažmeš. Plava točka pokraj naziva odjeljka znači da ima nespremljene promjene; crvena točka znači da ima grešku, a taj se odjeljak otvara automatski. Prijeđi pokazivačem preko ikone ⓘ pokraj postavke ili je fokusiraj da vidiš čemu služi.

Popisi kanala i uloga mogu se pretraživati: otvori popis i tipkaj ili ga fokusiraj i počni tipkati.

Ispod postavki (na mobitelu na kartici **Pregled**) **Pregled u Discordu** prikazuje kako će obavijest izgledati, s oglednim podacima za oznake poput `{post.title}`. Klikni **Pošalji probu** za objavu prave.

Kad klikneš drugi račun dok je ploča otvorena, ona zadržava položaj pomicanja i proširene odjeljke, pa možeš usporediti istu postavku na više računa. Zatvaranje ploče to poništava.

## Odabir više računa {#selecting-several-accounts}

Na širokom zaslonu koristi potvrdne okvire na popisu računa. Na mobitelu prvo dodirni **Odaberi**. Kad su računi odabrani, pojavljuje se traka s opcijama:

- **Ponovno učitaj**: osvježava ime i avatar svakog računa s platforme.
- **Izbriši**: nakon potvrde prestaje pratiti svaki račun.
- **Očisti**: poništava odabir.

## Nespremljene promjene {#unsaved-changes}

Ako promijeniš postavke računa ili [prilagođeni identitet](/docs/custom-identity) i pokušaš napustiti stranicu, nadzorna ploča pita želiš li odbaciti promjene. Klikni **Nastavi uređivati** da ostaneš ili **Odbaci** da odeš bez spremanja.
