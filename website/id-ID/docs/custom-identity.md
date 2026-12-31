# Identitas kustom

Memerlukan Disping Premium.

Identitas kustom memberi Disping nama, avatar, dan bio sendiri di satu server. Semua pesan yang diposting Disping di server itu memakainya, termasuk notifikasi.

## Menyiapkan identitas kustom {#set-up-a-custom-identity}

1. Buka server di [dasbor](/dashboard).
2. Klik **Sesuaikan bot** di header.
3. Di bagian **Avatar**, klik **Unggah** atau jatuhkan gambar ke avatar, atau klik **Pakai ikon server**.
4. Di dialog **Potong avatar**, seret gambar untuk mengatur posisinya dan gunakan **Zoom** untuk mengubah ukurannya. Klik **Terapkan**.
5. Isi **Nama** dan, jika mau, **Bio**.
6. Periksa pratinjau di tab **Pesan** dan **Profil**.
7. Klik **Simpan perubahan**.

Perubahan terlihat di Discord dalam beberapa detik.

## Persyaratan dan batas {#requirements-and-limits}

<table>
<thead><tr><th>Kolom</th><th>Batas</th></tr></thead>
<tbody>
<tr><td>Avatar</td><td>PNG, JPEG, WebP, atau GIF, hingga 8 MB. Disping memotongnya menjadi persegi dan mengompresnya. Untuk GIF, frame pertama yang dipakai.</td></tr>
<tr><td>Nama</td><td>Hingga 32 karakter. Nama yang mengandung "discord", "clyde", "system", "@everyone", atau "@here", atau hanya terdiri dari karakter kosong, tidak diperbolehkan.</td></tr>
<tr><td>Bio</td><td>Hingga 190 karakter.</td></tr>
</tbody>
</table>

- Tanpa Premium, halaman ini tetap bisa dipakai untuk mencoba identitas dan melihat pratinjaunya. Tombol simpan bertuliskan **Buka dengan Premium** dan membuka halaman pembelian. Jika Anda masih bisa memulai uji coba gratis, tombolnya bertuliskan **Mulai uji coba gratis 14 hari** dan langsung membuka checkout.
- Nama kustom memerlukan izin **Ganti Nama Panggilan**. Jika tidak ada, halaman menampilkan peringatan dengan tombol **Perbaiki izin**. Avatar dan bio bisa disimpan tanpa izin itu.
- Perubahan bisa disimpan sekali setiap 30 detik.

## Mengatur ulang atau menghapus identitas {#reset-or-remove-the-identity}

- **Kembalikan ke default** di bawah avatar menghapus avatar kustom. Jika **Nama** atau **Bio** dikosongkan, yang dipakai adalah nama default atau tanpa bio. Simpan untuk menerapkannya.
- **Atur ulang** di footer membuang perubahan yang belum disimpan.
- **Hapus identitas** mengembalikan Disping ke nama, avatar, dan bio default serta menghapus identitas yang tersimpan.

## Catatan {#notes}

- Notifikasi yang dikirim lewat [webhook kustom](/docs/notifications/webhooks) tetap memakai nama dan avatar webhook.
- Jika Premium berakhir, Disping kembali ke tampilan default. Identitas tetap tersimpan dan diterapkan lagi saat Premium diperpanjang. Lihat [Saat Premium berakhir](/docs/premium#when-premium-ends).
