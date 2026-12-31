# Kick

Disping memposting notifikasi saat streamer Kick yang dilacak mulai live.

## Format yang diterima {#accepted-formats}

Masukkan nama channel, yaitu bagian setelah `kick.com/`, dengan atau tanpa `@`.

## Yang memicu notifikasi {#what-triggers-a-notification}

Siaran yang dimulai. Disping memeriksa channel Kick yang dilacak satu per satu, jadi jedanya bergantung pada jumlah channel Kick yang dilacak di semua server.

## Selama siaran berlangsung {#while-the-stream-is-live}

Siaran yang baru dimulai sering menampilkan 0 penonton. Setelah sekitar 5 menit, Disping memperbarui notifikasi satu kali dengan jumlah penonton, judul, dan game saat itu.

## Saat siaran berakhir {#when-the-stream-ends}

Saat siaran berakhir, Disping mengedit notifikasi untuk menampilkan durasi siaran dan jumlah penonton puncaknya, misalnya "🔴 Was live for 3h 12m · peak 1.4k viewers". Gambar pratinjau siaran dihapus. Pengeditan tidak melakukan ping ke siapa pun. Disping mengetahui akhir siaran dalam beberapa menit.

## Opsi {#options}

- [Buat acara live](/docs/notifications/advanced#create-live-event) didukung.
- [Buat thread](/docs/notifications/advanced#create-thread) didukung.

## Tag {#tags}

Kick mendukung tag untuk semua platform ditambah `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}`, dan `{formattedViewers}`. Lihat [Tag Twitch dan Kick](/docs/notifications/messages#twitch-and-kick).
