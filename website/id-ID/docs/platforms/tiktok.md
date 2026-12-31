# TikTok

Disping memposting notifikasi saat kreator TikTok yang dilacak memposting video baru atau mulai LIVE.

## Format yang diterima {#accepted-formats}

Masukkan nama pengguna, yaitu bagian setelah `tiktok.com/@`, dengan atau tanpa `@`. Tautan profil lengkap seperti `https://www.tiktok.com/@username` juga bisa.

Nama pengguna tidak selalu sama dengan nama yang ditampilkan di profil. Jika Disping tidak menemukan akun, salin nama pengguna dari tautan profil.

## Yang memicu notifikasi {#what-triggers-a-notification}

- **Video baru.** Video yang diposting dalam 6 jam terakhir diumumkan satu kali.
- **Mulai LIVE.** Setiap siaran diumumkan satu kali, dengan judul dan jumlah penontonnya.

Disping memeriksa akun TikTok secara berkala, bukan menerima pembaruan seketika. Akun yang baru saja memposting atau siaran diperiksa setiap 1 hingga 3 menit, dan akun yang sudah lama tidak aktif diperiksa lebih jarang. Notifikasi bisa tiba beberapa menit setelah video atau siaran dimulai. Di server dengan [Premium](/docs/premium), setiap akun TikTok diperiksa sekitar sekali per menit.

## Pemfilteran {#filtering}

Di pengaturan akun, buka **Yang diberitahukan**. Tombol **Video** dan **Siaran LIVE** menentukan apa yang memposting notifikasi. Keduanya aktif secara default, dan setidaknya satu harus tetap aktif.

## Opsi {#options}

- [Buat acara live](/docs/notifications/advanced#create-live-event) didukung untuk siaran LIVE.
- [Buat thread](/docs/notifications/advanced#create-thread) didukung.

## Tag {#tags}

TikTok mendukung tag untuk semua platform ditambah tag di bawah ini. Lihat [Tag pesan](/docs/notifications/messages#tiktok).

<table>
<thead><tr><th>Tag</th><th>Diganti dengan</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Baris pertama keterangan video, atau judul LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> atau <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> atau <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Jumlah penonton LIVE saat siaran diumumkan, misalnya <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Jumlah penonton dalam bentuk singkat, misalnya <code>1.5k</code></td></tr>
</tbody>
</table>
