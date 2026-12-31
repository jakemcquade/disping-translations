# Pemecahan masalah

Halaman ini mencantumkan masalah umum, penyebabnya, dan cara mengatasinya. Jika Disping tampaknya tidak berfungsi untuk semua orang, periksa [halaman status](/status).

## Notifikasi tidak masuk {#notifications-dont-arrive}

Periksa hal berikut secara berurutan:

1. **Akun aktif.** Akun yang dijeda tidak memposting notifikasi. Lihat [Status akun](/docs/notifications#account-status).
2. **Disping bisa memposting di channel.** Jika akun menampilkan **Tidak memposting**, arahkan kursor ke sana untuk melihat alasannya. Di pengaturan akun, channel tidak boleh menampilkan "Izin tidak cukup: Lihat Channel" atau "Izin tidak cukup: Kirim Pesan". Perbaiki izin channel untuk Disping. Lihat [Izin channel](/docs/getting-started/invite#channel-permissions).
3. **Channel masih ada.** Jika channel sudah dihapus, pilih yang baru lalu simpan.
4. **Postingan masih baru.** Video YouTube, video Rumble, dan postingan Mastodon yang lebih lama dari 6 jam tidak memicu notifikasi.
5. **Platform diperiksa bergiliran.** TikTok, Kick, Rumble, dan Mastodon diperiksa satu akun atau channel pada satu waktu, jadi notifikasinya bisa tertunda. Di server [Premium](/docs/premium), semuanya diperiksa sekitar sekali per menit. Lihat [halaman platform](/docs/platforms/youtube).
6. **Tidak ada filter kata kunci yang melewati postingan.** Periksa [filter kata kunci](/docs/notifications#keyword-filters) akun.
7. **Uji berhasil.** Klik **Kirim uji**. Jika uji masuk tetapi notifikasi asli tidak, masalahnya kemungkinan ada di pihak platform. Tanyakan di [server dukungan](/support).

## Role tidak disebut {#the-role-isnt-mentioned}

- Pesan harus berisi `{role}`. Pesan default sudah berisi itu.
- Role harus bisa disebut: aktifkan "Izinkan siapa pun untuk @menyebut role ini" pada role, atau beri Disping izin **Sebut @everyone, @here, dan Semua Role**. Dasbor menandai role yang tidak bisa disebut Disping dengan "Izin tidak cukup".
- Pesan uji tidak pernah melakukan ping. Periksa dengan notifikasi asli.

## Thread, acara, atau crosspost tidak dibuat {#the-thread-event-or-crosspost-isnt-created}

- Thread memerlukan izin **Buat Thread Publik** dan channel teks atau pengumuman.
- Acara live memerlukan izin **Kelola Acara**. Fitur ini didukung untuk penayangan perdana dan video langsung YouTube, serta siaran langsung Twitch, Kick, dan Rumble.
- Crosspost memerlukan channel pengumuman. Untuk notifikasi yang dikirim lewat webhook kustom, diperlukan juga **Kelola Pesan**.

Lihat [Opsi lanjutan](/docs/notifications/advanced).

## Nama kustom tidak diterapkan {#the-custom-name-isnt-applied}

Disping memerlukan izin **Ganti Nama Panggilan**. Jika tidak ada, halaman "Sesuaikan bot" menampilkan peringatan dengan tombol **Perbaiki izin**. Avatar dan bio diterapkan tanpa izin ini. Lihat [Identitas kustom](/docs/custom-identity).

## Notifikasi memakai nama atau avatar yang salah {#notifications-use-the-wrong-name-or-avatar}

- Jika akun memiliki [webhook kustom](/docs/notifications/webhooks), notifikasi memakai nama dan avatar webhook, bukan milik Disping atau identitas kustom.
- Jika webhook dihapus, notifikasi diposting sebagai Disping. Tempelkan URL webhook baru atau kosongkan kolomnya.

## Server tidak muncul di dasbor {#a-server-doesnt-appear-in-the-dashboard}

- Anda harus menjadi pemilik, atau memiliki **Kelola Server** atau **Administrator**, di server itu.
- Disping harus berada di server. Lihat [Mengundang Disping](/docs/getting-started/invite).
- Klik **Muat ulang daftar** di daftar server untuk memuat ulang.

## Kirim uji tidak berfungsi {#send-test-doesnt-work}

- Untuk mengirim uji, Anda harus sudah [memberi suara untuk Disping di top.gg](/vote) dalam 12 jam terakhir, kecuali server memiliki [Premium](/docs/premium).
- Anda bisa mengirim satu uji setiap 15 detik.
- Akun harus memiliki channel yang tersimpan.

## Gagal menambahkan akun {#adding-an-account-fails}

- Periksa formatnya di [halaman platform](/docs/platforms/youtube).
- Platform mungkin sudah mencapai batas akun: 12 per platform, 64 dengan [Premium](/docs/premium), atau 200 dengan Pro.
- X khusus Premium selama beta, hingga 12 akun di Premium, 25 di Pro, dan 3 selama uji coba gratis. Lihat [X (Twitter)](/docs/platforms/x#availability).
