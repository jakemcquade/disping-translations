# Paneli

[Paneli](/dashboard) është vendi ku konfiguron Disping. Kjo faqe përshkruan si është ndërtuar.

## Hyrja {#logging-in}

Kliko **Hyr** dhe autorizo me Discord. Disping kërkon qasjet `identify` dhe `guilds`. Ato i lejojnë të lexojë profilin tënd në Discord dhe listën e serverëve ku je. Nuk i lexon mesazhet apo adresën tënde të emailit.

## Lista e serverëve {#server-list}

Paneli liston serverët ku Disping është i pranishëm dhe ku ti je pronari ose ke lejen **Manage Server** ose **Administrator**.

Çdo kartë serveri tregon rolin tënd në server, sa llogari ndjek (ose **Ende i pakonfiguruar**), një shenjë **Premium** nëse serveri ka [Premium](/docs/premium), dhe me të kuqe numrin e llogarive që **dështojnë** nëse ndonjëra nuk mund të postojë.

Nëse ke një abonim Premium, kartat e serverëve shfaqin **Aktivizo Premium** për sa kohë të kanë mbetur serverë Premium. Menyja ⋯ ka **Hiq Premium** te serveri ku e ke aktivizuar. Kalimi i Premium te një server tjetër e liron vendin. Shiko [Përdorimi i Premium në një server](/docs/premium#using-premium-on-a-server).

Menyja e profilit, lart djathtas, ka **Menaxho faturimin** kur abonohesh me kartë.

- Kliko një server për ta hapur. Hapet te platforma e parë që ka llogari të ndjekura.
- Kliko **Rifresko listën** për të rifreskuar listën, për shembull pasi të ftosh Disping ose të ndryshosh lejet e tua.
- Kliko **Fto Disping** për ta shtuar Disping në një server tjetër. Shiko [Ftesa e Disping](/docs/getting-started/invite).

Në ekrane të ngushta, **Rifresko listën** dhe **Fto Disping** shfaqen si butona me ikona.

## Faqja e serverit {#server-page}

Faqja e serverit ka këto pjesë:

- **Koka e faqes**: një shigjetë për t'u kthyer te lista e serverëve, ndërruesi i serverëve, **Personalizo botin** dhe **Ndiq llogari**. Ndërruesi liston serverët e tu të tjerë dhe ka edhe **Fto Disping** e **Të gjithë serverët**.
- **Llogaritë që dështojnë**: nëse ndonjë llogari nuk mund të postojë, një shirit i kuq tregon sa janë dhe pse, me një buton që hap të parën. Shiko [Statusi i llogarisë](/docs/notifications#account-status).
- **Skedat e platformave**: një skedë për platformë, me numrin e llogarive të ndjekura. Një pikë e kuqe shënon platformat me llogari që dështojnë. X ka një shenjë **Beta**; në serverë pa Premium, kur ndjek një llogari X shfaqet se X është vetëm për Premium gjatë beta-s. Në telefon, rrëshqit skedat ose prek shigjetat në skaje për të parë më shumë platforma.
- **Lista e llogarive**: çdo rresht tregon llogarinë, kanalin ku poston, rolin që përmend dhe statusin e saj. Llogaritë renditen sipas emrit. Përdor fushën e kërkimit për të filtruar listën; shtyp **Esc** ose kliko **×** për ta pastruar.

## Cilësimet e llogarisë {#account-settings}

Kliko një llogari për të hapur cilësimet e saj. Në një ekran të gjerë hapen në një panel anësor pranë listës; në telefon hapen në ekran të plotë me skedat **Cilësimet** dhe **Pamja paraprake**.

Cilësimet janë të grupuara në seksione:

- **Ku të postohet**: kanali dhe roli që përmendet. Shiko [Ndjekja e një llogarie](/docs/notifications#change-the-channel-or-role).
- **Mesazhi**: teksti i mesazhit. Shiko [Mesazhe të personalizuara](/docs/notifications/messages).
- **Për çfarë të njoftohet**: llojet e përmbajtjes (vetëm YouTube) dhe filtrat e fjalëve kyçe. Shiko [Filtrat e fjalëve kyçe](/docs/notifications#keyword-filters).
- **Embed**: embed-i poshtë mesazhit. Shiko [Embed-et](/docs/notifications/embeds).
- **Të avancuara**: webhook-u, crosspost-i, thread-et dhe eventet live. Shiko [Opsione të avancuara](/docs/notifications/advanced).

**Ku të postohet** dhe **Mesazhi** janë gjithmonë të hapura. Kliko emrat e seksioneve të tjera për t'i zgjeruar ose mbyllur. Një pikë blu pranë emrit të një seksioni do të thotë se ka ndryshime të paruajtura; një pikë e kuqe do të thotë se ka një gabim, dhe ai seksion hapet automatikisht. Vendos kursorin mbi ikonën ⓘ pranë një cilësimi, ose fokusoje, për të parë çfarë bën.

Listat e kanaleve dhe roleve mund të kërkohen: hap listën dhe shkruaj, ose fokusoje dhe fillo të shkruash.

Poshtë cilësimeve (në telefon, te skeda **Pamja paraprake**), **Pamja paraprake në Discord** tregon si do të duket njoftimi, me të dhëna shembull për etiketat si `{post.title}`. Kliko **Dërgo provë** për të postuar një të vërtetë.

Kur klikon një llogari tjetër ndërsa paneli është i hapur, ai ruan pozicionin e lëvizjes dhe seksionet e zgjeruara, që të krahasosh të njëjtin cilësim mes llogarive. Mbyllja e panelit e rikthen këtë në fillim.

## Zgjedhja e disa llogarive {#selecting-several-accounts}

Në një ekran të gjerë, përdor kutitë e zgjedhjes në listën e llogarive. Në telefon, prek më parë **Zgjidh**. Kur ka llogari të zgjedhura, shfaqet një shirit me:

- **Ringarko**: rifreskon emrin dhe avatarin e çdo llogarie nga platforma.
- **Fshi**: ndalon ndjekjen e çdo llogarie, pas konfirmimit.
- **Pastro**: pastron zgjedhjen.

## Ndryshime të paruajtura {#unsaved-changes}

Nëse ndryshon cilësimet e një llogarie ose [identitetin e personalizuar](/docs/custom-identity) dhe përpiqesh të largohesh nga faqja, paneli të pyet nëse do t'i hedhësh poshtë ndryshimet. Kliko **Vazhdo redaktimin** për të qëndruar, ose **Hidhi poshtë** për të dalë pa ruajtur.
