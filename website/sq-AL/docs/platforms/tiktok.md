# TikTok

Disping poston një njoftim kur një krijues i ndjekur në TikTok poston një video të re ose del LIVE.

## Formatet e pranuara {#accepted-formats}

Shkruaj emrin e përdoruesit, pjesën pas `tiktok.com/@`, me ose pa `@`. Funksionon edhe një link i plotë profili si `https://www.tiktok.com/@username`.

Emri i përdoruesit nuk është gjithmonë i njëjtë me emrin e shfaqur në profil. Nëse Disping nuk e gjen një llogari, kopjo emrin e përdoruesit nga linku i profilit.

## Çfarë sjell një njoftim {#what-triggers-a-notification}

- **Një video e re.** Videot e postuara në 6 orët e fundit njoftohen një herë.
- **Dalja LIVE.** Çdo transmetim njoftohet një herë, me titullin dhe numrin e shikuesve.

Disping i kontrollon llogaritë TikTok sipas një orari, në vend që t'i marrë përditësimet menjëherë. Llogaritë që kanë postuar ose transmetuar së fundi kontrollohen çdo 1 deri në 3 minuta, ndërsa ato të heshtura prej kohësh kontrollohen më rrallë. Një njoftim mund të mbërrijë disa minuta pas videos ose nisjes së transmetimit. Në serverët me [Premium](/docs/premium), çdo llogari TikTok kontrollohet rreth një herë në minutë.

## Filtrimi {#filtering}

Te cilësimet e llogarisë, zgjero **Për çfarë të njoftohet**. Çelësat **Video** dhe **Transmetime LIVE** përcaktojnë çfarë poston njoftim. Të dy janë aktivë si parazgjedhje, dhe të paktën një duhet të mbetet aktiv.

## Opsionet {#options}

- [Krijo event live](/docs/notifications/advanced#create-live-event) mbështetet për transmetimet LIVE.
- [Krijo thread](/docs/notifications/advanced#create-thread) mbështetet.

## Etiketat {#tags}

TikTok mbështet etiketat për të gjitha platformat, si dhe ato më poshtë. Shiko [Etiketat e mesazhit](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Etiketa</th><th>Zëvendësohet me</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Rreshtin e parë të përshkrimit të videos, ose titullin e LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> ose <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> ose <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Numrin e shikuesve të LIVE kur u njoftua transmetimi, për shembull <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Numrin e shikuesve në formë të shkurtër, për shembull <code>1.5k</code></td></tr>
</tbody>
</table>
