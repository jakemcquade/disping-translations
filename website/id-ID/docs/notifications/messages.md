# Pesan kustom

Setiap akun yang dilacak memiliki pesan notifikasinya sendiri. Halaman ini menjelaskan cara mengeditnya dan mencantumkan tag yang bisa Anda gunakan.

## Mengedit pesan {#edit-the-message}

1. Klik akun di daftar akun.
2. Edit teks di bagian **Pesan**.
3. Klik **Simpan perubahan**.

Pesan harus terdiri dari **5 hingga 1500 karakter**. Setelah tag diisi, pesan yang lebih panjang dari 2000 karakter, yaitu batas Discord, akan dipendekkan. Pratinjau di bawah pengaturan diperbarui saat Anda mengetik.

## Pesan default {#default-messages}

Jika Anda tidak mengubah pesan, Disping memakai default platform:

<table>
<thead><tr><th>Platform</th><th>Pesan default</th></tr></thead>
<tbody>
<tr><td>YouTube</td><td><code>{role} **{username}** {postTypeWithGrammar} **{post.title}**</code> diikuti <code>{post.link}</code> di baris baru</td></tr>
<tr><td>Twitch</td><td><code>{role} **{username}** just went live on Twitch!</code> diikuti <code>{post.link}</code></td></tr>
<tr><td>TikTok</td><td><code>{role} **{username}** {postTypeWithGrammar}!</code> diikuti <code>{post.link}</code></td></tr>
<tr><td>Kick</td><td><code>{role} **{username}** just went live on Kick!</code> diikuti <code>{post.link}</code></td></tr>
<tr><td>X</td><td><code>{role} **{username}** just posted on X!</code> diikuti <code>{post.link}</code></td></tr>
<tr><td>Bluesky</td><td><code>{role} **{username}** just posted on Bluesky!</code> diikuti <code>{post.link}</code></td></tr>
<tr><td>Rumble</td><td><code>{role} **{username}** just posted **{post.title}** on Rumble!</code> diikuti <code>{post.link}</code></td></tr>
<tr><td>Mastodon</td><td><code>{role} **{username}** just posted on Mastodon!</code> diikuti <code>{post.link}</code></td></tr>
</tbody>
</table>

## Pemformatan {#formatting}

Pesan diposting sebagai pesan Discord biasa, jadi Markdown Discord berlaku: `**bold**`, `*italic*`, `__underline__`, `~~strikethrough~~`, dan tautan.

Saat mengetik di kolom pesan, karakter berikut membuka saran di sebelah kursor:

- `@` di awal kata menyarankan role. Ketik sebagian nama role untuk mempersempit daftar. Memilih salah satu akan menyisipkan sebutan role.
- `#` di awal kata menyarankan channel. Memilih salah satu akan menyisipkan sebutan channel.
- `{` menyarankan tag, bahkan tepat setelah teks lain, misalnya `**{`.

Gunakan **↑** dan **↓** untuk menelusuri saran, **Enter** atau **Tab** untuk menyisipkannya, dan **Esc** untuk menutup daftar. Anda juga bisa mengklik saran.

**Pratinjau di Discord**, di bawah pengaturan, menampilkan pesan seperti hasil akhirnya, dengan setiap tag diganti data contoh.

## Tag {#tags}

Tag adalah placeholder di dalam kurung kurawal. Saat notifikasi dikirim, Disping mengganti setiap tag dengan nilainya. Tag yang tidak ada untuk platform tersebut dibiarkan apa adanya di pesan.

Tag juga berfungsi di teks pembuat, judul, dan deskripsi embed. Lihat [Embed](/docs/notifications/embeds).

### Tag untuk semua platform {#tags-for-every-platform}

<table>
<thead><tr><th>Tag</th><th>Diganti dengan</th></tr></thead>
<tbody>
<tr><td><code>{role}</code></td><td>Sebutan role yang dipilih untuk akun, atau kosong jika tidak ada role yang dipilih</td></tr>
<tr><td><code>{everyone}</code></td><td><code>@everyone</code></td></tr>
<tr><td><code>{here}</code></td><td><code>@here</code></td></tr>
<tr><td><code>{username}</code></td><td>Nama pengguna akun</td></tr>
<tr><td><code>{author.username}</code></td><td>Nama pengguna akun</td></tr>
<tr><td><code>{author.name}</code></td><td>Nama tampilan akun, atau nama penggunanya jika tidak ada</td></tr>
<tr><td><code>{author.displayNameWithUsername}</code></td><td>Nama tampilan diikuti nama pengguna, misalnya <code>Example (@example)</code></td></tr>
<tr><td><code>{author.avatar}</code></td><td>URL avatar akun</td></tr>
<tr><td><code>{post.title}</code></td><td>Judul postingan, video, atau siaran</td></tr>
<tr><td><code>{post.description}</code></td><td>Deskripsi postingan, video, atau siaran</td></tr>
<tr><td><code>{post.link}</code></td><td>Tautan ke postingan, video, atau siaran</td></tr>
<tr><td><code>{link}</code></td><td>Sama dengan <code>{post.link}</code></td></tr>
</tbody>
</table>

### YouTube

<table>
<thead><tr><th>Tag</th><th>Diganti dengan</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Judul video</td></tr>
<tr><td><code>{postType}</code></td><td><code>premiere</code> untuk penayangan perdana atau video langsung, <code>post</code> untuk lainnya</td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>is premiering</code> untuk penayangan perdana atau video langsung, <code>just posted</code> untuk lainnya</td></tr>
</tbody>
</table>

### Twitch dan Kick {#twitch-and-kick}

<table>
<thead><tr><th>Tag</th><th>Diganti dengan</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Judul siaran</td></tr>
<tr><td><code>{game}</code></td><td>Kategori siaran, atau <code>Just Chatting</code> jika tidak diatur</td></tr>
<tr><td><code>{category}</code></td><td>Sama dengan <code>{game}</code></td></tr>
<tr><td><code>{formattedCategory}</code></td><td><code>Playing</code> diikuti kategori, atau <code>Just Chatting</code></td></tr>
<tr><td><code>{formattedCategoryBold}</code></td><td>Sama dengan <code>{formattedCategory}</code>, dengan kategori dicetak tebal</td></tr>
<tr><td><code>{viewers}</code></td><td>Jumlah penonton, misalnya <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Jumlah penonton dalam bentuk singkat, misalnya <code>1.5k</code></td></tr>
</tbody>
</table>

### TikTok

<table>
<thead><tr><th>Tag</th><th>Diganti dengan</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Baris pertama keterangan video, atau judul LIVE</td></tr>
<tr><td><code>{postType}</code></td><td><code>video</code> atau <code>live</code></td></tr>
<tr><td><code>{postTypeWithGrammar}</code></td><td><code>just posted a new TikTok</code> atau <code>is now live on TikTok</code></td></tr>
<tr><td><code>{viewers}</code></td><td>Jumlah penonton LIVE, misalnya <code>1520</code></td></tr>
<tr><td><code>{formattedViewers}</code></td><td>Jumlah penonton dalam bentuk singkat, misalnya <code>1.5k</code></td></tr>
</tbody>
</table>

### X

X tidak memiliki tag selain yang berlaku untuk semua platform.

### Bluesky

Bluesky tidak memiliki tag selain yang berlaku untuk semua platform.

### Rumble

<table>
<thead><tr><th>Tag</th><th>Diganti dengan</th></tr></thead>
<tbody>
<tr><td><code>{title}</code></td><td>Judul video atau siaran</td></tr>
</tbody>
</table>

### Mastodon

Mastodon tidak memiliki tag selain yang berlaku untuk semua platform.
