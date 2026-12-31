# TikTok

Disping poster et varsel når en TikTok-skaper du følger, poster en ny video eller går LIVE.

## Godtatte formater {#accepted-formats}

Skriv inn brukernavnet, delen etter `tiktok.com/@`, med eller uten `@`. En fullstendig profillenke som `https://www.tiktok.com/@username` fungerer også.

Brukernavnet er ikke alltid det samme som navnet som vises på profilen. Hvis Disping ikke finner en konto, kopierer du brukernavnet fra profillenken.

## Hva som utløser et varsel {#what-triggers-a-notification}

- **En ny video.** Videoer som er postet de siste 6 timene, annonseres én gang.
- **Når noen går LIVE.** Hver sending annonseres én gang, med tittel og antall seere.

Disping sjekker TikTok-kontoer etter en tidsplan i stedet for å få oppdateringer umiddelbart. Kontoer som nylig har postet eller strømmet, sjekkes hvert 1. til 3. minutt, og kontoer som har vært stille lenge, sjekkes sjeldnere. Et varsel kan komme noen minutter etter videoen eller sendestart. På servere med [Premium](/docs/premium) sjekkes alle TikTok-kontoer omtrent én gang i minuttet.

## Filtrering {#filtering}

Utvid **Hva det varsles om** i innstillingene for kontoen. Bryterne **Videoer** og **LIVE-sendinger** bestemmer hva som poster et varsel. Begge er på som standard, og minst én må være på.

## Valg {#options}

- [Opprett live-arrangement](/docs/notifications/advanced#create-live-event) støttes for LIVE-sendinger.
- [Opprett tråd](/docs/notifications/advanced#create-thread) støttes.

## Tagger {#tags}

TikTok støtter taggene for alle plattformer, pluss dem nedenfor. Se [Meldingstagger](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Tagg</th><th>Erstattes med</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Den første linjen i videoteksten, eller tittelen på LIVE-sendingen</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> eller <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> eller <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Antall seere på LIVE-sendingen da den ble annonsert, for eksempel <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Antall seere i kortform, for eksempel <code>1.5k</code></td></tr>
</tbody>
</table>
