module.exports = {
    missing_access: 'Pengguna tidak memiliki izin untuk mengakses server ini.',
    ratelimit: 'Platform sedang membatasi permintaan kami. Ini masalah internal. Mohon laporkan kepada kami.',
    vote_required:
        'Anda harus memberi vote untuk Disping agar bisa memakai fitur ini. Kunjungi https://disping.xyz/vote untuk vote.',
    test_cooldown: 'Anda baru saja mengirim pesan uji! Mohon tunggu {cooldown} detik.',
    internal_error: 'Terjadi kesalahan internal server.',
    bad_request: 'Permintaan tidak valid.',
    user: {
        limit: 'Anda telah mencapai jumlah maksimum akun untuk platform ini. Beli Disping Premium untuk menambah lebih banyak.',
        not_found: 'Pengguna "{username}" tidak ada.',
        already_added: 'Pengguna "{username}" sudah ditambahkan.',
        private:
            '@{username} adalah akun privat, jadi Disping tidak bisa melihat postingannya. Hanya akun publik yang bisa dipantau.',
    },
    channel: {
        not_found:
            'Channel tidak ditemukan. Pastikan Disping bisa melihat channel yang dipilih dan mengirim pesan di sana.',
        no_channel: 'Belum ada channel atau webhook yang ditambahkan untuk akun ini.',
        gone: "Channel was deleted or Disping can't see it",
        missing: 'Missing {permissions} in #{channel}',
        missing_here: 'Missing {permissions} in this channel',
        rejected: 'Discord rejected the message',
    },
    permission: {
        ViewChannel: 'View Channel',
        SendMessages: 'Send Messages',
    },
    test: {
        cooldown: 'Anda baru saja mengirim pesan uji! Mohon tunggu {cooldown} detik.',
        failed: 'Gagal mengirim pesan uji. Pastikan Disping bisa melihat channel yang dipilih dan mengirim pesan di sana.',
    },
    session: {
        not_found: 'Sesi tidak ditemukan.',
        expired: 'Sesi tidak ditemukan atau sudah kedaluwarsa.',
        access_unconfirmed: 'Tidak dapat memastikan akses Anda dengan Discord. Silakan coba lagi dalam satu menit.',
        access_denied: 'Anda tidak memiliki akses ke server ini.',
    },
    login: {
        invalid_code: 'Kode otorisasi tidak valid atau sudah kedaluwarsa.',
        no_profile: 'Discord tidak mengembalikan profil. Silakan coba lagi nanti.',
        no_username: 'Discord tidak mengembalikan nama pengguna. Silakan coba lagi nanti.',
        no_guilds: 'Discord tidak mengembalikan daftar server. Silakan coba lagi nanti.',
    },
    guild: {
        missing_access: 'Tidak ada akses ke server.',
        bot_missing_access: 'Bot tidak memiliki akses ke server.',
        banned: 'Server ini dilarang menggunakan layanan.',
        data_not_found: 'Data server tidak ditemukan.',
        data_failed: 'Gagal menemukan atau membuat data.',
        add_first: 'Tambahkan Disping ke server ini terlebih dahulu.',
    },
    premium: {
        identity: 'Identitas kustom memerlukan Disping Premium.',
        webhook: 'Webhook kustom memerlukan Disping Premium.',
        crosspost: 'Crossposting memerlukan Disping Premium.',
        remove_owner_only: 'Hanya orang yang mengaktifkan Premium di sini yang bisa menghapusnya.',
        x_beta: 'X masih dalam beta, jadi untuk saat ini hanya server Premium yang bisa memantau akun X.',
        x_trial_limit:
            'Uji coba gratis bisa memantau hingga {limit} akun X. Anda akan mendapatkan semua 12 setelah pembayaran pertama Anda berhasil.',
        slot_banned: 'Server ini tidak dapat menggunakan Disping.',
        slot_yours: 'Anda sudah mengaktifkan Premium di server ini.',
        slot_taken: 'Server ini sudah memiliki Premium.',
        slot_full:
            'Semua {slots} server Premium Anda sedang dipakai. Hapus Premium dari salah satunya terlebih dahulu.',
        slot_none: 'Anda belum memiliki Disping Premium.',
        discord_unreachable:
            'Tidak dapat menghubungi Discord untuk memeriksa langganan server ini. Silakan coba lagi dalam satu menit.',
    },
    billing: {
        card_unavailable: 'Pembayaran dengan kartu belum tersedia. Untuk sementara, Anda bisa berlangganan di Discord.',
        plan_unavailable: 'Paket ini belum tersedia.',
        already_subscribed:
            'Anda sudah memiliki langganan. Ubah atau kelola paket Anda dari Kelola penagihan di dasbor Anda.',
        checkout_failed: 'Tidak dapat memulai pembayaran. Silakan coba lagi dalam satu menit.',
        no_card_billing: 'Tidak ada penagihan kartu untuk akun ini.',
        portal_failed: 'Tidak dapat membuka penagihan. Silakan coba lagi dalam satu menit.',
        cancel_before_delete: 'Batalkan langganan Premium Anda dari Kelola penagihan sebelum menghapus data Anda.',
    },
    identity: {
        ratelimit_retry: 'Discord sedang membatasi perubahan ini. Coba lagi dalam {seconds} detik.',
        ratelimit: 'Discord sedang membatasi perubahan ini. Coba lagi nanti.',
        too_fast: 'Anda mengubah ini terlalu cepat. Coba lagi dalam beberapa detik.',
        rejected: 'Discord menolak perubahan ini. Silakan coba lagi.',
    },
};
