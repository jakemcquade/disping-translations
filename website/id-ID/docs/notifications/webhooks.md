# Webhook kustom

Secara default, Disping memposting notifikasi sebagai dirinya sendiri. Dengan webhook kustom, notifikasi sebuah akun diposting lewat webhook Discord dengan nama dan avatar webhook tersebut. Ini diatur per akun.

## Membuat webhook di Discord {#create-a-webhook-in-discord}

1. Di Discord, buka pengaturan channel tempat memposting.
2. Buka **Integrasi** → **Webhook** → **Webhook Baru**.
3. Atur nama dan avatar webhook. Notifikasi akan memakainya.
4. Klik **Salin URL Webhook**.

## Menambahkan webhook ke akun {#add-the-webhook-to-an-account}

1. Di dasbor, klik akunnya.
2. Buka **Lanjutan** dan tempelkan URL ke **Webhook**. URL disembunyikan sebagai titik; klik ikon mata untuk menampilkannya.
3. Pastikan **Saluran** diatur ke channel yang sama dengan webhook.
4. Klik **Simpan perubahan**.

Untuk berhenti memakai webhook, kosongkan kolom lalu simpan.

## Persyaratan {#requirements}

- URL harus diawali dengan `https://discord.com/api/webhooks/` dan maksimal 250 karakter.
- Menambah atau mengganti webhook memerlukan [Disping Premium](/docs/premium).
- Webhook yang ditambahkan sebelum menjadi fitur Premium tetap berfungsi di server gratis dan masih bisa dihapus. Menggantinya dengan webhook lain memerlukan Premium.
- Jika Premium berakhir, webhook yang sudah diatur tetap berfungsi.

## Perilaku {#behavior}

- Jika channel yang dipilih adalah thread, webhook memposting di thread itu.
- Jika posting lewat webhook gagal, misalnya karena webhook dihapus, Disping memposting notifikasi di channel yang dipilih sebagai dirinya sendiri.
- Notifikasi webhook tetap memakai nama dan avatar webhook meskipun server memiliki [identitas kustom](/docs/custom-identity).
- Disping mengedit notifikasi YouTube lewat webhook yang sama saat detail video berubah, jadi jangan hapus webhook setelah memposting.
