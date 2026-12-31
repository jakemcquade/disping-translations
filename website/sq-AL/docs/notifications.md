# Ndjekja e një llogarie

Kjo faqe shpjegon si të ndjekësh një llogari, të ndryshosh ku shkojnë njoftimet e saj, t'i testosh dhe të ndalosh ndjekjen.

## Ndjekja e një llogarie {#track-an-account}

1. Hap serverin tënd te [paneli](/dashboard).
2. Zgjidh skedën e platformës, për shembull **YouTube**.
3. Kliko **Ndiq llogari** (në telefon: **Ndiq**).
4. Te **Emri i përdoruesit**, shkruaj llogarinë. Çdo [faqe platforme](/docs/platforms/youtube) liston formatet e pranuara.
5. Te **Kanali**, zgjidh kanalin ku do të postohen njoftimet. Mund të shkruash për të kërkuar në listë.
6. Kliko **Dërgo**.

Disping e kërkon llogarinë në platformë. Nëse nuk e gjen, dritarja shfaq një gabim dhe asgjë nuk ruhet.

Kanalet ku Disping nuk ka **View Channel** ose **Send Messages** janë të shënuara në listën e kanaleve. Shiko [Ftesa e Disping](/docs/getting-started/invite#channel-permissions).

## Kufijtë {#limits}

Një server mund të ndjekë falas deri në **12 llogari për platformë**, **64** me [Disping Premium](/docs/premium), ose **200** me Pro. Llogaritë e shtuara para ndryshimit të kufirit vazhdojnë të punojnë; thjesht nuk mund të shtosh të tjera në atë platformë derisa të jenë më pak se 12.

X ka kufij të vetët gjatë beta-s: është vetëm për Premium, me deri në **12** llogari në Premium, **25** në Pro dhe **3** gjatë një prove falas. Shiko [X (Twitter)](/docs/platforms/x#availability).

## Ndryshimi i kanalit ose i rolit {#change-the-channel-or-role}

1. Kliko llogarinë në listën e llogarive.
2. Te **Ku të postohet**, zgjidh një **Kanali** të ri dhe, nëse do, një **Roli** për ta përmendur. Të dyja listat mund të kërkohen duke shkruar.
3. Kliko **Ruaj ndryshimet** (në telefon: **Ruaj**).

Roli vendoset aty ku mesazhi përmban `{role}`. Mesazhi i parazgjedhur i çdo platforme fillon me `{role}`. Nëse roli i zgjedhur është roli `@everyone` i serverit, njoftimi përmend `@everyone`.

Rolet që Disping nuk mund t'i përmendë janë të shënuara me "Mungojnë lejet". Për t'i përmendur, aktivizo "Allow anyone to @mention this role" te roli, ose jepi Disping lejen **Mention @everyone, @here, and All Roles**.

## Filtrat e fjalëve kyçe {#keyword-filters}

Zgjero **Për çfarë të njoftohet** për të kufizuar cilat postime sjellin njoftim:

- **Njofto vetëm nëse përmend**: Disping poston vetëm kur postimi përmend të paktën një nga këto fjalë kyçe.
- **Kapërce nëse përmend**: Disping kapërcen çdo postim që përmend një nga këto fjalë kyçe, edhe nëse përputhet me një fjalë kyçe më sipër.

Ndaji fjalët kyçe me presje. Disping kontrollon titullin dhe përshkrimin e postimit dhe nuk bën dallim mes shkronjave të mëdha e të vogla. Lëri të dyja fushat bosh për të marrë njoftim për çdo postim. Mesazhet e testimit i shpërfillin filtrat e fjalëve kyçe.

## Dërgimi i një mesazhi testimi {#send-a-test-message}

Te cilësimet e llogarisë, kliko **Dërgo provë**. Disping poston një njoftim testimi në kanalin e zgjedhur.

- Testi përdor postimin ose transmetimin më të fundit të llogarisë kur ka një të tillë, përndryshe një postim shembull.
- Mesazhet e testimit nuk njoftojnë askënd, edhe nëse mesazhi përmban një rol, `@everyone` ose `@here`.
- Për të dërguar një test duhet të kesh [votuar për Disping në top.gg](/vote) në 12 orët e fundit, përveç nëse serveri ka [Premium](/docs/premium).
- Mund të dërgosh një test çdo 15 sekonda.

Ruaji ndryshimet para se të testosh. Testi përdor cilësimet e ruajtura, jo ndryshimet e paruajtura.

## Statusi i llogarisë {#account-status}

Lista e llogarive e shfaq çdo llogari si **Aktive**, **Në pauzë** ose **Nuk poston**. Disping nuk poston njoftime për llogaritë në pauzë.

**Nuk poston** do të thotë se njoftimi i fundit për llogarinë nuk mundi të dërgohej. Vendos kursorin mbi status për të parë arsyen, për shembull "Missing Send Messages in #alerts" ose "Channel was deleted or Disping can't see it". Paneli i cilësimeve të llogarisë tregon arsyen e plotë. Zgjidhe problemin, pastaj kliko **Ruaj ndryshimet**: ruajtja e kontrollon përsëri kanalin dhe e heq paralajmërimin.

Vendos kursorin mbi **Aktive** për të parë kur postoi Disping për herë të fundit për llogarinë.

Kur ndonjë llogari në një server ka statusin **Nuk poston**, faqja e serverit shfaq mbi skedat e platformave një shirit të kuq me numrin e llogarive që dështojnë dhe arsyen. Butoni i tij hap llogarinë e parë që dështon. Skedat e platformave me llogari të tilla kanë një pikë të kuqe, dhe karta e serverit në listën e serverëve tregon numrin e tyre.

## Ringarkimi i një llogarie {#reload-an-account}

Ringarkimi rifreskon emrin e shfaqur dhe avatarin e llogarisë nga platforma. Zgjidh një ose më shumë llogari dhe kliko **Ringarko** në shiritin e zgjedhjes. Shiko [Zgjedhja e disa llogarive](/docs/getting-started/dashboard#selecting-several-accounts).

## Ndalo ndjekjen {#stop-tracking}

- Një llogari: hap cilësimet e saj, kliko **Fshi**, pastaj **Ndalo ndjekjen**.
- Disa llogari: zgjidhi, kliko **Fshi** në shiritin e zgjedhjes, pastaj **Ndalo ndjekjen**.

Ky veprim nuk mund të zhbëhet. Për ta ndjekur përsëri llogarinë, shtoje nga e para.
