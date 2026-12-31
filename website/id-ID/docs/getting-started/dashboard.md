# Dasbor

[Dasbor](/dashboard) adalah tempat Anda mengatur Disping. Halaman ini menjelaskan tata letaknya.

## Masuk {#logging-in}

Klik **Masuk** dan beri otorisasi dengan Discord. Disping meminta cakupan `identify` dan `guilds`. Keduanya memungkinkan Disping membaca profil Discord Anda dan daftar server yang Anda ikuti. Disping tidak membaca pesan atau alamat email Anda.

## Daftar server {#server-list}

Dasbor menampilkan server tempat Disping berada dan tempat Anda menjadi pemilik atau memiliki izin **Kelola Server** atau **Administrator**.

Setiap kartu server menampilkan peran Anda di server, jumlah akun yang dilacak (atau **Belum disiapkan**), lencana **Premium** jika server memiliki [Premium](/docs/premium), dan jumlah akun yang **gagal** berwarna merah jika ada yang tidak bisa memposting.

Jika Anda berlangganan Premium, kartu server menampilkan **Aktifkan Premium** selama Anda masih punya jatah server Premium. Menu ⋯ berisi **Hapus Premium** pada server tempat Anda mengaktifkannya. Memindahkan Premium ke server lain akan mengosongkan jatahnya. Lihat [Menggunakan Premium di server](/docs/premium#using-premium-on-a-server).

Menu profil Anda di kanan atas berisi **Kelola tagihan** jika Anda berlangganan dengan kartu.

- Klik server untuk membukanya. Server terbuka pada platform pertama yang memiliki akun terlacak.
- Klik **Muat ulang daftar** untuk memuat ulang daftar, misalnya setelah mengundang Disping atau mengubah izin Anda.
- Klik **Undang Disping** untuk menambahkan Disping ke server lain. Lihat [Mengundang Disping](/docs/getting-started/invite).

Di layar sempit, **Muat ulang daftar** dan **Undang Disping** tampil sebagai tombol ikon.

## Halaman server {#server-page}

Halaman server terdiri dari bagian berikut:

- **Header**: panah kembali ke daftar server, pengalih server, **Sesuaikan bot**, dan **Lacak akun**. Pengalih server menampilkan server Anda yang lain dan juga berisi **Undang Disping** serta **Semua server**.
- **Akun yang gagal**: jika ada akun yang tidak bisa memposting, bilah merah menunjukkan jumlah dan alasannya, dengan tombol untuk membuka akun pertama. Lihat [Status akun](/docs/notifications#account-status).
- **Tab platform**: satu tab per platform, dengan jumlah akun yang dilacak. Titik merah menandai platform yang memiliki akun gagal. X memiliki lencana **Beta**; di server tanpa Premium, melacak akun X akan menampilkan bahwa X khusus Premium selama beta. Di ponsel, geser tab atau ketuk panah di tepi untuk melihat platform lainnya.
- **Daftar akun**: setiap baris menampilkan akun, channel tempatnya memposting, role yang disebut, dan statusnya. Akun diurutkan menurut nama. Gunakan kolom pencarian untuk memfilter daftar; tekan **Esc** atau klik **×** untuk mengosongkannya.

## Pengaturan akun {#account-settings}

Klik akun untuk membuka pengaturannya. Di layar lebar, pengaturan terbuka di panel samping di sebelah daftar; di ponsel, terbuka dalam layar penuh dengan tab **Pengaturan** dan **Pratinjau**.

Pengaturan dikelompokkan menjadi beberapa bagian:

- **Tempat memposting**: channel dan role yang akan disebut. Lihat [Mengikuti akun](/docs/notifications#change-the-channel-or-role).
- **Pesan**: teks pesan. Lihat [Pesan kustom](/docs/notifications/messages).
- **Yang diberitahukan**: jenis konten (khusus YouTube) dan filter kata kunci. Lihat [Filter kata kunci](/docs/notifications#keyword-filters).
- **Embed**: embed di bawah pesan. Lihat [Embed](/docs/notifications/embeds).
- **Lanjutan**: webhook, crosspost, thread, dan acara live. Lihat [Opsi lanjutan](/docs/notifications/advanced).

**Tempat memposting** dan **Pesan** selalu terbuka. Klik nama bagian lain untuk membuka atau menutupnya. Titik biru di sebelah nama bagian berarti ada perubahan yang belum disimpan; titik merah berarti ada kesalahan, dan bagian itu terbuka otomatis. Arahkan kursor atau fokus ke ikon ⓘ di sebelah pengaturan untuk melihat fungsinya.

Daftar channel dan role bisa dicari: buka daftar lalu ketik, atau fokuskan dan mulai mengetik.

Di bawah pengaturan (di ponsel, pada tab **Pratinjau**), **Pratinjau di Discord** menampilkan notifikasi seperti hasil akhirnya, dengan data contoh untuk tag seperti `{post.title}`. Klik **Kirim uji** untuk memposting yang sebenarnya.

Saat Anda mengklik akun lain ketika panel terbuka, panel mempertahankan posisi gulir dan bagian yang terbuka, sehingga Anda bisa membandingkan pengaturan yang sama antar-akun. Menutup panel akan mengatur ulang semuanya.

## Memilih beberapa akun {#selecting-several-accounts}

Di layar lebar, gunakan kotak centang di daftar akun. Di ponsel, ketuk **Pilih** terlebih dahulu. Saat ada akun yang dipilih, muncul bilah berisi:

- **Muat ulang**: memperbarui nama dan avatar setiap akun dari platform.
- **Hapus**: berhenti melacak setiap akun, setelah konfirmasi.
- **Bersihkan**: menghapus pilihan.

## Perubahan belum disimpan {#unsaved-changes}

Jika Anda mengubah pengaturan akun atau [identitas kustom](/docs/custom-identity) lalu mencoba meninggalkan halaman, dasbor menanyakan apakah perubahan akan dibuang. Klik **Lanjut mengedit** untuk tetap di halaman, atau **Buang** untuk keluar tanpa menyimpan.
