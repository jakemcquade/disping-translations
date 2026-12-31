# Webhook-e të personalizuara

Si parazgjedhje, Disping i poston njoftimet me emrin e vet. Me një webhook të personalizuar, njoftimet e një llogarie postohen përmes një webhook-u Discord, me emrin dhe avatarin e tij. Kjo caktohet për secilën llogari.

## Krijimi i një webhook-u në Discord {#create-a-webhook-in-discord}

1. Në Discord, hap cilësimet e kanalit ku do të postohet.
2. Shko te **Integrations** → **Webhooks** → **New Webhook**.
3. Cakto emrin dhe avatarin e webhook-ut. Njoftimet do t'i përdorin.
4. Kliko **Copy Webhook URL**.

## Shtimi i webhook-ut te një llogari {#add-the-webhook-to-an-account}

1. Te paneli, kliko llogarinë.
2. Zgjero **Të avancuara** dhe ngjite URL-në te **Webhook**. URL-ja fshihet me pika; kliko ikonën e syrit për ta shfaqur.
3. Sigurohu që **Kanali** është i njëjti kanal me atë të webhook-ut.
4. Kliko **Ruaj ndryshimet**.

Për të mos e përdorur më webhook-un, pastro fushën dhe ruaj.

## Kërkesat {#requirements}

- URL-ja duhet të fillojë me `https://discord.com/api/webhooks/` dhe të ketë më së shumti 250 karaktere.
- Shtimi ose ndryshimi i një webhook-u kërkon [Disping Premium](/docs/premium).
- Webhook-ët e shtuar para se të bëheshin veçori Premium vazhdojnë të punojnë në serverët falas dhe mund të hiqen ende. Ndryshimi i njërit në një webhook tjetër kërkon Premium.
- Nëse Premium përfundon, webhook-ët e konfiguruar tashmë vazhdojnë të punojnë.

## Si funksionon {#behavior}

- Nëse kanali i zgjedhur është thread, webhook-u poston në atë thread.
- Nëse postimi përmes webhook-ut dështon, për shembull sepse webhook-u u fshi, Disping e poston njoftimin në kanalin e zgjedhur me emrin e vet.
- Njoftimet përmes webhook-ut e ruajnë emrin dhe avatarin e webhook-ut edhe kur serveri ka një [identitet të personalizuar](/docs/custom-identity).
- Disping i ndryshon njoftimet e YouTube përmes të njëjtit webhook kur ndryshojnë të dhënat e një videoje, ndaj mos e fshi webhook-un pas postimit.
