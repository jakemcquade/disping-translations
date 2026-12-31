# Mengundang Disping

Halaman ini menjelaskan cara menambahkan Disping ke server Discord dan izin apa saja yang digunakannya.

## Langkah mengundang {#invite-steps}

Anda memerlukan izin **Kelola Server** di server tersebut.

1. Buka [dasbor](/dashboard) dan masuk dengan Discord.
2. Klik **Undang Disping**.
3. Di jendela Discord, pilih server lalu klik **Lanjutkan**.
4. Tinjau izinnya lalu klik **Otorisasi**.
5. Kembali di dasbor, klik **Muat ulang daftar** jika server belum muncul.

Dari halaman server, Anda juga bisa membuka pengalih server dan memilih **Undang Disping**. Prosesnya sama.

## Izin yang diminta {#permissions-requested}

Tautan undangan meminta izin berikut untuk role Disping.

<table>
<thead><tr><th>Izin</th><th>Digunakan untuk</th></tr></thead>
<tbody>
<tr><td>Lihat Channel</td><td>Melihat channel tempat notifikasi diposting. Wajib.</td></tr>
<tr><td>Kirim Pesan</td><td>Memposting notifikasi. Wajib.</td></tr>
<tr><td>Kirim Pesan di Thread</td><td>Memposting notifikasi di thread dan postingan forum.</td></tr>
<tr><td>Sematkan Tautan</td><td>Menampilkan embed yang dilampirkan pada setiap notifikasi.</td></tr>
<tr><td>Gunakan Emoji Eksternal</td><td>Menampilkan emoji Disping di pesan dan tombol.</td></tr>
<tr><td>Sebut @everyone, @here, dan Semua Role</td><td>Menyebut <code>@everyone</code>, <code>@here</code>, atau role yang opsi "Izinkan siapa pun untuk @menyebut role ini"-nya tidak aktif.</td></tr>
<tr><td>Buat Thread Publik</td><td><a href="/docs/notifications/advanced#create-thread">Buat thread</a>.</td></tr>
<tr><td>Kelola Acara</td><td><a href="/docs/notifications/advanced#create-live-event">Buat acara live</a>.</td></tr>
<tr><td>Ganti Nama Panggilan</td><td>Menerapkan <a href="/docs/custom-identity">nama kustom</a>.</td></tr>
<tr><td>Lampirkan File</td><td>Termasuk dalam tautan undangan.</td></tr>
</tbody>
</table>

Untuk melakukan crosspost pada notifikasi yang dikirim lewat [webhook kustom](/docs/notifications/webhooks), beri juga role Disping izin **Kelola Pesan** di channel pengumuman tersebut.

Jika Disping ditambahkan ke server Anda sebelum izin ini menjadi bagian dari tautan undangan, role-nya mungkin tidak memiliki beberapa di antaranya. Berikan izin itu ke role Disping di **Pengaturan Server** → **Role**, atau undang Disping lagi dari dasbor untuk memperbaruinya.

## Izin channel {#channel-permissions}

Pengaturan izin khusus channel berlaku setelah izin role. Jika sebuah channel menolak **Lihat Channel** atau **Kirim Pesan** untuk Disping, bot tidak bisa memposting di sana meskipun role-nya mengizinkan. Dasbor menandai channel seperti itu dengan "Izin tidak cukup: Lihat Channel" atau "Izin tidak cukup: Kirim Pesan".

Jika izin berubah setelah penyiapan, lihat [Pemecahan masalah](/docs/troubleshooting).
