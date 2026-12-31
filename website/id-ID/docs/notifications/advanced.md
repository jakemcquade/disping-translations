# Opsi lanjutan

Halaman ini menjelaskan opsi di bagian **Lanjutan** pada pengaturan akun. Klik **Lanjutan** untuk membukanya.

Untuk kolom **Webhook**, lihat [Webhook kustom](/docs/notifications/webhooks).

## Crosspost

Jika **Crosspost** aktif, Disping menyebarkan setiap notifikasi baru, sehingga server yang mengikuti channel itu juga menerimanya.

- Memerlukan [Disping Premium](/docs/premium). Jika Premium berakhir, notifikasi tidak lagi di-crosspost.
- Hanya tersedia jika channel yang dipilih adalah channel pengumuman. Untuk channel lain, tombolnya dinonaktifkan.
- Notifikasi yang dikirim lewat [webhook kustom](/docs/notifications/webhooks) memerlukan izin **Kelola Pesan** agar bisa disebarkan.

## Buat thread {#create-thread}

Jika **Buat thread** aktif, Disping memulai thread bernama "Discussion" pada setiap notifikasi baru. Thread diarsipkan setelah 60 menit tanpa aktivitas.

- Tersedia untuk semua platform.
- Berfungsi di channel teks dan channel pengumuman.
- Memerlukan izin **Buat Thread Publik**. Jika Disping tidak memilikinya, notifikasi tetap diposting tanpa thread.

## Buat acara live {#create-live-event}

Jika **Buat acara live** aktif, Disping membuat acara terjadwal Discord saat akun mulai live. Acara diberi nama `[LIVE]` diikuti nama pengguna, mengarah ke siaran, dan memakai thumbnail siaran sebagai gambarnya. Acara dijadwalkan berakhir dua jam setelah dimulai.

- Tersedia untuk YouTube, Twitch, Kick, TikTok, dan Rumble. Di YouTube, acara hanya dibuat untuk penayangan perdana dan video langsung. Di Rumble, acara hanya dibuat untuk siaran langsung.
- Memerlukan izin **Kelola Acara**. Jika Disping tidak memilikinya, notifikasi tetap diposting tanpa acara.

Opsi ini hanya muncul di platform yang mendukungnya.
