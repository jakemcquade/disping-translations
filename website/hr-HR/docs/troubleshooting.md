# Rješavanje problema

Ova stranica navodi česte probleme, njihove uzroke i rješenja. Ako se čini da Disping ne radi nikome, provjeri [stranicu statusa](/status).

## Obavijesti ne stižu {#notifications-dont-arrive}

Provjeri redom:

1. **Račun je aktivan.** Pauzirani računi ne objavljuju obavijesti. Pogledaj [Status računa](/docs/notifications#account-status).
2. **Disping može objavljivati u kanalu.** Ako račun prikazuje **Ne objavljuje**, prijeđi pokazivačem preko statusa da vidiš razlog. U postavkama računa uz kanal ne smije pisati „Nedostaju dopuštenja: Pregled kanala” ni „Nedostaju dopuštenja: Slanje poruka”. Ispravi dozvole kanala za Disping. Pogledaj [Dozvole kanala](/docs/getting-started/invite#channel-permissions).
3. **Kanal još postoji.** Ako je kanal izbrisan, odaberi novi i spremi.
4. **Objava je nedavna.** YouTube i Rumble videozapisi te Mastodon objave stariji od 6 sati ne pokreću obavijesti.
5. **Platforma se provjerava redom.** TikTok, Kick, Rumble i Mastodon provjeravaju se račun po račun ili kanal po kanal, pa njihove obavijesti mogu kasniti. Na [Premium](/docs/premium) poslužiteljima provjeravaju se otprilike jednom u minuti. Pogledaj [stranice platformi](/docs/platforms/youtube).
6. **Nijedan filtar ključnih riječi ne preskače objavu.** Provjeri [filtre ključnih riječi](/docs/notifications#keyword-filters) računa.
7. **Test radi.** Klikni **Pošalji probu**. Ako test stigne, a prave obavijesti ne, problem je vjerojatno na strani platforme. Pitaj na [poslužitelju za podršku](/support).

## Uloga se ne spominje {#the-role-isnt-mentioned}

- Poruka mora sadržavati `{role}`. Zadane poruke ga sadrže.
- Uloga se mora moći spominjati: na ulozi uključi „Dopusti svima da @spominju ovu ulogu” ili Dispingu daj dozvolu **Spominjanje @everyone, @here i svih uloga**. Nadzorna ploča uloge koje Disping ne može spomenuti označava s „Nedostaju dopuštenja”.
- Testne poruke nikada ne pingaju. Provjeri na pravoj obavijesti.

## Nit, događaj ili crosspost se ne stvara {#the-thread-event-or-crosspost-isnt-created}

- Niti zahtijevaju dozvolu **Stvaranje javnih niti** i tekstualni kanal ili kanal za objave.
- Događaji uživo zahtijevaju dozvolu **Upravljanje događajima**. Podržani su za YouTube premijere i videozapise uživo te za prijenose na platformama Twitch, Kick i Rumble.
- Crosspostanje zahtijeva kanal za objave. Za obavijesti poslane putem prilagođenog webhooka zahtijeva i **Upravljanje porukama**.

Pogledaj [Napredne opcije](/docs/notifications/advanced).

## Prilagođeno ime se ne primjenjuje {#the-custom-name-isnt-applied}

Disping treba dozvolu **Promijeni nadimak**. Ako nedostaje, stranica „Prilagodi bota” prikazuje upozorenje s gumbom **Popravi dopuštenje**. Avatar i biografija primjenjuju se bez te dozvole. Pogledaj [Prilagođeni identitet](/docs/custom-identity).

## Obavijesti koriste pogrešno ime ili avatar {#notifications-use-the-wrong-name-or-avatar}

- Ako račun ima [prilagođeni webhook](/docs/notifications/webhooks), obavijesti koriste ime i avatar webhooka, a ne Dispinga ni prilagođenog identiteta.
- Ako je webhook izbrisan, obavijesti se objavljuju kao Disping. Zalijepi URL novog webhooka ili očisti polje.

## Poslužitelj se ne prikazuje na nadzornoj ploči {#a-server-doesnt-appear-in-the-dashboard}

- Na tom poslužitelju moraš biti vlasnik ili imati **Upravljanje poslužiteljem** ili **Administrator**.
- Disping mora biti na poslužitelju. Pogledaj [Pozivanje Dispinga](/docs/getting-started/invite).
- Klikni **Osvježi popis** na popisu poslužitelja da ga osvježiš.

## Slanje testa ne radi {#send-test-doesnt-work}

- Za slanje testa potreban je [glas za Disping na top.gg](/vote) u posljednjih 12 sati, osim ako poslužitelj ima [Premium](/docs/premium).
- Možeš poslati jedan test svakih 15 sekundi.
- Račun mora imati spremljen kanal.

## Dodavanje računa ne uspijeva {#adding-an-account-fails}

- Provjeri oblik na [stranici platforme](/docs/platforms/youtube).
- Platforma je možda dosegnula ograničenje računa: 12 po platformi, 64 uz [Premium](/docs/premium) ili 200 uz Pro.
- X je tijekom beta faze dostupan samo uz Premium, do 12 računa uz Premium, 25 uz Pro i 3 tijekom besplatnog probnog razdoblja. Pogledaj [X (Twitter)](/docs/platforms/x#availability).
