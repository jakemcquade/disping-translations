# Opsione të avancuara

Kjo faqe përshkruan opsionet te seksioni **Të avancuara** i cilësimeve të një llogarie. Kliko **Të avancuara** për ta zgjeruar.

Për fushën **Webhook**, shiko [Webhook-e të personalizuara](/docs/notifications/webhooks).

## Crosspost

Kur **Crosspost** është aktiv, Disping e shpërndan çdo njoftim të ri, kështu që e marrin edhe serverët që ndjekin kanalin.

- Kërkon [Disping Premium](/docs/premium). Nëse Premium përfundon, njoftimet nuk bëhen më crosspost.
- I disponueshëm vetëm kur kanali i zgjedhur është kanal njoftimesh. Për kanalet e tjera, çelësi është i çaktivizuar.
- Njoftimet e dërguara përmes një [webhook-u të personalizuar](/docs/notifications/webhooks) kanë nevojë për lejen **Manage Messages** që të shpërndahen.

## Krijo fije {#create-thread}

Kur **Krijo fije** është aktiv, Disping nis një thread me emrin "Discussion" në çdo njoftim të ri. Thread-i arkivohet pas 60 minutash pa aktivitet.

- I disponueshëm për të gjitha platformat.
- Punon në kanale teksti dhe kanale njoftimesh.
- Kërkon lejen **Create Public Threads**. Nëse Disping nuk e ka, njoftimi postohet gjithsesi, pa thread.

## Krijo event live {#create-live-event}

Kur **Krijo event live** është aktiv, Disping krijon një event të planifikuar në Discord kur llogaria del live. Eventi quhet `[LIVE]` i ndjekur nga emri i përdoruesit, të çon te transmetimi dhe përdor miniaturën e tij si figurë. Është planifikuar të mbarojë dy orë pasi fillon.

- I disponueshëm për YouTube, Twitch, Kick, TikTok dhe Rumble. Në YouTube, eventet krijohen vetëm për premiera dhe video live. Në Rumble, krijohen vetëm për transmetime live.
- Kërkon lejen **Manage Events**. Nëse Disping nuk e ka, njoftimi postohet gjithsesi, pa event.

Opsioni shfaqet vetëm në platformat që e mbështesin.
