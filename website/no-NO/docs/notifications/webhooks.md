# Egne webhooks

Som standard poster Disping varsler som seg selv. Med en egen webhook postes varslene for en konto gjennom en Discord-webhook i stedet, med navnet og avataren til webhooken. Dette angis per konto.

## Opprett en webhook i Discord {#create-a-webhook-in-discord}

1. Åpne innstillingene for kanalen det skal postes i, i Discord.
2. Gå til **Integrasjoner** → **Webhooks** → **Ny webhook**.
3. Angi navnet og avataren til webhooken. Varslene bruker disse.
4. Klikk på **Kopier webhook-URL**.

## Legg til webhooken på en konto {#add-the-webhook-to-an-account}

1. Klikk på kontoen i kontrollpanelet.
2. Utvid **Avansert** og lim inn URL-en under **Webhook**. URL-en skjules som prikker; klikk på øyeikonet for å vise den.
3. Sørg for at **Kanal** er satt til samme kanal som webhooken.
4. Klikk på **Lagre endringer**.

For å slutte å bruke webhooken tømmer du feltet og lagrer.

## Krav {#requirements}

- URL-en må begynne med `https://discord.com/api/webhooks/` og være på maks 250 tegn.
- Du trenger [Disping Premium](/docs/premium) for å legge til eller endre en webhook.
- Webhooks som ble lagt til før de ble en Premium-funksjon, fortsetter å fungere på gratisservere og kan fortsatt fjernes. Å bytte til en annen webhook krever Premium.
- Hvis Premium avsluttes, fortsetter webhooks som allerede er satt opp, å fungere.

## Virkemåte {#behavior}

- Hvis den valgte kanalen er en tråd, poster webhooken i den tråden.
- Hvis postingen gjennom webhooken mislykkes, for eksempel fordi webhooken er slettet, poster Disping varselet i den valgte kanalen som seg selv.
- Webhook-varsler beholder navnet og avataren til webhooken selv om serveren har en [egen identitet](/docs/custom-identity).
- Disping redigerer YouTube-varsler gjennom samme webhook når detaljene for en video endres, så ikke slett webhooken etter at varselet er postet.
