# Ftesa e Disping

Kjo faqe shpjegon si ta shtosh Disping në një server Discord dhe cilat leje përdor.

## Hapat e ftesës {#invite-steps}

Të duhet leja **Manage Server** në server.

1. Hap [panelin](/dashboard) dhe hyr me Discord.
2. Kliko **Fto Disping**.
3. Në dritaren e Discord, zgjidh serverin dhe kliko **Continue**.
4. Shqyrto lejet dhe kliko **Authorize**.
5. Pasi të kthehesh te paneli, kliko **Rifresko listën** nëse serveri nuk shfaqet ende.

Nga faqja e një serveri mund të hapësh edhe ndërruesin e serverëve dhe të zgjedhësh **Fto Disping**. Procesi është i njëjtë.

## Lejet e kërkuara {#permissions-requested}

Linku i ftesës kërkon këto leje për rolin e Disping.

<table>
<thead><tr><th>Leja</th><th>Përdoret për</th></tr></thead>
<tbody>
<tr><td>View Channels</td><td>Të shohë kanalin ku postohet njoftimi. E detyrueshme.</td></tr>
<tr><td>Send Messages</td><td>Të postojë njoftime. E detyrueshme.</td></tr>
<tr><td>Send Messages in Threads</td><td>Të postojë njoftime në thread-e dhe postime forumi.</td></tr>
<tr><td>Embed Links</td><td>Të shfaqë embed-in bashkëngjitur çdo njoftimi.</td></tr>
<tr><td>Use External Emojis</td><td>Të shfaqë emoji-t e Disping në mesazhe dhe butona.</td></tr>
<tr><td>Mention @everyone, @here, and All Roles</td><td>Të përmendë <code>@everyone</code>, <code>@here</code> ose një rol që nuk e ka aktive "Allow anyone to @mention this role".</td></tr>
<tr><td>Create Public Threads</td><td><a href="/docs/notifications/advanced#create-thread">Krijo thread</a>.</td></tr>
<tr><td>Manage Events</td><td><a href="/docs/notifications/advanced#create-live-event">Krijo event live</a>.</td></tr>
<tr><td>Change Nickname</td><td>Të zbatojë një <a href="/docs/custom-identity">emër të personalizuar</a>.</td></tr>
<tr><td>Attach Files</td><td>Përfshihet në linkun e ftesës.</td></tr>
</tbody>
</table>

Për të bërë crosspost njoftimet e dërguara përmes një [webhook-u të personalizuar](/docs/notifications/webhooks), jepi rolit të Disping edhe lejen **Manage Messages** në atë kanal njoftimesh.

Nëse Disping u shtua në serverin tënd para se këto leje të ishin pjesë e linkut të ftesës, rolit të tij mund t'i mungojnë disa prej tyre. Jepja rolit të Disping te **Server Settings** → **Roles**, ose ftoje përsëri Disping nga paneli për t'i përditësuar.

## Lejet e kanalit {#channel-permissions}

Lejet e kanalit zbatohen pas lejeve të rolit. Nëse një kanal i mohon Disping lejen **View Channel** ose **Send Messages**, ai nuk mund të postojë aty, edhe nëse roli i tij e lejon. Paneli i shënon këto kanale me "Mungojnë lejet: View Channel" ose "Mungojnë lejet: Send Messages".

Nëse lejet ndryshojnë pas konfigurimit, shiko [Zgjidhja e problemeve](/docs/troubleshooting).
