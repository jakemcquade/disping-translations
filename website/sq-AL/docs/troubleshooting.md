# Zgjidhja e problemeve

Kjo faqe liston problemet e zakonshme, shkaqet e tyre dhe si t'i zgjidhësh. Nëse Disping duket se nuk punon për askënd, kontrollo [faqen e statusit](/status).

## Njoftimet nuk mbërrijnë {#notifications-dont-arrive}

Kontrollo me radhë:

1. **Llogaria është aktive.** Llogaritë në pauzë nuk postojnë njoftime. Shiko [Statusi i llogarisë](/docs/notifications#account-status).
2. **Disping mund të postojë në kanal.** Nëse llogaria tregon **Nuk poston**, vendos kursorin mbi të për të parë arsyen. Te cilësimet e llogarisë, kanali nuk duhet të shfaqë "Mungojnë lejet: View Channel" ose "Mungojnë lejet: Send Messages". Rregullo lejet e kanalit për Disping. Shiko [Lejet e kanalit](/docs/getting-started/invite#channel-permissions).
3. **Kanali ekziston ende.** Nëse kanali u fshi, zgjidh një të ri dhe ruaj.
4. **Postimi është i freskët.** Videot e YouTube dhe Rumble dhe postimet e Mastodon më të vjetra se 6 orë nuk sjellin njoftime.
5. **Platforma kontrollohet me radhë.** TikTok, Kick, Rumble dhe Mastodon kontrollohen nga një llogari ose kanal në herë, ndaj njoftimet e tyre mund të vonohen. Në serverët [Premium](/docs/premium) kontrollohen rreth një herë në minutë. Shiko [faqet e platformave](/docs/platforms/youtube).
6. **Asnjë filtër fjalësh kyçe nuk e kapërcen postimin.** Kontrollo [filtrat e fjalëve kyçe](/docs/notifications#keyword-filters) të llogarisë.
7. **Një test funksionon.** Kliko **Dërgo provë**. Nëse testi mbërrin por njoftimet e vërteta jo, problemi ka gjasa të jetë te platforma. Pyet në [serverin e mbështetjes](/support).

## Roli nuk përmendet {#the-role-isnt-mentioned}

- Mesazhi duhet të përmbajë `{role}`. Mesazhet e parazgjedhura e përmbajnë.
- Roli duhet të jetë i përmendshëm: aktivizo "Allow anyone to @mention this role" te roli, ose jepi Disping lejen **Mention @everyone, @here, and All Roles**. Paneli i shënon rolet që Disping nuk mund t'i përmendë me "Mungojnë lejet".
- Mesazhet e testimit nuk njoftojnë kurrë askënd. Kontrollo me një njoftim të vërtetë.

## Thread-i, eventi ose crosspost-i nuk krijohet {#the-thread-event-or-crosspost-isnt-created}

- Thread-et kërkojnë lejen **Create Public Threads** dhe një kanal teksti ose njoftimesh.
- Eventet live kërkojnë lejen **Manage Events**. Mbështeten për premierat dhe videot live të YouTube dhe për transmetimet në Twitch, Kick dhe Rumble.
- Crosspost-i kërkon një kanal njoftimesh. Për njoftimet e dërguara përmes një webhook-u të personalizuar, kërkon edhe **Manage Messages**.

Shiko [Opsione të avancuara](/docs/notifications/advanced).

## Emri i personalizuar nuk zbatohet {#the-custom-name-isnt-applied}

Disping ka nevojë për lejen **Change Nickname**. Nëse mungon, faqja "Personalizo botin" shfaq një paralajmërim me butonin **Rregullo lejen**. Avatari dhe bio zbatohen pa këtë leje. Shiko [Identitet i personalizuar](/docs/custom-identity).

## Njoftimet përdorin emrin ose avatarin e gabuar {#notifications-use-the-wrong-name-or-avatar}

- Nëse llogaria ka një [webhook të personalizuar](/docs/notifications/webhooks), njoftimet përdorin emrin dhe avatarin e webhook-ut, jo ato të Disping apo të identitetit të personalizuar.
- Nëse webhook-u u fshi, njoftimet postohen si Disping. Ngjit një URL të re webhook-u ose pastro fushën.

## Një server nuk shfaqet te paneli {#a-server-doesnt-appear-in-the-dashboard}

- Duhet të jesh pronari i atij serveri, ose të kesh **Manage Server** ose **Administrator** në të.
- Disping duhet të jetë në server. Shiko [Ftesa e Disping](/docs/getting-started/invite).
- Kliko **Rifresko listën** në listën e serverëve për ta rifreskuar.

## Dërgimi i testit nuk funksionon {#send-test-doesnt-work}

- Për të dërguar një test duhet të kesh [votuar për Disping në top.gg](/vote) në 12 orët e fundit, përveç nëse serveri ka [Premium](/docs/premium).
- Mund të dërgosh një test çdo 15 sekonda.
- Llogaria duhet të ketë një kanal të ruajtur.

## Shtimi i një llogarie dështon {#adding-an-account-fails}

- Kontrollo formatin te [faqja e platformës](/docs/platforms/youtube).
- Platforma mund të ketë arritur kufirin e llogarive: 12 për platformë, 64 me [Premium](/docs/premium) ose 200 me Pro.
- X është vetëm për Premium gjatë beta-s, me deri në 12 llogari në Premium, 25 në Pro dhe 3 gjatë një prove falas. Shiko [X (Twitter)](/docs/platforms/x#availability).
