# Embed

Setiap notifikasi bisa menyertakan embed di bawah pesan. Halaman ini menjelaskan pengaturan embed.

## Menampilkan atau menyembunyikan embed {#show-or-hide-the-embed}

Di pengaturan akun, buka **Embed** lalu aktifkan atau nonaktifkan **Tampilkan embed**. Jika nonaktif, Disping hanya memposting pesannya, dan pengaturan embed lainnya tidak tersedia.

## Pengaturan embed {#embed-settings}

<table>
<thead><tr><th>Pengaturan</th><th>Deskripsi</th><th>Batas</th></tr></thead>
<tbody>
<tr><td>URL gambar penulis</td><td>Gambar kecil di sebelah teks pembuat. Gunakan <code>{author.avatar}</code> untuk avatar akun.</td><td>256 karakter</td></tr>
<tr><td>Nama penulis</td><td>Teks di bagian atas embed. Mendukung tag.</td><td>256 karakter</td></tr>
<tr><td>Judul embed</td><td>Judul embed. Mengarah ke postingan. Mendukung tag.</td><td>256 karakter</td></tr>
<tr><td>Deskripsi embed</td><td>Teks di bawah judul. Mendukung tag.</td><td>4096 karakter</td></tr>
<tr><td>URL thumbnail</td><td>Gambar kecil di sudut kanan atas embed. Gunakan <code>{author.avatar}</code> untuk avatar akun. Harus diawali dengan <code>https://</code>.</td><td>512 karakter</td></tr>
<tr><td>Teks footer</td><td>Teks di bagian bawah embed. Mendukung tag. Jika kosong, nama platform yang ditampilkan.</td><td>1024 karakter</td></tr>
<tr><td>Tampilkan gambar postingan</td><td>Menampilkan thumbnail atau gambar postingan sebagai gambar besar di embed. Nonaktifkan untuk notifikasi yang lebih kecil.</td><td></td></tr>
<tr><td>Warna embed</td><td>Warna bilah di sisi kiri embed.</td><td>Lihat di bawah</td></tr>
</tbody>
</table>

Kolom yang dikosongkan tidak ditampilkan. Untuk tag, lihat [Pesan kustom](/docs/notifications/messages#tags).

## Warna {#colors}

Klik salah satu contoh warna: Merah, Oranye, Kuning, Hijau, Biru, Ungu, Merah tua, Cokelat, Hitam, Abu-abu gelap, atau Putih. Untuk warna lain, klik **Kustom** lalu pilih warna. Warna yang dipilih dikelilingi cincin.

Jika tidak ada warna yang dipilih, Disping memakai warna platform: merah untuk YouTube, ungu untuk Twitch dan Mastodon, merah tua untuk TikTok, hijau untuk Kick dan Rumble, biru untuk Bluesky, dan hampir hitam (<code>#0F1419</code>) untuk X.

**Pratinjau di Discord**, di bawah pengaturan, menampilkan embed dengan data contoh saat Anda mengeditnya.

## Bagian yang tidak bisa diubah {#parts-you-cant-change}

- **Ikon footer**: ikon platform, ditampilkan di sebelah teks footer.
- **Tombol lihat**: tombol di bawah notifikasi yang membuka postingan.
