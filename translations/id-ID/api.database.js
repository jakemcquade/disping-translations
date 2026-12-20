module.exports = {
    missing_access: "Pengguna tidak memiliki izin untuk mengakses server ini.",
    ratelimit: "Platform sedang membatasi permintaan kami. Ini masalah internal. Mohon laporkan kepada kami.",
    vote_required: "Anda harus memberi vote untuk Disping agar bisa memakai fitur ini. Kunjungi https://disping.xyz/vote untuk vote.",
    test_cooldown: "Anda baru saja mengirim pesan uji! Mohon tunggu {cooldown} detik.",
    internal_error: "Terjadi kesalahan internal server.",
    bad_request: "Permintaan tidak valid.",
    user: {
        limit: "Anda telah mencapai jumlah maksimum akun untuk platform ini. Beli Disping Premium untuk menambah lebih banyak.",
        not_found: "Pengguna \"{username}\" tidak ada.",
        already_added: "Pengguna \"{username}\" sudah ditambahkan.",
        private: "@{username} adalah akun privat, jadi Disping tidak bisa melihat postingannya. Hanya akun publik yang bisa dipantau."
    },
    channel: {
        not_found: "Channel tidak ditemukan. Pastikan Disping bisa melihat channel yang dipilih dan mengirim pesan di sana.",
        no_channel: "Belum ada channel atau webhook yang ditambahkan untuk akun ini.",
        gone: "Channel telah dihapus atau Disping tidak bisa melihatnya",
        missing: "Izin {permissions} tidak ada di #{channel}",
        missing_here: "Izin {permissions} tidak ada di channel ini",
        rejected: "Discord menolak pesan ini"
    },
    permission: {
        ViewChannel: "Lihat Saluran",
        SendMessages: "Kirim Pesan"
    },
    test: {
        cooldown: "Anda baru saja mengirim pesan uji! Mohon tunggu {cooldown} detik.",
        failed: "Gagal mengirim pesan uji. Pastikan Disping bisa melihat channel yang dipilih dan mengirim pesan di sana."
    },
    session: {
        not_found: "Sesi tidak ditemukan.",
        expired: "Sesi tidak ditemukan atau sudah kedaluwarsa.",
        access_unconfirmed: "Tidak dapat memastikan akses Anda dengan Discord. Silakan coba lagi dalam satu menit.",
        access_denied: "Anda tidak memiliki akses ke server ini."
    },
    login: {
        invalid_code: "Kode otorisasi tidak valid atau sudah kedaluwarsa.",
        no_profile: "Discord tidak mengembalikan profil. Silakan coba lagi nanti.",
        no_username: "Discord tidak mengembalikan nama pengguna. Silakan coba lagi nanti.",
        no_guilds: "Discord tidak mengembalikan daftar server. Silakan coba lagi nanti."
    },
    guild: {
        missing_access: "Tidak ada akses ke server.",
        bot_missing_access: "Bot tidak memiliki akses ke server.",
        banned: "Server ini dilarang menggunakan layanan.",
        data_not_found: "Data server tidak ditemukan.",
        data_failed: "Gagal menemukan atau membuat data.",
        add_first: "Tambahkan Disping ke server ini terlebih dahulu."
    },
    premium: {
        identity: "Identitas kustom memerlukan Disping Premium.",
        webhook: "Webhook kustom memerlukan Disping Premium.",
        crosspost: "Crossposting memerlukan Disping Premium.",
        remove_owner_only: "Hanya orang yang mengaktifkan Premium di sini yang bisa menghapusnya.",
        x_beta: "X masih dalam beta, jadi untuk saat ini hanya server Premium yang bisa memantau akun X.",
        x_trial_limit: "Uji coba gratis bisa memantau hingga {limit} akun X. Anda akan mendapatkan semua 12 setelah pembayaran pertama Anda berhasil.",
        slot_banned: "Server ini tidak dapat menggunakan Disping.",
        slot_yours: "Anda sudah mengaktifkan Premium di server ini.",
        slot_taken: "Server ini sudah memiliki Premium.",
        slot_full: "Semua {slots} server Premium Anda sedang dipakai. Hapus Premium dari salah satunya terlebih dahulu.",
        slot_none: "Anda belum memiliki Disping Premium.",
        discord_unreachable: "Tidak dapat menghubungi Discord untuk memeriksa langganan server ini. Silakan coba lagi dalam satu menit."
    },
    billing: {
        card_unavailable: "Pembayaran dengan kartu belum tersedia. Untuk sementara, Anda bisa berlangganan di Discord.",
        plan_unavailable: "Paket ini belum tersedia.",
        already_subscribed: "Anda sudah memiliki langganan. Ubah atau kelola paket Anda dari Kelola penagihan di dasbor Anda.",
        checkout_failed: "Tidak dapat memulai pembayaran. Silakan coba lagi dalam satu menit.",
        no_card_billing: "Tidak ada penagihan kartu untuk akun ini.",
        portal_failed: "Tidak dapat membuka penagihan. Silakan coba lagi dalam satu menit.",
        cancel_before_delete: "Batalkan langganan Premium Anda dari Kelola penagihan sebelum menghapus data Anda."
    },
    validation: {
        social_missing: "Silakan pilih platform yang ingin dipantau.",
        social_invalid: "Platform tidak valid.",
        social_unknown: "Platform tidak valid.",
        author_max: "Nama penulis tidak boleh lebih dari 256 karakter.",
        author_url_invalid: "URL penulis harus berupa URL yang valid atau {author.avatar}.",
        author_url_max: "URL penulis tidak boleh lebih dari 256 karakter.",
        title_max: "Judul tidak boleh lebih dari 256 karakter.",
        description_max: "Deskripsi tidak boleh lebih dari 4096 karakter.",
        footer_max: "Footer tidak boleh lebih dari 1024 karakter.",
        thumbnail_invalid: "Thumbnail harus berupa URL https:// atau {author.avatar}.",
        thumbnail_max: "URL thumbnail tidak boleh lebih dari 512 karakter.",
        keywords_max: "Kata kunci tidak boleh lebih dari 500 karakter.",
        blocked_keywords_max: "Kata kunci yang diblokir tidak boleh lebih dari 500 karakter.",
        color_invalid: "Warna tidak valid atau tidak didukung.",
        content_type_required: "Pilih setidaknya satu jenis konten untuk diberi notifikasi.",
        channel_invalid: "Silakan pilih channel yang valid untuk mengirim postingan. Jika Anda memakai sistem webhook baru, ini menjadi opsi cadangan.",
        username_invalid: "Masukkan nama pengguna yang valid, antara 1–50 karakter.",
        role_invalid: "Silakan pilih role yang valid untuk di-ping.",
        message_min: "Pesan harus terdiri dari minimal 5 karakter.",
        message_max: "Pesan tidak boleh lebih dari 1500 karakter.",
        webhook_url: "Webhook harus berupa URL yang valid.",
        webhook_max: "URL webhook tidak boleh lebih dari 250 karakter.",
        webhook_discord: "URL webhook harus berupa webhook Discord yang valid.",
        name_empty: "Nama tidak boleh kosong.",
        name_max: "Nama tidak boleh lebih dari {max} karakter.",
        name_blocked: "Nama ini tidak diizinkan.",
        avatar_type: "Avatar harus berupa gambar PNG, JPEG, WebP, atau GIF.",
        avatar_size: "Ukuran avatar maksimal 256 KB.",
        bio_max: "Bio tidak boleh lebih dari {max} karakter."
    },
    identity: {
        ratelimit_retry: "Discord sedang membatasi perubahan ini. Coba lagi dalam {seconds} detik.",
        ratelimit: "Discord sedang membatasi perubahan ini. Coba lagi nanti.",
        too_fast: "Anda mengubah ini terlalu cepat. Coba lagi dalam beberapa detik.",
        rejected: "Discord menolak perubahan ini. Silakan coba lagi.",
        missing_nickname_permission: "Disping memerlukan izin Ubah Nickname di server ini.",
        invalid_image: "Discord tidak dapat menggunakan gambar ini.",
        reset_partial: "Avatar dan bio telah dihapus. Disping memerlukan izin Ubah Nickname untuk menghapus nickname-nya, atau Anda bisa mengaturnya ulang di Pengaturan Server."
    }
};
