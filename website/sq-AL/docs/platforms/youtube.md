# YouTube

Disping poston një njoftim kur një kanal YouTube i ndjekur ngarkon një video ose Short, nis një premierë ose del live. Mund të zgjedhësh për cilat prej tyre do të njoftohesh.

## Formatet e pranuara {#accepted-formats}

Shkruaj një nga këto te **Emri i përdoruesit**:

- Identifikuesin e kanalit, me ose pa `@`, për shembull `@example`
- ID-në e kanalit, që fillon me `UC`
- Emrin e një URL-je të vjetër të personalizuar, pjesën pas `youtube.com/c/`

## Çfarë sjell një njoftim {#what-triggers-a-notification}

- Një video ose Short i ri.
- Një premierë ose video live. Në këtë rast mesazhi i parazgjedhur thotë "is premiering" në vend të "just posted". Si parazgjedhje, kjo ndodh kur planifikohet. Shiko [Transmetimet e planifikuara dhe premierat](/docs/platforms/youtube#scheduled-streams-and-premieres).

Mund ta çaktivizosh secilën prej tyre te [Filtrimi](/docs/platforms/youtube#filtering).

Njoftimet dërgohen në kohë reale: YouTube ia dërgon Disping çdo video të re sapo publikohet, dhe Disping e poston menjëherë. Vetëm videot e publikuara në 6 orët e fundit sjellin njoftim.

Nëse YouTube dërgon një përditësim për një video që ka tashmë njoftim, për shembull pas ndryshimit të titullit, Disping ndryshon njoftimin ekzistues në vend që të postojë një të ri. Njoftimet për videot e fshira nuk ndryshohen.

## Filtrimi {#filtering}

Te cilësimet e llogarisë, zgjero **Për çfarë të njoftohet**. Çelësat **Video**, **Transmetime live** dhe **Shorts** përcaktojnë cilat ngarkime postojnë njoftim. Të tre janë aktivë si parazgjedhje, dhe të paktën një duhet të mbetet aktiv.

<table>
<thead><tr><th>Cilësimi</th><th>Përfshin</th></tr></thead>
<tbody>
<tr><td>Video</td><td>Ngarkimet e zakonshme dhe premierat.</td></tr>
<tr><td>Transmetime live</td><td>Transmetimet live, edhe ato të planifikuara. Regjistrimi i një transmetimi të përfunduar llogaritet si transmetim live, ndaj nuk sjell një njoftim të dytë.</td></tr>
<tr><td>Shorts</td><td>Videot e postuara si YouTube Shorts.</td></tr>
</tbody>
</table>

Për shembull, çaktivizo **Shorts** për të marrë vetëm video dhe transmetime live, ose çaktivizo **Video** dhe **Shorts** për të marrë vetëm transmetime live. Nëse Disping nuk mund ta dallojë nëse një ngarkim është Short, e trajton si video të zakonshme.

## Transmetimet e planifikuara dhe premierat {#scheduled-streams-and-premieres}

Si parazgjedhje, Disping poston një transmetim të planifikuar ose premierë sapo krijuesi e planifikon. Për ta postuar kur të fillojë, aktivizo **Prit derisa të nisë** te **Për çfarë të njoftohet**.

Me këtë cilësim aktiv, Disping fillon të kontrollojë 10 minuta para orarit të planifikuar dhe poston brenda pak minutash pasi transmetimi del live. Nëse transmetimi anulohet, ose nuk ka filluar 12 orë pas orarit të planifikuar, nuk postohet asnjë njoftim.

## Opsionet {#options}

- [Krijo thread](/docs/notifications/advanced#create-thread) mbështetet.
- [Krijo event live](/docs/notifications/advanced#create-live-event) mbështetet për premiera dhe video live.

## Etiketat {#tags}

YouTube mbështet etiketat për të gjitha platformat, si dhe `{title}`, `{postType}` dhe `{postTypeWithGrammar}`. Shiko [Etiketat e YouTube](/docs/notifications/messages#youtube).
