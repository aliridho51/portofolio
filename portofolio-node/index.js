const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/projects', (req, res) => {
    const projects = [
        {
            id: 1,
            title: "SISMOP-PROMA — Sistem Informasi Monitoring Distribusi Program Makan Bergizi Gratis",
            category: "Aplikasi Web • Hak Cipta Kemenkumham RI (No. 001385090)",
            period: "Juli 2026",
            description: "Sistem berbasis web untuk mengawasi alur distribusi Program Makan Bergizi Gratis secara terstruktur, mulai dari unit penyedia hingga sekolah tujuan. Dirancang dengan pembagian hak akses khusus bagi Admin, Kurir, dan Pihak Sekolah agar pencatatan jadwal menu, status pengiriman, pelaporan kendala lapangan, bukti penerimaan, serta pengembalian wadah (ompreng) terdokumentasi secara akurat.",
            image: "/images/mbg-screenshot.png",
            caption: "Antarmuka login SISMOP-PROMA (Sistem Distribusi MBG)",
            tech: [
                "PHP 8.2",
                "Laravel 12",
                "MySQL",
                "Tailwind CSS",
                "Vite",
                "DomPDF",
                "Docker"
            ],
            features: [
                "Pengelolaan hak akses multi-pengguna (Admin, Petugas Kurir, dan Sekolah) dengan alur kerja masing-masing peran",
                "Penjadwalan distribusi harian disertai pelacakan status pengantaran secara bertahap (Belum Dikirim, Dalam Perjalanan, Selesai)",
                "Fitur pelaporan kendala pengiriman oleh kurir yang langsung terhubung ke dasbor pemantauan admin dan sekolah",
                "Validasi penerimaan paket makanan oleh pihak sekolah lengkap dengan unggah foto bukti dan pencatatan waktu tiba",
                "Pendataan pengembalian ompreng meliputi jumlah unit, kondisi fisik (baik/rusak), serta dokumentasi foto",
                "Pembuatan laporan rekapitulasi distribusi otomatis yang siap diunduh dalam format PDF"
            ],
            githubUrl: "https://github.com/aliridho51/mbg_skripsi"
        },
        {
            id: 2,
            title: "SIAKAD Keuangan MI Syariah — Sistem Pembayaran SPP & Administrasi Keuangan Madrasah",
            category: "Aplikasi Web Keuangan & Payment Gateway",
            period: "2026",
            description: "Aplikasi pengelolaan administrasi keuangan madrasah yang membantu pencatatan tagihan SPP, infaq, serta biaya pendidikan lainnya secara tertib dan transparan. Sistem ini mengintegrasikan kanal pembayaran daring melalui Midtrans Payment Gateway sekaligus mendukung pembagian akses untuk Bendahara, Kepala Madrasah, dan Wali Santri.",
            image: "/images/mi-syariah-screenshot.png",
            caption: "Antarmuka login SIAKAD Keuangan MI Syariah",
            tech: [
                "PHP 8.2",
                "Laravel 12",
                "Laravel Breeze",
                "MySQL",
                "Midtrans Snap & Webhook",
                "Tailwind CSS",
                "Vite"
            ],
            features: [
                "Pemisahan peran untuk Bendahara (pengelolaan tagihan & verifikasi), Kepala Madrasah (pemantauan laporan), dan Wali Santri (transaksi pembayaran)",
                "Integrasi pembayaran otomatis berbasis Midtrans Snap Token lengkap dengan pembaruan status transaksi real-time via Webhook (verifikasi tanda tangan SHA-512)",
                "Dukungan verifikasi transfer manual (terima/tolak bukti bayar) serta pencatatan pembayaran tunai langsung di loket administrasi",
                "Pengaturan master data Tahun Ajaran, kategori pembayaran, hingga skema keringanan biaya bagi santri",
                "Penerbitan kwitansi digital bagi wali santri serta ekspor rekapitulasi transaksi keuangan ke format CSV"
            ],
            githubUrl: "https://github.com/aliridho51/mi-syariah"
        }
    ];

    res.json(projects);
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server berjalan dengan sukses di http://localhost:${PORT}`);
    });
}

module.exports = app;
