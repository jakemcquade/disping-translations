# Mastodon

Disping memposting notifikasi saat akun Mastodon yang dilacak menerbitkan atau mem-boost postingan.

## Format yang diterima {#accepted-formats}

Masukkan handle lengkap termasuk servernya, dengan atau tanpa `@` di awal, misalnya `user@mastodon.social`. Anda juga bisa menempelkan URL profil, misalnya `https://mastodon.social/@user`. Nama tanpa server, seperti `user`, tidak diterima karena Disping perlu tahu di server mana akun itu berada.

## Yang memicu notifikasi {#what-triggers-a-notification}

Postingan baru atau boost. Balasan tidak memicu notifikasi, dan postingan yang lebih lama dari 6 jam dilewati. Disping memeriksa akun Mastodon yang dilacak satu per satu, jadi jedanya bergantung pada jumlah akun Mastodon yang dilacak di semua server.

## Opsi {#options}

[Buat thread](/docs/notifications/advanced#create-thread) didukung. Acara live tidak didukung untuk Mastodon.

## Tag {#tags}

Mastodon mendukung [tag untuk semua platform](/docs/notifications/messages#tags-for-every-platform).
