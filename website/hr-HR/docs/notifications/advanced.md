# Napredne opcije

Ova stranica opisuje opcije u odjeljku **Napredno** postavki računa. Klikni **Napredno** da ga proširiš.

Za polje **Webhook** pogledaj [Prilagođeni webhookovi](/docs/notifications/webhooks).

## Crosspost

Kada je **Crosspost** uključen, Disping svaku novu obavijest prosljeđuje, pa je primaju i poslužitelji koji prate kanal.

- Zahtijeva [Disping Premium](/docs/premium). Ako Premium završi, obavijesti se više ne crosspostaju.
- Dostupno samo kada je odabrani kanal kanal za objave. Za ostale kanale prekidač je onemogućen.
- Obavijesti poslane putem [prilagođenog webhooka](/docs/notifications/webhooks) trebaju dozvolu **Upravljanje porukama** da bi se proslijedile.

## Stvori nit {#create-thread}

Kada je uključeno **Stvori nit**, Disping na svakoj novoj obavijesti pokreće nit pod nazivom „Discussion”. Nit se arhivira nakon 60 minuta bez aktivnosti.

- Dostupno za sve platforme.
- Radi u tekstualnim kanalima i kanalima za objave.
- Zahtijeva dozvolu **Stvaranje javnih niti**. Ako je Disping nema, obavijest se svejedno objavljuje, bez niti.

## Stvori događaj uživo {#create-live-event}

Kada je uključeno **Stvori događaj uživo**, Disping stvara zakazani Discord događaj kada račun krene uživo. Događaj se zove `[LIVE]`, a zatim slijedi korisničko ime, vodi na prijenos i koristi sličicu prijenosa kao sliku. Kraj je zakazan dva sata nakon početka.

- Dostupno za YouTube, Twitch, Kick, TikTok i Rumble. Na YouTubeu se događaji stvaraju samo za premijere i videozapise uživo. Na Rumbleu se stvaraju samo za prijenose uživo.
- Zahtijeva dozvolu **Upravljanje događajima**. Ako je Disping nema, obavijest se svejedno objavljuje, bez događaja.

Opcija se prikazuje samo na platformama koje je podržavaju.
