# YouTube

Disping memposting notifikasi saat channel YouTube yang dilacak mengunggah video atau Short, memulai penayangan perdana, atau mulai live. Anda bisa memilih mana saja yang ingin diberitahukan.

## Format yang diterima {#accepted-formats}

Masukkan salah satu dari berikut ini di **Nama pengguna**:

- Handle channel, dengan atau tanpa `@`, misalnya `@example`
- ID channel, yang diawali dengan `UC`
- Nama URL kustom lama, yaitu bagian setelah `youtube.com/c/`

## Yang memicu notifikasi {#what-triggers-a-notification}

- Unggahan video atau Short baru.
- Penayangan perdana atau video langsung. Pesan default kemudian berbunyi "is premiering", bukan "just posted". Secara default, ini terjadi saat dijadwalkan. Lihat [Siaran terjadwal dan penayangan perdana](/docs/platforms/youtube#scheduled-streams-and-premieres).

Anda bisa menonaktifkan masing-masing di [Pemfilteran](/docs/platforms/youtube#filtering).

Notifikasi dikirim secara real-time: YouTube mengirim setiap video baru ke Disping begitu diterbitkan, dan Disping langsung mempostingnya. Hanya video yang diterbitkan dalam 6 jam terakhir yang memicu notifikasi.

Jika YouTube mengirim pembaruan untuk video yang sudah memiliki notifikasi, misalnya setelah judulnya berubah, Disping mengedit notifikasi yang ada, bukan memposting yang baru. Notifikasi untuk video yang dihapus tidak diedit.

## Pemfilteran {#filtering}

Di pengaturan akun, buka **Yang diberitahukan**. Tombol **Video**, **Siaran langsung**, dan **Shorts** menentukan unggahan mana yang memposting notifikasi. Ketiganya aktif secara default, dan setidaknya satu harus tetap aktif.

<table>
<thead><tr><th>Pengaturan</th><th>Mencakup</th></tr></thead>
<tbody>
<tr><td>Video</td><td>Unggahan biasa dan penayangan perdana.</td></tr>
<tr><td>Siaran langsung</td><td>Siaran langsung, termasuk yang terjadwal. Rekaman siaran yang sudah selesai dihitung sebagai siaran langsung, jadi tidak memicu notifikasi kedua.</td></tr>
<tr><td>Shorts</td><td>Video yang diposting sebagai YouTube Shorts.</td></tr>
</tbody>
</table>

Misalnya, nonaktifkan **Shorts** untuk hanya mendapat video dan siaran langsung, atau nonaktifkan **Video** dan **Shorts** untuk hanya mendapat siaran langsung. Jika Disping tidak bisa memastikan apakah sebuah unggahan adalah Short, unggahan itu diperlakukan sebagai video biasa.

## Siaran terjadwal dan penayangan perdana {#scheduled-streams-and-premieres}

Secara default, Disping memposting siaran terjadwal atau penayangan perdana begitu kreator menjadwalkannya. Untuk mempostingnya saat dimulai, aktifkan **Tunggu sampai dimulai** di bagian **Yang diberitahukan**.

Jika pengaturan ini aktif, Disping mulai memeriksa 10 menit sebelum waktu terjadwal dan memposting dalam beberapa menit setelah siaran dimulai. Jika siaran dibatalkan, atau belum dimulai 12 jam setelah waktu terjadwal, tidak ada notifikasi yang diposting.

## Opsi {#options}

- [Buat thread](/docs/notifications/advanced#create-thread) didukung.
- [Buat acara live](/docs/notifications/advanced#create-live-event) didukung untuk penayangan perdana dan video langsung.

## Tag {#tags}

YouTube mendukung tag untuk semua platform ditambah `{title}`, `{postType}`, dan `{postTypeWithGrammar}`. Lihat [Tag YouTube](/docs/notifications/messages#youtube).
