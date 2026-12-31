# Twitch

Disping memposting notifikasi saat streamer Twitch yang dilacak mulai live.

## Format yang diterima {#accepted-formats}

Masukkan nama pengguna Twitch streamer, yaitu bagian setelah `twitch.tv/`, dengan atau tanpa `@`.

## Yang memicu notifikasi {#what-triggers-a-notification}

Siaran yang dimulai. Notifikasi dikirim secara real-time: Twitch memberi tahu Disping begitu siaran dimulai, dan Disping langsung mempostingnya.

## Selama siaran berlangsung {#while-the-stream-is-live}

Siaran yang baru dimulai sering menampilkan 0 penonton. Setelah sekitar 5 menit, Disping memperbarui notifikasi satu kali dengan jumlah penonton, judul, dan game saat itu.

## Saat siaran berakhir {#when-the-stream-ends}

Saat siaran berakhir, Disping mengedit notifikasi untuk menampilkan durasi siaran dan jumlah penonton puncaknya, misalnya "🔴 Was live for 3h 12m · peak 1.4k viewers". Gambar pratinjau siaran dihapus. Pengeditan tidak melakukan ping ke siapa pun. Disping mengetahui akhir siaran dalam beberapa menit.

## Opsi {#options}

- [Buat thread](/docs/notifications/advanced#create-thread) didukung.
- [Buat acara live](/docs/notifications/advanced#create-live-event) didukung.

## Tag {#tags}

Twitch mendukung tag untuk semua platform ditambah `{title}`, `{game}`, `{category}`, `{formattedCategory}`, `{formattedCategoryBold}`, `{viewers}`, dan `{formattedViewers}`. Lihat [Tag Twitch dan Kick](/docs/notifications/messages#twitch-and-kick).
