# Mengikuti akun

Halaman ini menjelaskan cara melacak akun, mengubah tujuan notifikasinya, mengujinya, dan berhenti melacak.

## Melacak akun {#track-an-account}

1. Buka server Anda di [dasbor](/dashboard).
2. Pilih tab platform, misalnya **YouTube**.
3. Klik **Lacak akun** (di ponsel: **Lacak**).
4. Di **Nama pengguna**, masukkan akun. Setiap [halaman platform](/docs/platforms/youtube) mencantumkan format yang diterima.
5. Di **Saluran**, pilih channel tempat memposting notifikasi. Anda bisa mengetik untuk mencari di daftar.
6. Klik **Kirim**.

Disping mencari akun tersebut di platform. Jika tidak ditemukan, dialog menampilkan kesalahan dan tidak ada yang disimpan.

Channel tempat Disping tidak memiliki **Lihat Channel** atau **Kirim Pesan** ditandai di daftar channel. Lihat [Mengundang Disping](/docs/getting-started/invite#channel-permissions).

## Batas {#limits}

Sebuah server bisa melacak hingga **12 akun per platform** secara gratis, **64** dengan [Disping Premium](/docs/premium), atau **200** dengan Pro. Akun yang ditambahkan sebelum batas berubah tetap berfungsi; Anda hanya tidak bisa menambah lagi di platform itu sampai jumlahnya di bawah 12.

X memiliki batas sendiri selama beta: khusus Premium, hingga **12** akun di Premium, **25** di Pro, dan **3** selama uji coba gratis. Lihat [X (Twitter)](/docs/platforms/x#availability).

## Mengubah channel atau role {#change-the-channel-or-role}

1. Klik akun di daftar akun.
2. Di bagian **Tempat memposting**, pilih **Saluran** baru dan, jika mau, **Peran** yang akan disebut. Kedua daftar bisa dicari dengan mengetik.
3. Klik **Simpan perubahan** (di ponsel: **Simpan**).

Role disisipkan di tempat pesan berisi `{role}`. Pesan default setiap platform diawali dengan `{role}`. Jika role yang dipilih adalah role `@everyone` milik server, notifikasi menyebut `@everyone`.

Role yang tidak bisa disebut Disping ditandai "Izin tidak cukup". Untuk menyebutnya, aktifkan "Izinkan siapa pun untuk @menyebut role ini" pada role tersebut, atau beri Disping izin **Sebut @everyone, @here, dan Semua Role**.

## Filter kata kunci {#keyword-filters}

Buka **Yang diberitahukan** untuk membatasi postingan mana yang memicu notifikasi:

- **Hanya beri tahu jika menyebut**: Disping hanya memposting jika postingan menyebut setidaknya satu dari kata kunci ini.
- **Lewati jika menyebut**: Disping melewati postingan yang menyebut salah satu kata kunci ini, meskipun juga cocok dengan kata kunci di atas.

Pisahkan kata kunci dengan koma. Disping memeriksa judul dan deskripsi postingan serta mengabaikan huruf besar dan kecil. Kosongkan kedua kolom untuk mendapat notifikasi setiap postingan. Pesan uji mengabaikan filter kata kunci.

## Mengirim pesan uji {#send-a-test-message}

Di pengaturan akun, klik **Kirim uji**. Disping memposting notifikasi uji di channel yang dipilih.

- Pengujian memakai postingan atau siaran terbaru akun jika tersedia, atau postingan contoh jika tidak.
- Pesan uji tidak melakukan ping ke siapa pun, meskipun pesannya berisi role, `@everyone`, atau `@here`.
- Untuk mengirim uji, Anda harus sudah [memberi suara untuk Disping di top.gg](/vote) dalam 12 jam terakhir, kecuali server memiliki [Premium](/docs/premium).
- Anda bisa mengirim satu uji setiap 15 detik.

Simpan perubahan sebelum menguji. Pengujian memakai pengaturan yang tersimpan, bukan perubahan yang belum disimpan.

## Status akun {#account-status}

Daftar akun menampilkan setiap akun sebagai **Aktif**, **Dijeda**, atau **Tidak memposting**. Disping tidak memposting notifikasi untuk akun yang dijeda.

**Tidak memposting** berarti notifikasi terakhir untuk akun itu tidak bisa dikirim. Arahkan kursor ke status untuk melihat alasannya, misalnya "Missing Send Messages in #alerts" atau "Channel was deleted or Disping can't see it". Panel pengaturan akun menampilkan alasan lengkapnya. Perbaiki masalahnya, lalu klik **Simpan perubahan**: menyimpan akan memeriksa ulang channel dan menghapus peringatan.

Arahkan kursor ke **Aktif** untuk melihat kapan Disping terakhir memposting untuk akun itu.

Jika ada akun di server yang berstatus **Tidak memposting**, halaman server menampilkan bilah merah di atas tab platform dengan jumlah akun gagal dan alasannya. Tombolnya membuka akun gagal yang pertama. Tab platform dengan akun gagal memiliki titik merah, dan kartu server di daftar server menampilkan jumlah akun gagal.

## Memuat ulang akun {#reload-an-account}

Memuat ulang akan memperbarui nama tampilan dan avatar akun dari platform. Pilih satu atau beberapa akun lalu klik **Muat ulang** di bilah pilihan. Lihat [Memilih beberapa akun](/docs/getting-started/dashboard#selecting-several-accounts).

## Berhenti melacak {#stop-tracking}

- Satu akun: buka pengaturannya, klik **Hapus**, lalu **Berhenti melacak**.
- Beberapa akun: pilih akunnya, klik **Hapus** di bilah pilihan, lalu **Berhenti melacak**.

Tindakan ini tidak bisa dibatalkan. Untuk melacak akun itu lagi, tambahkan kembali.
