# Prilagođeni webhookovi

Disping prema zadanim postavkama objavljuje obavijesti u svoje ime. Uz prilagođeni webhook obavijesti računa objavljuju se putem Discord webhooka, s njegovim imenom i avatarom. To se postavlja zasebno za svaki račun.

## Stvaranje webhooka na Discordu {#create-a-webhook-in-discord}

1. Na Discordu otvori postavke kanala u kojem želiš objavljivati.
2. Idi na **Integracije** → **Webhookovi** → **Novi webhook**.
3. Postavi ime i avatar webhooka. Obavijesti će ih koristiti.
4. Klikni **Kopiraj URL webhooka**.

## Dodavanje webhooka računu {#add-the-webhook-to-an-account}

1. Na nadzornoj ploči klikni račun.
2. Proširi **Napredno** i zalijepi URL u **Webhook**. URL je skriven točkicama; klikni ikonu oka da ga prikažeš.
3. Provjeri je li **Kanal** postavljen na isti kanal kao webhook.
4. Klikni **Spremi promjene**.

Da prestaneš koristiti webhook, očisti polje i spremi.

## Zahtjevi {#requirements}

- URL mora počinjati s `https://discord.com/api/webhooks/` i imati najviše 250 znakova.
- Dodavanje ili promjena webhooka zahtijeva [Disping Premium](/docs/premium).
- Webhookovi dodani prije nego što su postali Premium značajka i dalje rade na besplatnim poslužiteljima i mogu se ukloniti. Promjena u drugi webhook zahtijeva Premium.
- Ako Premium završi, već postavljeni webhookovi i dalje rade.

## Ponašanje {#behavior}

- Ako je odabrani kanal nit, webhook objavljuje u toj niti.
- Ako objava putem webhooka ne uspije, na primjer jer je webhook izbrisan, Disping obavijest objavljuje u odabranom kanalu u svoje ime.
- Obavijesti putem webhooka zadržavaju ime i avatar webhooka čak i kada poslužitelj ima [prilagođeni identitet](/docs/custom-identity).
- Disping uređuje YouTube obavijesti putem istog webhooka kada se podaci o videozapisu promijene, zato nemoj brisati webhook nakon objave.
