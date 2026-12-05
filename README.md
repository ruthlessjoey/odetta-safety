# Ruang Aman Odetta — v2.4

Aplikasi web progresif (PWA) berbahasa Indonesia untuk rencana keselamatan pribadi, tombol panggilan darurat, pesan medis untuk kontak tepercaya, check-in manual, catatan kejadian, dan penyimpanan lokal terenkripsi.

## Tampilan dan pengalaman
- Antarmuka Bahasa Indonesia.
- Warna pastel hangat, kartu membulat, tipografi yang mudah dibaca, dan navigasi yang ramah ponsel.
- Tidak menggunakan library UI eksternal, pelacak, analitik, atau skrip pihak ketiga.
- Dashboard memiliki pintasan ke bantuan darurat, kontak tepercaya, dan catatan terbaru.

## Cara memasang
Buka https://ruthlessjoey.github.io/odetta-safety/ melalui Safari atau Chrome, lalu pilih Tambahkan ke Layar Utama / Install App. Pastikan halaman dibuka sekali saat online agar aset dapat tersimpan untuk akses offline.

## Nomor darurat Indonesia
- 119 — layanan darurat medis / PSC 119.
- 112 — nomor darurat umum di wilayah yang telah mengaktifkannya.
- 110 — kepolisian.

Aplikasi hanya membuka aplikasi telepon atau pesan setelah tombol diketuk. Aplikasi tidak mengirim ambulans, menelepon otomatis, mengirim SMS/WhatsApp di latar belakang, membagikan GPS, atau memberi tahu kontak secara otomatis. Dalam keadaan medis darurat, segera hubungi 119 dan jangan menunda pertolongan untuk menggunakan aplikasi.

## Akses kontak darurat saat terkunci
- Nomor layanan darurat dan kontak yang ditandai sebagai kontak darurat dapat diakses tanpa membuka catatan pribadi.
- Nama, hubungan, dan nomor kontak darurat disimpan terpisah tanpa enkripsi agar tersedia saat terkunci. Siapa pun yang dapat mengakses penyimpanan browser mungkin dapat melihatnya.
- Catatan kejadian, check-in, dan rencana keselamatan tetap terenkripsi. Ini bukan sinkronisasi antarperangkat.

## Privasi dan keamanan
Catatan dienkripsi secara lokal di IndexedDB menggunakan PBKDF2-SHA-256 (310.000 iterasi) dan AES-256-GCM. Tidak ada API aplikasi, analitik, atau skrip pihak ketiga. Simpan cadangan terenkripsi secara berkala. Jangan unggah catatan nyata, file cadangan, atau kata sandi ke repositori.

## Batasan
Belum ada audit keamanan profesional independen atau pengujian nyata pada semua perangkat. Penyimpanan browser dapat dihapus oleh sistem; perangkat yang telah disusupi atau pembaruan kode yang berbahaya dapat melemahkan perlindungan sisi klien. Uji dahulu dengan data yang tidak sensitif. Aplikasi ini bukan layanan darurat dan bukan pengganti rencana keselamatan nyata.
