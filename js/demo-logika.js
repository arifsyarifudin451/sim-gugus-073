/* Dibuat otomatis oleh alat/bangun.py dari folder backend. Jangan disunting. */
/**
 * Config.gs — struktur database, peran, matriks hak akses, dan pengaturan bawaan.
 * Berkas ini murni data. Tidak ada rahasia di sini (rahasia hanya di Script Properties).
 */
var G = (typeof G === 'object' && G) || {};
G.VERSI = '1.0.0';
G.A = G.A || {};            // daftar aksi API: { fitur, mode, tulis, publik, cache, fn }

/* ============================================================ STRUKTUR DATABASE
 * 12 tab pertama = skema PRD bagian 4.1. Kolom setelah tanda ini adalah tambahan aditif.
 * num: kolom angka. Kolom lain disimpan sebagai teks agar NIP, NPSN, dan nomor HP tidak berubah.
 */
G.SCHEMA = {
  Pengguna: { pk: 'ID_User', cols: ['ID_User', 'Nama', 'NIP_NUPTK', 'Email', 'Role', 'NPSN', 'Jabatan_Gugus', 'PIN_Hash', 'PIN_Salt', 'Wajib_Ganti_PIN', 'Gagal_Login', 'Terkunci_Sampai', 'Status', 'No_HP', 'Token_QR', 'Penanda', 'Dibuat_Pada'], num: { Gagal_Login: 1, Terkunci_Sampai: 1 } },
  Sekolah: { pk: 'NPSN', cols: ['NPSN', 'Nama_Sekolah', 'Status_Gugus', 'Kepala_Sekolah', 'Jumlah_Guru', 'Status_Aktif'], num: { Jumlah_Guru: 1 } },
  Program_Kerja: { pk: 'ID_Program', cols: ['ID_Program', 'Tahun_Ajaran', 'Bidang', 'Nama_Kegiatan', 'Jadwal_Rencana', 'Anggaran', 'Progres', 'Status', 'PJ', 'Disetujui_Oleh', 'Waktu_Setuju', 'Catatan_Pembina', 'Uraian', 'Dibuat_Oleh'], num: { Anggaran: 1, Progres: 1 } },
  Kegiatan: { pk: 'ID_Kegiatan', cols: ['ID_Kegiatan', 'ID_Program', 'Judul', 'Tanggal', 'Jam_Mulai', 'Jam_Selesai', 'Lokasi', 'Sasaran', 'Token_Presensi', 'Status_Kegiatan', 'Dibuat_Oleh', 'Keterangan', 'Rekrutmen_JSON'], num: {} },
  Presensi_Log: { pk: 'ID_Presensi', cols: ['ID_Presensi', 'ID_Kegiatan', 'ID_User', 'NPSN', 'Waktu_Hadir', 'Peran_Hadir', 'Cara_Hadir', 'Link_TTD', 'Status_Hadir', 'Dicatat_Oleh', 'No_Sertifikat'], num: {} },
  Arsip_Dokumen: { pk: 'ID_Dokumen', cols: ['ID_Dokumen', 'Jenis', 'Nomor_Surat', 'Tanggal', 'Judul', 'ID_Kegiatan', 'ID_Berkas', 'Kode_Verifikasi', 'Status', 'Pengunggah', 'Urutan', 'Kepada', 'Isi', 'Penandatangan', 'Dibuat_Pada', 'Catatan_Batal'], num: { Urutan: 1 } },
  Kas_Keuangan: { pk: 'ID_Kas', cols: ['ID_Kas', 'Tanggal', 'Jenis', 'Kategori', 'Uraian', 'Nominal', 'ID_Kegiatan', 'ID_Bukti', 'Pencatat', 'Status_Verifikasi', 'Verifikator', 'Waktu_Verifikasi', 'Catatan', 'Koreksi_Dari'], num: { Nominal: 1 } },
  Bank_Materi: { pk: 'ID_Materi', cols: ['ID_Materi', 'Kategori', 'Judul', 'Penulis', 'NPSN', 'ID_Berkas', 'Tautan_Luar', 'Ringkasan', 'Status_Kurasi', 'Tanggal_Unggah', 'Format', 'Pengunggah', 'Catatan_Kurasi'], num: {} },
  Galeri_Berita: { pk: 'ID_Konten', cols: ['ID_Konten', 'Tipe', 'ID_Kegiatan', 'Judul', 'Isi', 'ID_Berkas', 'Pengunggah', 'Tanggal', 'Status', 'ID_Thumb'], num: {} },
  Antrean_Email: { pk: 'ID_Antrean', cols: ['ID_Antrean', 'ID_Kegiatan', 'Email_Tujuan', 'Subjek', 'Status_Kirim', 'Waktu_Kirim', 'Percobaan', 'Pesan', 'Nama', 'Kejadian', 'Respon', 'Dibuat_Pada', 'ID_Blast'], num: { Percobaan: 1 } },
  Pengaturan: { pk: 'Kunci', cols: ['Kunci', 'Nilai', 'Keterangan'], num: {} },
  Log_Audit: { pk: '', cols: ['Waktu', 'ID_User', 'Aksi', 'Objek', 'ID_Objek', 'Keterangan'], num: {} },
  /* ---- modul tambahan ---- */
  Antrean_WA: { pk: 'ID_Antrean', cols: ['ID_Antrean', 'ID_Kegiatan', 'No_Tujuan', 'Nama', 'Pesan', 'Kejadian', 'Status_Kirim', 'Waktu_Kirim', 'Percobaan', 'Respon', 'Dibuat_Pada', 'ID_Blast'], num: { Percobaan: 1 } },
  Blast_WA: { pk: 'ID_Blast', cols: ['ID_Blast', 'Judul', 'Kanal', 'Pesan', 'Sasaran', 'Total', 'Status', 'Dibuat_Oleh', 'Dibuat_Pada'], num: { Total: 1 } },
  Kontak_CRM: { pk: 'ID_Kontak', cols: ['ID_Kontak', 'Nama', 'Email', 'No_HP', 'Segmen', 'Sumber', 'Ref_ID', 'Tag', 'Status_WA', 'Opt_Out', 'Catatan', 'Dibuat_Pada', 'Diperbarui_Pada'], num: {} },
  Interaksi_CRM: { pk: 'ID_Interaksi', cols: ['ID_Interaksi', 'ID_Kontak', 'Kanal', 'Ringkasan', 'Oleh', 'Waktu'], num: {} },
  Kuisioner: { pk: 'ID_Form', cols: ['ID_Form', 'Judul', 'Deskripsi', 'Target', 'ID_Kegiatan', 'Anonim', 'Status', 'Dibuat_Oleh', 'Dibuat_Pada'], num: {} },
  Kuisioner_Soal: { pk: 'ID_Soal', cols: ['ID_Soal', 'ID_Form', 'Urutan', 'Aspek', 'Jenis', 'Pertanyaan', 'Opsi_JSON', 'Wajib'], num: { Urutan: 1 } },
  Kuisioner_Jawaban: { pk: 'ID_Jawaban', cols: ['ID_Jawaban', 'ID_Form', 'Respon_Ref', 'Respon_Jenis', 'Respon_Nama', 'Jawaban_JSON', 'Waktu'], num: {} },
  Pendaftar: { pk: 'ID_Pendaftar', cols: ['ID_Pendaftar', 'ID_Kegiatan', 'Nama', 'Identitas', 'No_HP', 'Email', 'NPSN', 'Asal_Sekolah', 'ID_Foto', 'Divisi_1', 'Divisi_2', 'Status', 'Divisi_Ditetapkan', 'ID_User', 'Waktu', 'Diproses_Oleh', 'Catatan'], num: {} },
  Scan_Log: { pk: 'ID_Scan', cols: ['ID_Scan', 'ID_Kegiatan', 'ID_User', 'Jenis', 'Nama', 'Waktu', 'ID_Petugas', 'Nama_Petugas', 'Metode', 'Status', 'ID_Klien'], num: {} },
  Template_Desain: { pk: 'ID_Template', cols: ['ID_Template', 'Jenis', 'Nama', 'Lebar_MM', 'Tinggi_MM', 'ID_Berkas', 'Layout_JSON', 'Aktif', 'Dibuat_Oleh', 'Diperbarui_Pada'], num: { Lebar_MM: 1, Tinggi_MM: 1 } }
};

/* ============================================================ PERAN */
G.ROLE = { PEMBINA: 'Pembina dan PJ', PENGURUS: 'Pengurus Inti', KOORDINATOR: 'Koordinator Bidang', KEPSEK: 'Kepala Sekolah', ANGGOTA: 'Anggota' };
G.JABATAN = {
  PEMBINA: ['Pengawas Sekolah', 'Kepala SD Inti'],
  PENGURUS: ['Ketua', 'Wakil Ketua', 'Sekretaris', 'Bendahara'],
  KOORDINATOR: ['Kurikulum dan Pembelajaran', 'Publikasi dan Dokumentasi'],
  KEPSEK: ['Kepala SD Imbas'],
  ANGGOTA: ['Guru Kelas', 'Guru Mata Pelajaran', 'Tenaga Kependidikan']
};
/** Kode peran = peran + jabatan. Inilah subjek pengaturan hak akses. */
G.KP = ['KETUA', 'WAKIL', 'SEKRETARIS', 'BENDAHARA', 'KOOR_KUR', 'KOOR_PUB', 'PEMBINA', 'KEPSEK', 'ANGGOTA'];
G.KP_LABEL = { KETUA: 'Ketua', WAKIL: 'Wakil Ketua', SEKRETARIS: 'Sekretaris', BENDAHARA: 'Bendahara', KOOR_KUR: 'Koordinator Kurikulum', KOOR_PUB: 'Koordinator Publikasi', PEMBINA: 'Pembina dan PJ', KEPSEK: 'Kepala Sekolah', ANGGOTA: 'Anggota' };
G.KP_KEBAL = ['KETUA'];     // hak aksesnya tetap, agar Ketua tidak bisa mengunci dirinya sendiri
G.PENANDA = { PETUGAS_SCAN: 'Petugas scan QR' };

/* ============================================================ MATRIKS HAK AKSES (PRD bagian 3.1 dan 3.2)
 * bawaan: satu huruf per kode peran sesuai urutan G.KP → u = lihat dan ubah, l = lihat saja, - = tidak.
 * min: keterangan yang tetap terlihat walau levelnya "tidak".
 */
G.FITUR = [
  { id: 'dashboard', label: 'Ringkasan penuh', bawaan: 'llllllll-', ubah: false, min: 'Tetap melihat ringkasan pribadi' },
  { id: 'program', label: 'Program kerja', bawaan: 'uuuuuulll', min: '' },
  { id: 'program_setuju', label: 'Persetujuan program kerja', bawaan: '------u--', lihat: false },
  { id: 'kegiatan', label: 'Kegiatan dan sesi presensi', bawaan: 'uuuluulll', min: 'Tetap dapat mengisi presensi' },
  { id: 'surat', label: 'Surat, SK, dan notulen', bawaan: 'uuullllll' },
  { id: 'surat_lampiran', label: 'Unggah lampiran kegiatan', bawaan: 'uuu-uu---', lihat: false },
  { id: 'kas', label: 'Kas gugus', bawaan: 'lllu--ll-', min: 'Tetap melihat saldo kas' },
  { id: 'kas_verifikasi', label: 'Verifikasi kas', bawaan: 'uu-------', lihat: false },
  { id: 'materi', label: 'Bank materi', bawaan: 'uuuuuuluu' },
  { id: 'materi_kurasi', label: 'Kurasi materi', bawaan: 'uuuuu----', lihat: false },
  { id: 'galeri', label: 'Galeri dan berita', bawaan: 'uuuuuulll' },
  { id: 'sekolah', label: 'Data sekolah', bawaan: 'uuuulllll' },
  { id: 'anggota', label: 'Akun anggota dan reset PIN', bawaan: 'ululllll-', min: 'Tetap melihat profil sendiri' },
  { id: 'laporan', label: 'Laporan', bawaan: 'llllllll-', ubah: false },
  { id: 'scan', label: 'Scan QR petugas', bawaan: 'uuu------' },
  { id: 'kuisioner', label: 'Kelola kuisioner dan hasil', bawaan: 'uuuluull-', min: 'Tetap dapat mengisi kuisioner' },
  { id: 'rekrutmen', label: 'Rekrutmen panitia', bawaan: 'uuu-lll--' },
  { id: 'studio', label: 'Studio dokumen', bawaan: 'uuu-lu---' },
  { id: 'notif', label: 'Notifikasi dan kontak', bawaan: 'ulu------' },
  { id: 'pengaturan', label: 'Pengaturan', bawaan: 'u-u------' },
  { id: 'log', label: 'Log audit', bawaan: 'l-l---l--', ubah: false }
];

/* ============================================================ PILIHAN TETAP */
G.STATUS_PROGRAM = ['Draf', 'Diajukan', 'Disetujui', 'Berjalan', 'Selesai'];
G.BIDANG = ['Kurikulum dan Pembelajaran', 'Publikasi dan Dokumentasi', 'Kesekretariatan', 'Keuangan'];
G.KATEGORI_MATERI = ['Kurikulum', 'Asesmen', 'Bahan Ajar', 'Modul Pelatihan', 'Praktik Baik'];
G.JENIS_SURAT = {
  'SK': { kode: 'SK', folder: '01_SK_dan_Surat_Resmi' },
  'Undangan': { kode: 'UND', folder: '01_SK_dan_Surat_Resmi' },
  'Surat Tugas': { kode: 'ST', folder: '01_SK_dan_Surat_Resmi' },
  'Surat Keterangan': { kode: 'KET', folder: '01_SK_dan_Surat_Resmi' },
  'Notulen': { kode: 'NOT', folder: '02_Notulen_dan_Berita_Acara' },
  'Berita Acara': { kode: 'BA', folder: '02_Notulen_dan_Berita_Acara' },
  'Daftar Hadir': { kode: 'DH', folder: '02_Notulen_dan_Berita_Acara' },
  'Lampiran Kegiatan': { kode: 'LMP', folder: '02_Notulen_dan_Berita_Acara' }
};
G.FOLDER = ['01_SK_dan_Surat_Resmi', '02_Notulen_dan_Berita_Acara', '03_Bukti_Keuangan_Kas', '04_Dokumentasi_Foto', '05_Materi_dan_Praktik_Baik', '06_Desain_Studio', '07_Cadangan'];
G.FOLDER_INDUK = 'SIM_GUGUS_073_SEPATAN_TIMUR';
/** Batas berkas per kelompok unggahan (PRD bagian 4.2). */
G.BATAS_BERKAS = {
  surat: { folder: '01_SK_dan_Surat_Resmi', mime: ['application/pdf'], maks: 10 },
  notulen: { folder: '02_Notulen_dan_Berita_Acara', mime: ['application/pdf'], maks: 10 },
  bukti: { folder: '03_Bukti_Keuangan_Kas', mime: ['image/jpeg', 'image/png', 'application/pdf'], maks: 5 },
  foto: { folder: '04_Dokumentasi_Foto', mime: ['image/jpeg', 'image/png'], maks: 5 },
  materi: { folder: '05_Materi_dan_Praktik_Baik', mime: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'], maks: 10 },
  desain: { folder: '06_Desain_Studio', mime: ['image/png', 'image/jpeg'], maks: 8 },
  logo: { folder: '06_Desain_Studio', mime: ['image/png', 'image/jpeg'], maks: 2 }
};
G.LAYANAN_SCAN = { HADIR: 'Kehadiran', SNACK: 'Snack', MAKAN: 'Makan', KIT: 'Seminar kit' };
G.PAKET_HADIR = ['HADIR', 'SNACK'];
G.JENIS_STUDIO = { SERTIFIKAT: [297, 210], KARTU: [86, 54], NAMETAG: [90, 55], UNDANGAN: [148, 210], LABEL: [70, 35] };
G.DIVISI = ['Acara', 'Kesekretariatan', 'Konsumsi', 'Dokumentasi', 'Perlengkapan'];

/* ============================================================ KEJADIAN NOTIFIKASI
 * Saklar dua lapis: saklar utama per kanal + matriks per kejadian (bisa diubah di menu Notifikasi).
 */
G.KEJADIAN = {
  KEGIATAN_BARU: { label: 'Kegiatan baru dibuat', wa: false, email: false, subjek: 'Undangan kegiatan: {judul}', pesan: 'Yth. {nama},\n\nAnda diundang pada kegiatan *{judul}*.\nHari, tanggal: {hari_tanggal}\nWaktu: {jam}\nTempat: {lokasi}\n\nTautan: {link}\n{gugus}' },
  PENGINGAT_KEGIATAN: { label: 'Pengingat H-1 kegiatan', wa: false, email: true, subjek: 'Pengingat besok: {judul}', pesan: 'Yth. {nama},\n\nBesok ada kegiatan *{judul}*.\nHari, tanggal: {hari_tanggal}\nWaktu: {jam}\nTempat: {lokasi}\n\nMohon hadir tepat waktu dan membawa ponsel untuk presensi.\n{gugus}' },
  KAS_DITOLAK: { label: 'Transaksi kas ditolak', wa: false, email: true, subjek: 'Transaksi kas perlu diperbaiki', pesan: 'Yth. {nama},\n\nTransaksi "{uraian}" sebesar {nominal} ditolak.\nCatatan: {catatan}\n\nSilakan perbaiki di menu Kas Gugus.\n{gugus}' },
  MATERI_DITINJAU: { label: 'Materi selesai dikurasi', wa: false, email: true, subjek: 'Hasil kurasi materi: {judul}', pesan: 'Yth. {nama},\n\nMateri "{judul}" berstatus {status}.\n{catatan}\n\nTerima kasih sudah berbagi.\n{gugus}' },
  KUISIONER: { label: 'Undangan mengisi kuisioner', wa: true, email: true, subjek: 'Mohon isi kuisioner: {judul}', pesan: 'Yth. {nama},\n\nMohon luangkan waktu mengisi kuisioner "{judul}".\nTautan: {link}\n\nTerima kasih.\n{gugus}' },
  REKRUT_DITERIMA: { label: 'Pendaftar panitia diterima', wa: true, email: true, subjek: 'Anda diterima sebagai panitia {acara}', pesan: 'Selamat {nama},\n\nAnda diterima sebagai panitia *{acara}* pada divisi *{divisi}*.\n{catatan}\nTautan: {link}\n{gugus}' },
  REKRUT_DITOLAK: { label: 'Pendaftar panitia belum diterima', wa: false, email: false, subjek: 'Hasil pendaftaran panitia {acara}', pesan: 'Yth. {nama},\n\nTerima kasih sudah mendaftar sebagai panitia {acara}. Saat ini Anda belum dapat kami terima.\n{catatan}\n{gugus}' },
  REKRUT_PINDAH: { label: 'Penempatan divisi berubah', wa: true, email: false, subjek: 'Perubahan divisi panitia {acara}', pesan: 'Yth. {nama},\n\nPenempatan Anda pada panitia {acara} berubah dari {divisi_lama} menjadi *{divisi}*.\n{gugus}' }
};

/* ============================================================ PENGATURAN BAWAAN (tab Pengaturan) */
G.PENGATURAN = {
  NAMA_GUGUS: ['Komunitas Belajar Gugus 073', 'Nama pada kop surat dan laporan'],
  KECAMATAN: ['Sepatan Timur', 'Kecamatan'],
  KABUPATEN: ['Kabupaten Tangerang', 'Kabupaten atau kota'],
  EMAIL_RESMI: ['', 'Email resmi gugus'],
  ALAMAT: ['', 'Alamat sekretariat'],
  KOP_ATAS: ['PEMERINTAH KABUPATEN TANGERANG', 'Baris pertama kop surat'],
  ID_LOGO: ['', 'ID berkas logo di Drive'],
  MOTTO: ['Belajar bersama, maju bersama.', 'Kalimat motivasi di sidebar'],
  TAHUN_AJARAN: ['2026/2027', 'Tahun ajaran berjalan'],
  SEMESTER: ['Ganjil', 'Semester berjalan'],
  FORMAT_NOMOR: ['{NO}/GUGUS-073/{KODE}/{BULAN}/{TAHUN}', 'Format nomor surat'],
  NOMOR_LANJUT: ['', 'Nomor surat terakhir sebelum memakai aplikasi, ditulis tahun:nomor'],
  KATEGORI_MASUK: ['Saldo Awal, Iuran Wajib, Hibah atau Bantuan, Lainnya', 'Kategori pemasukan'],
  KATEGORI_KELUAR: ['Konsumsi, Narasumber, ATK, Transportasi, Lainnya', 'Kategori pengeluaran'],
  PENGINGAT_EMAIL: ['YA', 'Pengingat kegiatan H-1'],
  KETUA_BERHALANGAN: ['TIDAK', 'YA = Wakil Ketua boleh memverifikasi kas'],
  NOTIF_EMAIL_AKTIF: ['YA', 'Saklar utama email'],
  NOTIF_WA_AKTIF: ['TIDAK', 'Saklar utama WhatsApp'],
  NOTIF_MATRIKS: ['', 'Matriks notifikasi per kejadian (JSON)'],
  WA_BATCH: ['20', 'Pesan WhatsApp per kiriman'],
  WA_JEDA: ['5', 'Jeda antarpesan WhatsApp (detik)'],
  AKSES_PERAN: ['', 'Hak akses khusus per peran (JSON)'],
  APP_URL: ['', 'Alamat aplikasi di GitHub Pages']
};
/** Pengaturan yang boleh dibaca semua pengguna. */
G.SET_PUBLIK = ['NAMA_GUGUS', 'KECAMATAN', 'KABUPATEN', 'EMAIL_RESMI', 'ALAMAT', 'KOP_ATAS', 'ID_LOGO', 'MOTTO', 'TAHUN_AJARAN', 'SEMESTER', 'FORMAT_NOMOR', 'KATEGORI_MASUK', 'KATEGORI_KELUAR', 'KETUA_BERHALANGAN', 'APP_URL'];
/** Rahasia yang boleh diisi dari dashboard (allowlist). Nilainya hanya masuk ke Script Properties. */
G.RAHASIA_DASHBOARD = ['FONNTE_TOKEN'];

/* ============================================================ TEMPLATE SURAT (penanda {{...}}) */
G.TPL_SURAT = {
  'SK': 'Menimbang:\n1. bahwa untuk kelancaran program Komunitas Belajar {{gugus}} perlu ditetapkan {{judul}};\n2. bahwa nama yang tercantum dianggap mampu melaksanakan tugas.\n\nMengingat:\n1. Program Kerja {{gugus}} Tahun Ajaran {{tahun_ajaran}};\n2. Hasil musyawarah pengurus.\n\nMEMUTUSKAN\n\nMenetapkan {{judul}}. Keputusan ini berlaku sejak tanggal ditetapkan. Bila terdapat kekeliruan akan diperbaiki sebagaimana mestinya.',
  'Undangan': 'Dengan hormat,\n\nKami mengundang Bapak/Ibu untuk hadir pada kegiatan yang akan dilaksanakan pada:\n\nHari, tanggal : {{hari_tanggal}}\nWaktu : {{jam}}\nTempat : {{lokasi}}\nAcara : {{kegiatan}}\n\nMengingat pentingnya kegiatan ini, kami mohon Bapak/Ibu hadir tepat waktu.\n\nAtas perhatian dan kehadirannya kami ucapkan terima kasih.',
  'Surat Tugas': 'Yang bertanda tangan di bawah ini, Ketua {{gugus}}, menugaskan:\n\nNama : ........................................\nNIP : ........................................\nJabatan : ........................................\nUnit kerja : ........................................\n\nuntuk mengikuti {{kegiatan}} pada {{hari_tanggal}}, {{jam}}, bertempat di {{lokasi}}.\n\nSurat tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.',
  'Surat Keterangan': 'Yang bertanda tangan di bawah ini, Ketua {{gugus}}, menerangkan bahwa:\n\nNama : ........................................\nNIP : ........................................\nUnit kerja : ........................................\n\nadalah benar anggota aktif {{gugus}} Kecamatan {{kecamatan}} pada Tahun Ajaran {{tahun_ajaran}}.\n\nSurat keterangan ini dibuat untuk dipergunakan sebagaimana mestinya.',
  'Notulen': 'Kegiatan : {{kegiatan}}\nHari, tanggal : {{hari_tanggal}}\nWaktu : {{jam}}\nTempat : {{lokasi}}\nPeserta hadir : {{jumlah_hadir}} orang\n\nPokok bahasan:\n1. ................................................................\n2. ................................................................\n\nHasil dan kesepakatan:\n1. ................................................................\n2. ................................................................\n\nTindak lanjut:\n1. ................................................................',
  'Berita Acara': 'Pada hari ini, {{hari_tanggal}}, bertempat di {{lokasi}}, telah dilaksanakan {{kegiatan}} {{gugus}} yang dihadiri {{jumlah_hadir}} orang peserta.\n\nKegiatan berjalan dengan tertib dan lancar dengan hasil sebagai berikut:\n1. ................................................................\n2. ................................................................\n\nDemikian berita acara ini dibuat dengan sebenarnya.'
};

/**
 * Logika_Inti.gs — utilitas, hak akses, sesi, login, pengaturan, dan log audit.
 * Murni: hanya memakai E.* sehingga aturan yang sama berjalan di server, mode demo, dan uji otomatis.
 */
var G = (typeof G === 'object' && G) || {};
G.A = G.A || {};

/* ============================================================ UTILITAS */
G.galat = function (code, message, fields) { var e = new Error(message); e.code = code; e.fields = fields; return e; };
G.salah = function (message, fields) { return G.galat('VALIDATION', message, fields); };
/** Bagian tanggal zona WIB (UTC+7) tanpa bergantung zona server. */
G.wib = function (ms) { var s = new Date((ms === undefined ? E.now() : ms) + 7 * 3600e3).toISOString(); return { tgl: s.slice(0, 10), jam: s.slice(11, 16), penuh: s.slice(0, 10) + ' ' + s.slice(11, 19) }; };
G.ms = function (tgl, jam) { return Date.parse(String(tgl).slice(0, 10) + 'T' + (jam && /^\d{2}:\d{2}/.test(jam) ? String(jam).slice(0, 5) : '00:00') + ':00+07:00'); };
G.BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
G.ROMAWI = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
G.HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
G.hariTanggal = function (tgl) { if (!G.tglValid(tgl)) return ''; var d = new Date(tgl + 'T00:00:00Z'); return G.HARI[d.getUTCDay()] + ', ' + d.getUTCDate() + ' ' + G.BULAN[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
G.tglValid = function (t) { return /^\d{4}-\d{2}-\d{2}$/.test(String(t)) && !isNaN(Date.parse(t + 'T00:00:00Z')); };
G.jamValid = function (j) { return /^([01]\d|2[0-3]):[0-5]\d$/.test(String(j)); };
G.str = function (v, maks) { return String(v === null || v === undefined ? '' : v).trim().slice(0, maks || 500); };
G.lower = function (v) { return G.str(v, 200).toLowerCase(); };
G.json = function (s, def) { try { return s ? JSON.parse(s) : def; } catch (e) { return def; } };
G.rupiah = function (n) { return 'Rp ' + String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
G.isi = function (tpl, v) { return String(tpl || '').replace(/\{(\w+)\}/g, function (m, k) { return v[k] === undefined || v[k] === null ? '' : String(v[k]); }); };
G.hp = function (v) { var s = String(v === null || v === undefined ? '' : v).replace(/[^\d]/g, ''); if (!s) return ''; if (s.indexOf('62') === 0) s = '0' + s.slice(2); else if (s[0] === '8') s = '0' + s; return s; };
G.hp62 = function (v) { var s = G.hp(v); return s ? '62' + s.slice(1) : ''; };
G.hpValid = function (v) { return /^08\d{7,12}$/.test(G.hp(v)); };
G.emailValid = function (v) { return /^[^@\s,;]+@[^@\s,;]+\.[^@\s,;]{2,}$/.test(String(v || '')); };
G.peta = function (rows, k) { var m = {}; rows.forEach(function (r) { m[r[k]] = r; }); return m; };
G.kelompok = function (rows, k) { var m = {}; rows.forEach(function (r) { (m[r[k]] = m[r[k]] || []).push(r); }); return m; };
G.pilih = function (o, ks) { var r = {}; ks.forEach(function (k) { r[k] = o[k]; }); return r; };
/** Tahun ajaran dan semester dari sebuah tanggal: Juli–Desember = Ganjil, Januari–Juni = Genap. */
G.periode = function (tgl) { var y = +String(tgl).slice(0, 4), m = +String(tgl).slice(5, 7); return m >= 7 ? { ta: y + '/' + (y + 1), smt: 'Ganjil' } : { ta: (y - 1) + '/' + y, smt: 'Genap' }; };
G.dalam = function (tgl, ta, smt) { if (!tgl) return false; var p = G.periode(tgl); return (!ta || p.ta === ta) && (!smt || smt === 'Semua' || p.smt === smt); };
G.periodeLalu = function (ta, smt) { var y = +String(ta).slice(0, 4); return smt === 'Genap' ? { ta: ta, smt: 'Ganjil' } : smt === 'Ganjil' ? { ta: (y - 1) + '/' + y, smt: 'Genap' } : { ta: (y - 1) + '/' + y, smt: 'Semua' }; };

/* ============================================================ PENGATURAN */
G.set = function (k, def) { var r = E.db.get('Pengaturan', k); if (r && r.Nilai !== '') return r.Nilai; if (def !== undefined) return def; return G.PENGATURAN[k] ? G.PENGATURAN[k][0] : ''; };
G.tulisSet = function (k, v) {
  if (E.db.get('Pengaturan', k)) E.db.update('Pengaturan', k, { Nilai: String(v) });
  else E.db.insert('Pengaturan', [{ Kunci: k, Nilai: String(v), Keterangan: G.PENGATURAN[k] ? G.PENGATURAN[k][1] : '' }]);
};
G.daftarKategori = function (jenis) { return G.set(jenis === 'Masuk' ? 'KATEGORI_MASUK' : 'KATEGORI_KELUAR').split(',').map(function (s) { return s.trim(); }).filter(Boolean); };

/* ============================================================ HAK AKSES */
G.kp = function (u) {
  var j = u.Jabatan_Gugus;
  if (u.Role === 'PENGURUS') return { 'Ketua': 'KETUA', 'Wakil Ketua': 'WAKIL', 'Sekretaris': 'SEKRETARIS', 'Bendahara': 'BENDAHARA' }[j] || 'ANGGOTA';
  if (u.Role === 'KOORDINATOR') return j === 'Publikasi dan Dokumentasi' ? 'KOOR_PUB' : 'KOOR_KUR';
  return G.ROLE[u.Role] ? u.Role : 'ANGGOTA';
};
/** Level setiap fitur untuk sebuah kode peran: 'u' ubah, 'l' lihat, '-' tidak. Pengaturan khusus menimpa bawaan. */
G.akses = function (kp) {
  var i = G.KP.indexOf(kp), khusus = G.KP_KEBAL.indexOf(kp) > -1 ? null : (G.json(G.set('AKSES_PERAN'), {}) || {})[kp], o = {};
  G.FITUR.forEach(function (f) { var lv = khusus && khusus[f.id] ? khusus[f.id] : f.bawaan[i]; o[f.id] = lv || '-'; });
  return o;
};
G.boleh = function (c, fitur, mode) { var lv = c.akses[fitur]; return mode === 'u' ? lv === 'u' : lv === 'u' || lv === 'l'; };
G.wajib = function (c, fitur, mode, pesan) { if (!G.boleh(c, fitur, mode)) throw G.galat('FORBIDDEN', pesan || 'Peran Anda tidak memiliki izin untuk aksi ini.'); };
G.punya = function (c, penanda) { return String(c.u.Penanda || '').split(',').indexOf(penanda) > -1; };

/* ============================================================ SESI (token HMAC, tanpa penyimpanan) */
G.SESI_JAM = 6;
G.sidik = function (u) { return E.hmac('pin|' + u.PIN_Hash).slice(0, 10); };       // PIN berganti = semua token lama gugur
G.buatToken = function (u) { var t = E.now(), b = E.b64u(JSON.stringify({ u: u.ID_User, i: t, x: t + G.SESI_JAM * 3600e3, j: E.acak(8), f: G.sidik(u) })); return b + '.' + E.hmac(b); };
G.sama = function (a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };
G.cekSesi = function (token) {
  try {
    var p = String(token || '').split('.'); if (p.length !== 2 || !G.sama(E.hmac(p[0]), p[1])) return { u: null };
    var o = JSON.parse(E.unb64u(p[0])); if (!o.x || o.x < E.now()) return { u: null, habis: true };
    if (E.cache.get('keluar_' + o.j)) return { u: null, habis: true };
    var u = E.db.get('Pengguna', o.u); if (!u || u.Status !== 'Aktif' || G.sidik(u) !== o.f) return { u: null, habis: true };
    return { u: u, j: o.j };
  } catch (e) { return { u: null }; }
};

/* ============================================================ PENGENDALI AKSI: sesi → izin → jalankan → respons */
G.konteks = function (u) { var kp = G.kp(u); return { u: u, id: u.ID_User, kp: kp, akses: G.akses(kp) }; };
G.handle = function (req) {
  var a = G.A[req.action], p = req.payload || {};
  if (!a) return { ok: false, error: { code: 'UNKNOWN', message: 'Aksi tidak dikenal: ' + req.action } };
  var periksa = function () {
    var c = { u: null, id: '', kp: '', akses: {} };
    if (a.publik) return c;
    var s = G.cekSesi(req.token);
    if (!s.u) throw G.galat('AUTH_REQUIRED', s.habis ? 'Sesi Anda sudah berakhir. Silakan masuk lagi.' : 'Silakan masuk terlebih dahulu.');
    c = G.konteks(s.u); c.jti = s.j;
    if (s.u.Wajib_Ganti_PIN === 'YA' && !a.sebelumGanti) throw G.galat('PIN_WAJIB', 'Buat PIN baru terlebih dahulu.');
    if (a.fitur && !G.boleh(c, a.fitur, a.mode || (a.tulis ? 'u' : 'l')) && !(a.penanda && G.punya(c, a.penanda))) throw G.galat('FORBIDDEN', 'Peran Anda tidak memiliki izin untuk aksi ini.');
    return c;
  };
  try {
    var data;
    if (a.tulis) {
      var kid = req.rid ? 'idem_' + req.rid : '';
      if (kid) { var lama = E.cache.get(kid); if (lama) return JSON.parse(lama); }        // permintaan yang sama terkirim ulang
      if (a.pra) { var c0 = periksa(); p._pra = a.pra(c0, p); }                            // kerja lambat (unggah berkas, hash) di luar lock
      data = E.lock(function () {
        if (kid) { var l2 = E.cache.get(kid); if (l2) return { __ulang: JSON.parse(l2) }; }
        return a.fn(periksa(), p);
      });
      if (data && data.__ulang) return data.__ulang;
      if (data && data.__tolak) return { ok: false, error: data.__tolak };                 // ditolak, tetapi perubahan (mis. hitungan gagal) tetap tersimpan
      var res = { ok: true, data: data === undefined ? null : data };
      if (kid && !a.sekali) { var s = JSON.stringify(res); if (s.length < 90000) E.cache.put(kid, s, 600); }
      return res;
    }
    data = a.fn(periksa(), p);
    return { ok: true, data: data === undefined ? null : data };
  } catch (e) {
    if (!e.code || typeof e.code !== 'string') { try { console.error(req.action + ': ' + (e.stack || e)); } catch (x) { } }
    var kode = typeof e.code === 'string' ? e.code : 'SERVER';
    return { ok: false, error: { code: kode, message: kode === 'SERVER' ? G.pesanServer(e) : e.message, fields: e.fields } };
  }
};
G.pesanServer = function (e) {
  var m = String(e && e.message || e);
  if (/quota|too many times|Limit Exceeded/i.test(m)) return 'Kuota layanan Google hari ini sedang penuh. Coba lagi beberapa menit lagi.';
  if (/setup\(\)/.test(m)) return m;
  return 'Terjadi kesalahan di server. Coba lagi. Bila berulang, hubungi Sekretaris Gugus. (' + m.slice(0, 120) + ')';
};
G.log = function (c, aksi, objek, id, ket) { E.db.append('Log_Audit', [{ Waktu: G.wib().penuh, ID_User: (c && c.id) || (c && c.sistem) || '-', Aksi: aksi, Objek: objek, ID_Objek: id || '', Keterangan: G.str(ket, 300) }]); };
/** Batas laju sederhana untuk aksi publik. */
G.batasLaju = function (kunci, maks, detik) { var k = 'laju_' + kunci, n = +(E.cache.get(k) || 0); if (n >= maks) throw G.galat('RATE_LIMIT', 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.'); E.cache.put(k, n + 1, detik); };

/* ============================================================ LOGIN DAN PIN (PRD 5.1) */
G.cekPin = function (pin) {
  pin = String(pin || '');
  if (!/^\d{6,12}$/.test(pin)) throw G.salah('PIN harus 6 sampai 12 angka.', { pin: 1 });
  if (/^(\d)\1+$/.test(pin) || '01234567890123'.indexOf(pin) > -1 || '98765432109876'.indexOf(pin) > -1) throw G.salah('PIN terlalu mudah ditebak. Pilih kombinasi lain.', { pin: 1 });
  return pin;
};
G.pinBaru = function (pin) { var salt = E.acak(16); return { PIN_Salt: salt, PIN_Hash: E.hashPin(pin, salt) }; };
G.pinAcak = function () { var p; do { p = E.acak(6, '0123456789'); } while (/^(\d)\1+$/.test(p) || '01234567890'.indexOf(p) > -1 || '9876543210'.indexOf(p) > -1); return p; };
G.saya = function (c) {
  var u = c.u, s = E.db.get('Sekolah', u.NPSN);
  return { id: u.ID_User, nama: u.Nama, email: u.Email, nip: u.NIP_NUPTK, hp: u.No_HP, role: u.Role, peran: G.ROLE[u.Role] || 'Anggota', jabatan: u.Jabatan_Gugus, kp: c.kp, npsn: u.NPSN, sekolah: s ? s.Nama_Sekolah : '', qr: u.Token_QR, penanda: String(u.Penanda || '').split(',').filter(Boolean) };
};
G.A['publik.info'] = { publik: true, cache: true, fn: function () { return { gugus: G.set('NAMA_GUGUS'), kecamatan: G.set('KECAMATAN'), motto: G.set('MOTTO') }; } };
G.A['auth.login'] = {
  publik: true, tulis: true,
  pra: function (c, p) {                                        // hash PIN dihitung di luar lock
    var email = G.lower(p.email), u = E.db.all('Pengguna').filter(function (x) { return x.Email === email; })[0];
    return { email: email, hash: E.hashPin(String(p.pin || ''), u ? u.PIN_Salt : 'tanpa-akun'), salt: u ? u.PIN_Salt : '' };
  },
  fn: function (c, p) {
    var q = p._pra, now = E.now(), gagal = { code: 'LOGIN_GAGAL', message: 'Email atau PIN salah. Setelah 5 kali salah, akun terkunci 15 menit.' };
    if (!G.emailValid(q.email)) throw G.salah('Tulis alamat email yang benar.', { email: 1 });
    var u = E.db.all('Pengguna').filter(function (x) { return x.Email === q.email; })[0];
    if (!u) { G.batasLaju('login_' + q.email, 20, 900); return { __tolak: gagal }; }
    if (+u.Terkunci_Sampai > now) return { __tolak: { code: 'TERKUNCI', message: 'Akun terkunci karena 5 kali salah PIN. Coba lagi ' + Math.ceil((u.Terkunci_Sampai - now) / 60000) + ' menit lagi.' } };
    if (u.PIN_Salt !== q.salt || !G.sama(u.PIN_Hash, q.hash)) {
      var n = (+u.Terkunci_Sampai ? 0 : +u.Gagal_Login || 0) + 1, kunci = n >= 5;
      E.db.update('Pengguna', u.ID_User, { Gagal_Login: kunci ? 0 : n, Terkunci_Sampai: kunci ? now + 15 * 60000 : '' });
      if (kunci) { G.log({ id: u.ID_User }, 'Terkunci', 'Akun', u.ID_User, '5 kali salah PIN'); return { __tolak: { code: 'TERKUNCI', message: 'PIN salah 5 kali. Akun terkunci 15 menit.' } }; }
      return { __tolak: gagal };
    }
    if (u.Status !== 'Aktif') return { __tolak: { code: 'NONAKTIF', message: 'Akun ini tidak aktif. Hubungi Sekretaris Gugus.' } };
    if (+u.Gagal_Login || +u.Terkunci_Sampai) E.db.update('Pengguna', u.ID_User, { Gagal_Login: 0, Terkunci_Sampai: '' });
    G.log({ id: u.ID_User }, 'Masuk', 'Akun', u.ID_User, '');
    return { token: G.buatToken(u), wajibGanti: u.Wajib_Ganti_PIN === 'YA', uid: u.ID_User };
  }
};
G.A['auth.gantiPin'] = {
  tulis: true, sebelumGanti: true,
  pra: function (c, p) { G.cekPin(p.baru); return { lama: c.u.Wajib_Ganti_PIN === 'YA' ? '' : E.hashPin(String(p.lama || ''), c.u.PIN_Salt), ulang: E.hashPin(String(p.baru), c.u.PIN_Salt), baru: G.pinBaru(p.baru) }; },
  fn: function (c, p) {
    if (c.u.Wajib_Ganti_PIN !== 'YA' && !G.sama(p._pra.lama, c.u.PIN_Hash)) throw G.salah('PIN lama salah.', { lama: 1 });
    if (G.sama(p._pra.ulang, c.u.PIN_Hash)) throw G.salah('PIN baru harus berbeda dari PIN lama.', { baru: 1 });
    E.db.update('Pengguna', c.id, { PIN_Hash: p._pra.baru.PIN_Hash, PIN_Salt: p._pra.baru.PIN_Salt, Wajib_Ganti_PIN: 'TIDAK' });
    G.log(c, 'Ganti PIN', 'Akun', c.id, '');
    return { token: G.buatToken(E.db.get('Pengguna', c.id)) };
  }
};
G.A['auth.keluar'] = { sebelumGanti: true, fn: function (c) { E.cache.put('keluar_' + c.jti, '1', 21600); return null; } };

/** Satu panggilan untuk seluruh kerangka aplikasi: identitas, hak akses, pengaturan publik, sekolah, dan tugas. */
G.A['auth.boot'] = {
  cache: true, fn: function (c) {
    var set = {}; G.SET_PUBLIK.forEach(function (k) { set[k] = G.set(k); });
    set.PENGINGAT_EMAIL = G.set('PENGINGAT_EMAIL');
    var ta = {}; ta[G.set('TAHUN_AJARAN')] = 1; ta[G.periode(G.wib().tgl).ta] = 1;
    E.db.all('Kegiatan').forEach(function (k) { if (k.Tanggal) ta[G.periode(k.Tanggal).ta] = 1; });
    E.db.all('Program_Kerja').forEach(function (k) { if (k.Tahun_Ajaran) ta[k.Tahun_Ajaran] = 1; });
    return {
      me: G.saya(c), akses: c.akses, set: set, tahun: Object.keys(ta).sort().reverse(),
      sekolah: E.db.all('Sekolah').map(function (s) { return { npsn: s.NPSN, nama: s.Nama_Sekolah, status: s.Status_Gugus, aktif: s.Status_Aktif !== 'Nonaktif' }; }),
      tugas: G.tugas(c), versi: G.VERSI
    };
  }
};
/** Pekerjaan yang menunggu tindakan pengguna ini (lonceng di header). */
G.tugas = function (c) {
  var t = [], n;
  var tambah = function (n, teks, ke) { if (n) t.push({ n: n, teks: teks, ke: ke }); };
  if (G.boleh(c, 'kas_verifikasi', 'u') && (c.kp !== 'WAKIL' || G.set('KETUA_BERHALANGAN') === 'YA')) { n = E.db.all('Kas_Keuangan').filter(function (k) { return k.Status_Verifikasi === 'Menunggu' && k.Pencatat !== c.id; }).length; tambah(n, 'transaksi kas menunggu verifikasi', 'kas'); }
  if (c.kp === 'BENDAHARA') { n = E.db.all('Kas_Keuangan').filter(function (k) { return k.Status_Verifikasi === 'Ditolak'; }).length; tambah(n, 'transaksi kas ditolak dan perlu diperbaiki', 'kas'); }
  if (G.boleh(c, 'program_setuju', 'u')) { n = E.db.all('Program_Kerja').filter(function (k) { return k.Status === 'Diajukan'; }).length; tambah(n, 'program kerja menunggu persetujuan', 'program'); }
  if (G.boleh(c, 'materi_kurasi', 'u')) { n = E.db.all('Bank_Materi').filter(function (k) { return k.Status_Kurasi === 'Menunggu'; }).length; tambah(n, 'materi menunggu kurasi', 'materi'); }
  if (G.boleh(c, 'rekrutmen', 'u')) { n = E.db.all('Pendaftar').filter(function (k) { return k.Status === 'Menunggu'; }).length; tambah(n, 'pendaftar panitia menunggu seleksi', 'rekrutmen'); }
  tambah(G.kuisBelum(c).length, 'kuisioner belum Anda isi', 'kuisioner');
  return t;
};

/* ============================================================ PENGATURAN, RAHASIA, LOG, HAK AKSES */
G.A['pengaturan.get'] = {
  fitur: 'pengaturan', mode: 'l', cache: true, fn: function () {
    var o = {}; Object.keys(G.PENGATURAN).forEach(function (k) { if (k !== 'AKSES_PERAN') o[k] = G.set(k); });
    return { set: o };
  }
};
G.A['pengaturan.simpan'] = {
  fitur: 'pengaturan', tulis: true, pra: function (c, p) { return p.logo ? G.simpanBerkas(c, Object.assign({ jenis: 'logo' }, p.logo)).id : ''; },
  fn: function (c, p) {
    var n = p.nilai || {}, ubah = [];
    var tolak = { AKSES_PERAN: 1, NOTIF_MATRIKS: 1, ID_LOGO: 1 };
    if (n.FORMAT_NOMOR !== undefined && n.FORMAT_NOMOR.indexOf('{NO}') === -1) throw G.salah('Format nomor surat harus memuat {NO}.', { FORMAT_NOMOR: 1 });
    if (n.TAHUN_AJARAN !== undefined && !/^\d{4}\/\d{4}$/.test(n.TAHUN_AJARAN)) throw G.salah('Tahun ajaran ditulis seperti 2026/2027.', { TAHUN_AJARAN: 1 });
    if (n.EMAIL_RESMI && !G.emailValid(n.EMAIL_RESMI)) throw G.salah('Email resmi tidak valid.', { EMAIL_RESMI: 1 });
    if (n.APP_URL) { n.APP_URL = G.str(n.APP_URL, 300).replace(/[#?].*$/, '').replace(/index\.html$/, ''); if (!/^https:\/\//.test(n.APP_URL)) throw G.salah('Alamat aplikasi harus diawali https://', { APP_URL: 1 }); }
    ['KATEGORI_MASUK', 'KATEGORI_KELUAR'].forEach(function (k) { if (n[k] !== undefined) { n[k] = n[k].split(',').map(function (s) { return s.trim(); }).filter(Boolean).join(', '); if (!n[k]) throw G.salah('Kategori kas tidak boleh kosong.'); } });
    if (p._pra) { G.tulisSet('ID_LOGO', p._pra); ubah.push('ID_LOGO'); }
    Object.keys(n).forEach(function (k) { if (!G.PENGATURAN[k] || tolak[k]) return; var v = G.str(n[k], 2000); if (v !== G.set(k)) { G.tulisSet(k, v); ubah.push(k); } });
    if (ubah.length) G.log(c, 'Ubah', 'Pengaturan', '', ubah.join(', '));
    return { berubah: ubah.length };
  }
};
G.A['rahasia.status'] = { fitur: 'pengaturan', mode: 'u', fn: function () { var o = {}; G.RAHASIA_DASHBOARD.forEach(function (k) { o[k] = E.rahasia.status(k); }); return o; } };
G.A['rahasia.simpan'] = {
  fitur: 'pengaturan', tulis: true, fn: function (c, p) {
    if (G.RAHASIA_DASHBOARD.indexOf(p.kunci) === -1) throw G.galat('FORBIDDEN', 'Kunci ini tidak boleh diubah dari aplikasi.');
    if (!p.nilai) return { berubah: 0 };
    E.rahasia.simpan(p.kunci, p.nilai);
    G.log(c, p.nilai === '__HAPUS__' ? 'Hapus' : 'Ubah', 'Token WhatsApp', p.kunci, 'nilai disamarkan');
    return E.rahasia.status(p.kunci);
  }
};
G.A['log.list'] = {
  fitur: 'log', cache: true, fn: function (c, p) {
    var u = G.peta(E.db.all('Pengguna'), 'ID_User');
    return E.db.tail('Log_Audit', Math.min(+p.n || 300, 1000)).map(function (r) { return { waktu: r.Waktu, nama: u[r.ID_User] ? u[r.ID_User].Nama : (r.ID_User || 'Sistem'), aksi: r.Aksi, objek: r.Objek, id: r.ID_Objek, ket: r.Keterangan }; });
  }
};
G.A['akses.get'] = {
  cache: true, fn: function (c) {
    if (c.kp !== 'KETUA') throw G.galat('FORBIDDEN', 'Hanya Ketua yang mengatur hak akses.');
    var n = {}; E.db.all('Pengguna').forEach(function (u) { if (u.Status === 'Aktif') { var k = G.kp(u); n[k] = (n[k] || 0) + 1; } });
    return {
      fitur: G.FITUR.map(function (f) { return { id: f.id, label: f.label, ubah: f.ubah !== false, lihat: f.lihat !== false, min: f.min || '' }; }),
      subjek: G.KP.filter(function (k) { return G.KP_KEBAL.indexOf(k) === -1; }).map(function (k) { var b = {}, i = G.KP.indexOf(k); G.FITUR.forEach(function (f) { b[f.id] = f.bawaan[i]; }); return { id: k, nama: G.KP_LABEL[k], akun: n[k] || 0, bawaan: b }; }),
      atur: G.json(G.set('AKSES_PERAN'), {}) || {}
    };
  }
};
G.A['akses.simpan'] = {
  tulis: true, fn: function (c, p) {
    if (c.kp !== 'KETUA') throw G.galat('FORBIDDEN', 'Hanya Ketua yang mengatur hak akses.');
    var atur = G.json(G.set('AKSES_PERAN'), {}) || {}, ket = [];
    Object.keys(p.atur || {}).forEach(function (k) {
      if (G.KP.indexOf(k) === -1 || G.KP_KEBAL.indexOf(k) > -1) throw G.salah('Peran ini tidak bisa diatur.');
      if (p.atur[k] === null) { delete atur[k]; ket.push(G.KP_LABEL[k] + ': kembali ke bawaan'); return; }
      var o = {}; G.FITUR.forEach(function (f) { var lv = p.atur[k][f.id]; o[f.id] = lv === 'u' && f.ubah !== false ? 'u' : (lv === 'l' || lv === 'u') && f.lihat !== false ? 'l' : '-'; });
      atur[k] = o; ket.push(G.KP_LABEL[k] + ': diatur khusus');
    });
    G.tulisSet('AKSES_PERAN', JSON.stringify(atur));
    G.log(c, 'Ubah', 'Hak akses', '', ket.join('; '));
    return { atur: atur };
  }
};
G.A['sistem.segarkan'] = { fitur: 'pengaturan', mode: 'u', fn: function () { E.segarkan(); return null; } };
G.A['sistem.cadangkan'] = { fitur: 'pengaturan', mode: 'u', fn: function (c) { var r = E.layanan.cadangkan(); return r; } };

/**
 * Logika_Data.gs — sekolah, anggota, impor, program kerja, kegiatan, dan presensi.
 */
var G = (typeof G === 'object' && G) || {};
G.A = G.A || {};

/* ============================================================ SEKOLAH */
G.A['sekolah.list'] = {
  fitur: 'sekolah', cache: true, fn: function (c) {
    var n = {}; E.db.all('Pengguna').forEach(function (u) { if (u.Status === 'Aktif') n[u.NPSN] = (n[u.NPSN] || 0) + 1; });
    return E.db.all('Sekolah').filter(function (s) { return c.kp !== 'KEPSEK' || s.NPSN === c.u.NPSN; }).map(function (s) { return { npsn: s.NPSN, nama: s.Nama_Sekolah, status: s.Status_Gugus, kepala: s.Kepala_Sekolah, guru: +s.Jumlah_Guru || 0, aktif: s.Status_Aktif !== 'Nonaktif', akun: n[s.NPSN] || 0 }; });
  }
};
G.A['sekolah.simpan'] = {
  fitur: 'sekolah', tulis: true, fn: function (c, p) {
    var npsn = G.str(p.npsn, 12), nama = G.str(p.nama, 120), ada = E.db.get('Sekolah', npsn);
    if (!/^\d{8}$/.test(npsn)) throw G.salah('NPSN harus 8 angka.', { npsn: 1 });
    if (nama.length < 3) throw G.salah('Nama sekolah wajib diisi.', { nama: 1 });
    if (p.baru && ada) throw G.salah('NPSN ' + npsn + ' sudah terdaftar.', { npsn: 1 });
    var o = { Nama_Sekolah: nama, Status_Gugus: p.status === 'SD Inti' ? 'SD Inti' : 'SD Imbas', Kepala_Sekolah: G.str(p.kepala, 120), Jumlah_Guru: Math.max(0, Math.round(+p.guru || 0)) };
    if (ada) E.db.update('Sekolah', npsn, o); else E.db.insert('Sekolah', [Object.assign({ NPSN: npsn, Status_Aktif: 'Aktif' }, o)]);
    G.log(c, ada ? 'Ubah' : 'Tambah', 'Sekolah', npsn, nama);
    return { npsn: npsn };
  }
};
G.A['sekolah.status'] = {
  fitur: 'sekolah', tulis: true, fn: function (c, p) {
    var s = E.db.get('Sekolah', p.npsn); if (!s) throw G.galat('NOT_FOUND', 'Sekolah tidak ditemukan.');
    E.db.update('Sekolah', p.npsn, { Status_Aktif: p.aktif ? 'Aktif' : 'Nonaktif' });
    G.log(c, p.aktif ? 'Aktifkan' : 'Nonaktifkan', 'Sekolah', p.npsn, s.Nama_Sekolah);
  }
};

/* ============================================================ ANGGOTA */
G.A['anggota.list'] = {
  fitur: 'anggota', cache: true, fn: function (c) {
    var kelola = G.boleh(c, 'anggota', 'u');
    return E.db.all('Pengguna').filter(function (u) { return c.kp !== 'KEPSEK' || u.NPSN === c.u.NPSN; }).map(function (u) {
      var o = { id: u.ID_User, nama: u.Nama, email: u.Email, role: u.Role, jabatan: u.Jabatan_Gugus, npsn: u.NPSN, status: u.Status, kp: G.kp(u) };
      if (kelola) { o.nip = u.NIP_NUPTK; o.hp = u.No_HP; o.penanda = u.Penanda; o.pinBaru = u.Wajib_Ganti_PIN === 'YA'; }
      return o;
    });
  }
};
G.bacaRole = function (v) { var s = G.lower(v), r = ''; Object.keys(G.ROLE).forEach(function (k) { if (s === k.toLowerCase() || s === G.ROLE[k].toLowerCase()) r = k; }); return r || (/kepala/.test(s) ? 'KEPSEK' : /koordinator/.test(s) ? 'KOORDINATOR' : /pembina|pengawas/.test(s) ? 'PEMBINA' : /pengurus/.test(s) ? 'PENGURUS' : /anggota|guru/.test(s) || !s ? 'ANGGOTA' : ''); };
/** Periksa satu baris anggota. Dipakai oleh formulir, impor Excel, dan penerimaan panitia. */
G.cekAnggota = function (c, p, lama, emailLain) {
  var o = { Nama: G.str(p.nama, 120), NIP_NUPTK: G.str(p.nip, 30).replace(/[^\d]/g, ''), Email: G.lower(p.email), Role: G.bacaRole(p.role), NPSN: G.str(p.npsn, 12), Jabatan_Gugus: G.str(p.jabatan, 80), No_HP: G.hp(p.hp) };
  if (o.Nama.length < 3) throw G.salah('Nama wajib diisi.', { nama: 1 });
  if (!G.emailValid(o.Email)) throw G.salah('Email tidak valid.', { email: 1 });
  if (emailLain[o.Email]) throw G.salah('Email sudah terdaftar.', { email: 1 });
  if (!o.Role) throw G.salah('Peran tidak dikenal.', { role: 1 });
  if (o.Role !== 'ANGGOTA') { var j = G.JABATAN[o.Role].filter(function (x) { return x.toLowerCase() === o.Jabatan_Gugus.toLowerCase(); })[0]; if (!j) { if (o.Role === 'KEPSEK') j = 'Kepala SD Imbas'; else throw G.salah('Jabatan untuk ' + G.ROLE[o.Role] + ' harus salah satu dari: ' + G.JABATAN[o.Role].join(', ') + '.', { jabatan: 1 }); } o.Jabatan_Gugus = j; }
  if (!(o.Role === 'PEMBINA' && !o.NPSN)) { if (!E.db.get('Sekolah', o.NPSN)) throw G.salah('NPSN tidak terdaftar di data sekolah.', { npsn: 1 }); }
  if (o.No_HP && !G.hpValid(o.No_HP)) throw G.salah('Nomor HP harus diawali 08 dan berisi 9 sampai 14 angka.', { hp: 1 });
  var jadiKetua = o.Role === 'PENGURUS' && o.Jabatan_Gugus === 'Ketua';
  if ((jadiKetua || (lama && G.kp(lama) === 'KETUA')) && c.kp !== 'KETUA') throw G.galat('FORBIDDEN', 'Akun Ketua hanya bisa diatur oleh Ketua.');
  return o;
};
G.akunBaru = function (o, pin) { return Object.assign({ ID_User: E.id('USR'), Wajib_Ganti_PIN: 'YA', Gagal_Login: 0, Terkunci_Sampai: '', Status: 'Aktif', Token_QR: E.acak(10, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'), Penanda: '', Dibuat_Pada: G.wib().penuh }, o, G.pinBaru(pin)); };
G.emailTerpakai = function (kecuali) { var m = {}; E.db.all('Pengguna').forEach(function (u) { if (u.ID_User !== kecuali) m[u.Email] = 1; }); return m; };
G.A['anggota.simpan'] = {
  fitur: 'anggota', tulis: true, sekali: true, fn: function (c, p) {
    var lama = p.id ? E.db.get('Pengguna', p.id) : null;
    if (p.id && !lama) throw G.galat('NOT_FOUND', 'Anggota tidak ditemukan.');
    var o = G.cekAnggota(c, p, lama, G.emailTerpakai(p.id));
    o.Penanda = (Array.isArray(p.penanda) ? p.penanda : []).filter(function (x) { return G.PENANDA[x]; }).join(',');
    if (lama) {
      if (lama.ID_User === c.id && G.kp(Object.assign({}, lama, o)) !== c.kp) throw G.salah('Anda tidak bisa mengubah peran akun sendiri.');
      E.db.update('Pengguna', p.id, o); G.log(c, 'Ubah', 'Anggota', p.id, o.Nama);
      return { id: p.id };
    }
    var pin = G.pinAcak(), u = G.akunBaru(o, pin);
    E.db.insert('Pengguna', [u]); G.log(c, 'Tambah', 'Anggota', u.ID_User, o.Nama);
    return { id: u.ID_User, pin: [{ id: u.ID_User, nama: o.Nama, email: o.Email, hp: o.No_HP, pin: pin }] };   // PIN hanya tampil sekali di respons ini
  }
};
G.A['anggota.status'] = {
  fitur: 'anggota', tulis: true, fn: function (c, p) {
    var u = E.db.get('Pengguna', p.id); if (!u) throw G.galat('NOT_FOUND', 'Anggota tidak ditemukan.');
    if (u.ID_User === c.id) throw G.salah('Anda tidak bisa menonaktifkan akun sendiri.');
    if (G.kp(u) === 'KETUA' && c.kp !== 'KETUA') throw G.galat('FORBIDDEN', 'Akun Ketua hanya bisa diatur oleh Ketua.');
    E.db.update('Pengguna', p.id, { Status: p.aktif ? 'Aktif' : 'Nonaktif' });
    G.log(c, p.aktif ? 'Aktifkan' : 'Nonaktifkan', 'Anggota', p.id, u.Nama);
  }
};
G.A['anggota.resetPin'] = {
  fitur: 'anggota', tulis: true, sekali: true, fn: function (c, p) {
    var u = E.db.get('Pengguna', p.id); if (!u) throw G.galat('NOT_FOUND', 'Anggota tidak ditemukan.');
    if (u.ID_User === c.id) throw G.salah('Ganti PIN Anda sendiri lewat menu Profil.');
    if (G.kp(u) === 'KETUA' && c.kp !== 'KETUA') throw G.galat('FORBIDDEN', 'PIN Ketua tidak bisa direset dari aplikasi.');
    var pin = G.pinAcak(), h = G.pinBaru(pin);
    E.db.update('Pengguna', p.id, { PIN_Hash: h.PIN_Hash, PIN_Salt: h.PIN_Salt, Wajib_Ganti_PIN: 'YA', Gagal_Login: 0, Terkunci_Sampai: '' });
    G.log(c, 'Reset PIN', 'Anggota', p.id, u.Nama);
    return { pin: [{ id: u.ID_User, nama: u.Nama, email: u.Email, hp: u.No_HP, pin: pin }] };
  }
};
/** Impor massal. Browser mengirim maks. 25 baris per panggilan; baris yang tidak lolos dilewati dengan alasannya. */
G.A['anggota.impor'] = {
  fitur: 'anggota', tulis: true, sekali: true,
  pra: function (c, p) { return (p.baris || []).slice(0, 25).map(function () { var pin = G.pinAcak(); return { pin: pin, h: G.pinBaru(pin) }; }); },
  fn: function (c, p) {
    var terpakai = G.emailTerpakai(), baru = [], lewat = [], pin = [];
    (p.baris || []).slice(0, 25).forEach(function (r, i) {
      try {
        var o = G.cekAnggota(c, r, null, terpakai); terpakai[o.Email] = 1;
        var u = Object.assign({ ID_User: E.id('USR'), Wajib_Ganti_PIN: 'YA', Gagal_Login: 0, Terkunci_Sampai: '', Status: 'Aktif', Token_QR: E.acak(10, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'), Penanda: '', Dibuat_Pada: G.wib().penuh }, o, p._pra[i].h);
        baru.push(u); pin.push({ id: u.ID_User, nama: o.Nama, email: o.Email, hp: o.No_HP, pin: p._pra[i].pin });
      } catch (e) { if (!e.code) throw e; lewat.push({ no: r.no, nama: r.nama, alasan: e.message }); }
    });
    E.db.insert('Pengguna', baru);
    if (baru.length) G.log(c, 'Impor', 'Anggota', '', baru.length + ' akun baru');
    return { masuk: baru.length, lewat: lewat, pin: pin };
  }
};
/** Kirim PIN sementara langsung ke email/WA tanpa menyimpannya di database. */
G.A['anggota.kirimPin'] = {
  fitur: 'anggota', mode: 'u', fn: function (c, p) {
    var ok = 0, gagal = [];
    (p.daftar || []).slice(0, 15).forEach(function (x) {
      var u = E.db.get('Pengguna', x.id); if (!u || u.Wajib_Ganti_PIN !== 'YA' || !G.sama(E.hashPin(String(x.pin), u.PIN_Salt), u.PIN_Hash)) { gagal.push(x.nama + ': PIN sudah berubah'); return; }
      var teks = 'Yth. ' + u.Nama + ',\n\nAkun SIM-GUGUS 073 Anda sudah siap.\nEmail: ' + u.Email + '\nPIN sementara: ' + x.pin + '\n\nMasuk di ' + (G.set('APP_URL') || 'aplikasi SIM-GUGUS 073') + ' lalu buat PIN baru. Jangan bagikan PIN ini.\n\n' + G.set('NAMA_GUGUS');
      var r = E.layanan.kirimLangsung(p.kanal === 'WA' ? 'WA' : 'EMAIL', p.kanal === 'WA' ? u.No_HP : u.Email, 'Akun SIM-GUGUS 073 Anda', teks);
      if (r.ok) ok++; else gagal.push(u.Nama + ': ' + r.pesan);
    });
    return { terkirim: ok, gagal: gagal };
  }
};
G.A['profil.simpan'] = {
  tulis: true, fn: function (c, p) {
    var hp = G.hp(p.hp); if (hp && !G.hpValid(hp)) throw G.salah('Nomor HP harus diawali 08.', { hp: 1 });
    var nama = G.str(p.nama, 120); if (nama.length < 3) throw G.salah('Nama wajib diisi.', { nama: 1 });
    E.db.update('Pengguna', c.id, { Nama: nama, No_HP: hp, NIP_NUPTK: G.str(p.nip, 30).replace(/[^\d]/g, '') });
    G.log(c, 'Ubah', 'Profil', c.id, '');
  }
};

/* ============================================================ PROGRAM KERJA (PRD 5.3) */
G.A['program.list'] = {
  fitur: 'program', cache: true, fn: function (c, p) {
    var u = G.peta(E.db.all('Pengguna'), 'ID_User'), umum = c.kp === 'ANGGOTA';
    return E.db.all('Program_Kerja').filter(function (x) { return (!p.ta || x.Tahun_Ajaran === p.ta) && (!umum || x.Status !== 'Draf'); }).map(function (x) {
      var o = { id: x.ID_Program, ta: x.Tahun_Ajaran, bidang: x.Bidang, nama: x.Nama_Kegiatan, jadwal: x.Jadwal_Rencana, progres: +x.Progres || 0, status: x.Status, pj: x.PJ, uraian: x.Uraian };
      if (!umum) { o.anggaran = +x.Anggaran || 0; o.catatan = x.Catatan_Pembina; o.setuju = u[x.Disetujui_Oleh] ? u[x.Disetujui_Oleh].Nama : ''; o.waktuSetuju = x.Waktu_Setuju; }
      return o;
    });
  }
};
G.bidangKoor = function (c) { return c.u.Role === 'KOORDINATOR' ? c.u.Jabatan_Gugus : ''; };
G.A['program.simpan'] = {
  fitur: 'program', tulis: true, fn: function (c, p) {
    if (c.u.Role === 'KOORDINATOR') throw G.galat('FORBIDDEN', 'Koordinator hanya memperbarui progres program di bidangnya.');
    var lama = p.id ? E.db.get('Program_Kerja', p.id) : null; if (p.id && !lama) throw G.galat('NOT_FOUND', 'Program tidak ditemukan.');
    if (lama && ['Draf', 'Diajukan'].indexOf(lama.Status) === -1) throw G.salah('Program yang sudah disetujui tidak bisa diubah. Perbarui progresnya saja.');
    var o = { Tahun_Ajaran: G.str(p.ta, 9), Bidang: G.str(p.bidang, 80), Nama_Kegiatan: G.str(p.nama, 160), Jadwal_Rencana: G.str(p.jadwal, 10), Anggaran: Math.round(+p.anggaran || 0), PJ: G.str(p.pj, 120), Uraian: G.str(p.uraian, 1000) };
    if (!/^\d{4}\/\d{4}$/.test(o.Tahun_Ajaran)) throw G.salah('Tahun ajaran tidak valid.', { ta: 1 });
    if (o.Nama_Kegiatan.length < 4) throw G.salah('Nama program wajib diisi.', { nama: 1 });
    if (!o.Bidang) throw G.salah('Pilih bidang.', { bidang: 1 });
    if (!G.tglValid(o.Jadwal_Rencana)) throw G.salah('Isi tanggal rencana.', { jadwal: 1 });
    if (o.Anggaran < 0) throw G.salah('Anggaran tidak boleh negatif.', { anggaran: 1 });
    if (lama) { E.db.update('Program_Kerja', p.id, o); G.log(c, 'Ubah', 'Program kerja', p.id, o.Nama_Kegiatan); return { id: p.id }; }
    var id = E.id('PRG'); E.db.insert('Program_Kerja', [Object.assign({ ID_Program: id, Progres: 0, Status: 'Draf', Dibuat_Oleh: c.id }, o)]);
    G.log(c, 'Tambah', 'Program kerja', id, o.Nama_Kegiatan);
    return { id: id };
  }
};
G.A['program.status'] = {
  tulis: true, fn: function (c, p) {
    var x = E.db.get('Program_Kerja', p.id); if (!x) throw G.galat('NOT_FOUND', 'Program tidak ditemukan.');
    var alur = {
      ajukan: ['Draf', 'Diajukan', 'program'], setujui: ['Diajukan', 'Disetujui', 'program_setuju'], kembalikan: ['Diajukan', 'Draf', 'program_setuju'],
      mulai: ['Disetujui', 'Berjalan', 'program'], selesai: ['Berjalan', 'Selesai', 'program']
    }[p.aksi];
    if (!alur) throw G.salah('Perubahan status tidak dikenal.');
    G.wajib(c, alur[2], 'u', alur[2] === 'program_setuju' ? 'Persetujuan program dilakukan oleh Pembina.' : '');
    if (c.u.Role === 'KOORDINATOR' && (p.aksi === 'ajukan' || x.Bidang !== G.bidangKoor(c))) throw G.galat('FORBIDDEN', 'Program ini bukan bidang Anda.');
    if (x.Status !== alur[0]) throw G.salah('Program berstatus ' + x.Status + ', tidak bisa diproses. Segarkan halaman.');
    var o = { Status: alur[1] };
    if (p.aksi === 'setujui') { o.Disetujui_Oleh = c.id; o.Waktu_Setuju = G.wib().penuh; o.Catatan_Pembina = G.str(p.catatan, 500); }
    if (p.aksi === 'kembalikan') { o.Catatan_Pembina = G.str(p.catatan, 500); if (!o.Catatan_Pembina) throw G.salah('Tulis catatan agar pengurus tahu apa yang perlu diperbaiki.', { catatan: 1 }); }
    if (p.aksi === 'selesai') o.Progres = 100;
    E.db.update('Program_Kerja', p.id, o);
    G.log(c, { ajukan: 'Ajukan', setujui: 'Setujui', kembalikan: 'Kembalikan', mulai: 'Mulai', selesai: 'Selesai' }[p.aksi], 'Program kerja', p.id, x.Nama_Kegiatan + (o.Catatan_Pembina ? ' — ' + o.Catatan_Pembina : ''));
    return { status: o.Status };
  }
};
G.A['program.progres'] = {
  fitur: 'program', tulis: true, fn: function (c, p) {
    var x = E.db.get('Program_Kerja', p.id), n = Math.round(+p.progres); if (!x) throw G.galat('NOT_FOUND', 'Program tidak ditemukan.');
    if (c.u.Role === 'KOORDINATOR' && x.Bidang !== G.bidangKoor(c)) throw G.galat('FORBIDDEN', 'Program ini bukan bidang Anda.');
    if (!(n >= 0 && n <= 100)) throw G.salah('Progres harus 0 sampai 100.');
    if (x.Status !== 'Berjalan') throw G.salah('Progres hanya bisa diubah saat program berstatus Berjalan.');
    E.db.update('Program_Kerja', p.id, { Progres: n }); G.log(c, 'Ubah', 'Progres program', p.id, x.Nama_Kegiatan + ': ' + n + '%');
  }
};
G.A['program.hapus'] = {
  fitur: 'program', tulis: true, fn: function (c, p) {
    var x = E.db.get('Program_Kerja', p.id); if (!x) return; if (c.u.Role === 'KOORDINATOR') throw G.galat('FORBIDDEN', 'Koordinator tidak bisa menghapus program.');
    if (x.Status !== 'Draf') throw G.salah('Hanya program berstatus Draf yang bisa dihapus.');
    E.db.remove('Program_Kerja', p.id); G.log(c, 'Hapus', 'Program kerja', p.id, x.Nama_Kegiatan);
  }
};

/* ============================================================ KEGIATAN (PRD 5.4) */
G.statusKeg = function (k) {
  if (k.Status_Kegiatan === 'Dibatalkan') return 'Dibatalkan';
  var n = E.now(); return n < G.ms(k.Tanggal, k.Jam_Mulai) ? 'Akan Datang' : n <= G.ms(k.Tanggal, k.Jam_Selesai) ? 'Berlangsung' : 'Selesai';
};
/** Sasaran = {peran:[], sekolah:[]}. Kosong berarti semua. */
G.cocokSasaran = function (s, u) { return (!s.peran || !s.peran.length || s.peran.indexOf(u.Role) > -1) && (!s.sekolah || !s.sekolah.length || s.sekolah.indexOf(u.NPSN) > -1); };
G.anggotaSasaran = function (k) { var s = G.json(k.Sasaran, {}) || {}; return E.db.all('Pengguna').filter(function (u) { return u.Status === 'Aktif' && G.cocokSasaran(s, u); }); };
G.presensiPer = function () { return G.kelompok(E.db.all('Presensi_Log'), 'ID_Kegiatan'); };
G.hadir = function (r) { return !r.Status_Hadir || r.Status_Hadir === 'Hadir'; };
G.kelolaKeg = function (c, k) { return G.boleh(c, 'kegiatan', 'u') && (c.u.Role !== 'KOORDINATOR' || k.Dibuat_Oleh === c.id); };
G.wajibKelolaKeg = function (c, id) {
  var k = E.db.get('Kegiatan', id); if (!k) throw G.galat('NOT_FOUND', 'Kegiatan tidak ditemukan.');
  if (!G.kelolaKeg(c, k)) throw G.galat('FORBIDDEN', c.u.Role === 'KOORDINATOR' ? 'Anda hanya bisa mengelola kegiatan yang Anda buat.' : 'Peran Anda tidak bisa mengelola kegiatan.');
  return k;
};
G.kodePresensi = function () { var ada = G.peta(E.db.all('Kegiatan'), 'Token_Presensi'), k; do { k = E.acak(6, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'); } while (ada[k]); return k; };
G.linkApp = function (hash) { return (G.set('APP_URL') || '') + hash; };
G.varKeg = function (k) { return { judul: k.Judul, acara: k.Judul, hari_tanggal: G.hariTanggal(k.Tanggal), jam: String(k.Jam_Mulai).replace(':', '.') + '–' + String(k.Jam_Selesai).replace(':', '.') + ' WIB', lokasi: k.Lokasi, gugus: G.set('NAMA_GUGUS'), link: G.linkApp('#/kegiatan?id=' + k.ID_Kegiatan) }; };
G.A['kegiatan.list'] = {
  fitur: 'kegiatan', cache: true, fn: function (c, p) {
    var per = G.presensiPer(), kelola = G.boleh(c, 'kegiatan', 'u');
    return E.db.all('Kegiatan').filter(function (k) { return !p.ta || G.dalam(k.Tanggal, p.ta); }).map(function (k) {
      var ps = per[k.ID_Kegiatan] || [], sas = G.anggotaSasaran(k), ids = G.peta(sas, 'ID_User'), saya = ps.filter(function (x) { return x.ID_User === c.id; })[0], boleh = G.kelolaKeg(c, k);
      var o = { id: k.ID_Kegiatan, program: k.ID_Program, judul: k.Judul, tgl: k.Tanggal, mulai: k.Jam_Mulai, selesai: k.Jam_Selesai, lokasi: k.Lokasi, sasaran: G.json(k.Sasaran, {}), ket: k.Keterangan, batal: k.Status_Kegiatan === 'Dibatalkan', kelola: boleh, nSasaran: sas.length, nHadir: ps.filter(G.hadir).length, nHadirSasaran: ps.filter(function (x) { return G.hadir(x) && ids[x.ID_User]; }).length, sayaSasaran: !!ids[c.id], saya: saya ? { waktu: saya.Waktu_Hadir, cara: saya.Cara_Hadir, status: saya.Status_Hadir || 'Hadir' } : null };
      if (kelola && boleh) o.kode = k.Token_Presensi;
      if (G.json(k.Rekrutmen_JSON, {}).buka) o.rekrut = true;
      return o;
    });
  }
};
G.rekapSekolah = function (k, ps) {
  var sas = G.anggotaSasaran(k), h = {}, z = {}; (ps || []).forEach(function (x) { if (G.hadir(x)) h[x.ID_User] = 1; else z[x.ID_User] = 1; });
  var g = G.kelompok(sas.filter(function (u) { return u.NPSN; }), 'NPSN');
  return E.db.all('Sekolah').filter(function (s) { return g[s.NPSN]; }).map(function (s) {
    var a = g[s.NPSN], n = a.filter(function (u) { return h[u.ID_User]; }).length, i = a.filter(function (u) { return z[u.ID_User]; }).length;
    return { npsn: s.NPSN, nama: s.Nama_Sekolah, sasaran: a.length, hadir: n, izin: i, persen: a.length ? Math.round(n / a.length * 100) : 0 };
  });
};
G.A['kegiatan.detail'] = {
  fitur: 'kegiatan', cache: true, fn: function (c, p) {
    var k = E.db.get('Kegiatan', p.id); if (!k) throw G.galat('NOT_FOUND', 'Kegiatan tidak ditemukan.');
    var ps = E.db.all('Presensi_Log').filter(function (x) { return x.ID_Kegiatan === p.id; }), u = G.peta(E.db.all('Pengguna'), 'ID_User');
    var lihat = c.kp === 'ANGGOTA' ? function (x) { return x.ID_User === c.id; } : c.kp === 'KEPSEK' ? function (x) { return x.NPSN === c.u.NPSN; } : function () { return true; };
    var sudah = G.peta(ps, 'ID_User'), kelola = G.kelolaKeg(c, k), rekap = c.kp === 'ANGGOTA' ? [] : G.rekapSekolah(k, ps).filter(function (r) { return c.kp !== 'KEPSEK' || r.npsn === c.u.NPSN; });
    return {
      id: k.ID_Kegiatan,
      presensi: ps.filter(lihat).map(function (x) { return { id: x.ID_Presensi, uid: x.ID_User, nama: u[x.ID_User] ? u[x.ID_User].Nama : '(akun dihapus)', nip: u[x.ID_User] && kelola ? u[x.ID_User].NIP_NUPTK : '', npsn: x.NPSN, waktu: x.Waktu_Hadir, cara: x.Cara_Hadir, peran: x.Peran_Hadir, status: x.Status_Hadir || 'Hadir', ttd: !!x.Link_TTD, oleh: u[x.Dicatat_Oleh] ? u[x.Dicatat_Oleh].Nama : '' }; }).sort(function (a, b) { return a.waktu < b.waktu ? -1 : 1; }),
      belum: kelola ? G.anggotaSasaran(k).filter(function (x) { return !sudah[x.ID_User]; }).map(function (x) { return { uid: x.ID_User, nama: x.Nama, npsn: x.NPSN }; }) : [],
      rekap: rekap
    };
  }
};
G.A['kegiatan.simpan'] = {
  fitur: 'kegiatan', tulis: true, fn: function (c, p) {
    var lama = p.id ? G.wajibKelolaKeg(c, p.id) : null, s = p.sasaran || {};
    var o = { ID_Program: G.str(p.program, 40), Judul: G.str(p.judul, 160), Tanggal: G.str(p.tgl, 10), Jam_Mulai: G.str(p.mulai, 5), Jam_Selesai: G.str(p.selesai, 5), Lokasi: G.str(p.lokasi, 160), Keterangan: G.str(p.ket, 1000), Sasaran: JSON.stringify({ peran: (s.peran || []).filter(function (r) { return G.ROLE[r]; }), sekolah: (s.sekolah || []).filter(function (n) { return E.db.get('Sekolah', n); }) }) };
    if (o.Judul.length < 4) throw G.salah('Judul kegiatan wajib diisi.', { judul: 1 });
    if (!G.tglValid(o.Tanggal)) throw G.salah('Tanggal tidak valid.', { tgl: 1 });
    if (!G.jamValid(o.Jam_Mulai) || !G.jamValid(o.Jam_Selesai)) throw G.salah('Isi jam mulai dan jam selesai.', { mulai: 1 });
    if (o.Jam_Selesai <= o.Jam_Mulai) throw G.salah('Jam selesai harus setelah jam mulai.', { selesai: 1 });
    if (!o.Lokasi) throw G.salah('Lokasi wajib diisi.', { lokasi: 1 });
    if (o.ID_Program && !E.db.get('Program_Kerja', o.ID_Program)) o.ID_Program = '';
    var id = p.id, n = 0;
    if (lama) { E.db.update('Kegiatan', id, o); G.log(c, 'Ubah', 'Kegiatan', id, o.Judul); }
    else {
      id = E.id('KGT'); o = Object.assign({ ID_Kegiatan: id, Token_Presensi: G.kodePresensi(), Status_Kegiatan: 'Terjadwal', Dibuat_Oleh: c.id, Rekrutmen_JSON: '' }, o);
      E.db.insert('Kegiatan', [o]); G.log(c, 'Tambah', 'Kegiatan', id, o.Judul);
    }
    if (p.kabari) { var k = E.db.get('Kegiatan', id); n = G.notif('KEGIATAN_BARU', G.anggotaSasaran(k).map(function (u) { return { nama: u.Nama, email: u.Email, hp: u.No_HP, v: G.varKeg(k) }; }), id, true); }
    return { id: id, antre: n };
  }
};
G.A['kegiatan.batal'] = {
  fitur: 'kegiatan', tulis: true, fn: function (c, p) {
    var k = G.wajibKelolaKeg(c, p.id), hidup = !!p.aktifkan;
    E.db.update('Kegiatan', p.id, { Status_Kegiatan: hidup ? 'Terjadwal' : 'Dibatalkan' }); G.log(c, hidup ? 'Aktifkan' : 'Batalkan', 'Kegiatan', p.id, k.Judul);
  }
};
G.A['kegiatan.gantiKode'] = { fitur: 'kegiatan', tulis: true, fn: function (c, p) { var k = G.wajibKelolaKeg(c, p.id), kode = G.kodePresensi(); E.db.update('Kegiatan', p.id, { Token_Presensi: kode }); G.log(c, 'Ganti kode', 'Presensi', p.id, k.Judul); return { kode: kode }; } };
G.A['kegiatan.layar'] = {
  fitur: 'kegiatan', cache: true, fn: function (c, p) {
    var k = G.wajibKelolaKeg(c, p.id);
    return { id: k.ID_Kegiatan, judul: k.Judul, tgl: k.Tanggal, mulai: k.Jam_Mulai, selesai: k.Jam_Selesai, lokasi: k.Lokasi, kode: k.Token_Presensi, batal: k.Status_Kegiatan === 'Dibatalkan', hadir: E.db.all('Presensi_Log').filter(function (x) { return x.ID_Kegiatan === p.id && G.hadir(x); }).length, sasaran: G.anggotaSasaran(k).length };
  }
};

/* ============================================================ PRESENSI */
G.PEMBUKA_MENIT = 30;
G.cariKode = function (kode) {
  kode = G.str(kode, 12).toUpperCase().replace(/[^A-Z0-9]/g, '');
  var k = kode && E.db.all('Kegiatan').filter(function (x) { return x.Token_Presensi === kode; })[0];
  if (!k) throw G.salah('Kode presensi tidak berlaku. Periksa kode di layar panitia, kode mungkin sudah diganti.', { kode: 1 });
  if (k.Status_Kegiatan === 'Dibatalkan') throw G.salah('Kegiatan ini dibatalkan.');
  var n = E.now(), buka = G.ms(k.Tanggal, k.Jam_Mulai) - G.PEMBUKA_MENIT * 60000, tutup = G.ms(k.Tanggal, k.Jam_Selesai);
  if (n < buka) { var b = G.wib(buka); throw G.salah('Presensi belum dibuka. Presensi dibuka ' + G.hariTanggal(b.tgl) + ' pukul ' + b.jam.replace(':', '.') + ' WIB.'); }
  if (n > tutup) throw G.salah('Presensi sudah ditutup sejak pukul ' + String(k.Jam_Selesai).replace(':', '.') + ' WIB. Hubungi panitia untuk pencatatan manual.');
  return k;
};
G.presensiSaya = function (idKeg, uid) { return E.db.all('Presensi_Log').filter(function (x) { return x.ID_Kegiatan === idKeg && x.ID_User === uid; })[0]; };
G.peranHadir = function (k, u) {
  if (E.db.all('Pendaftar').some(function (d) { return d.ID_Kegiatan === k.ID_Kegiatan && d.Status === 'Diterima' && d.ID_User === u.ID_User; })) return 'Panitia';
  return G.cocokSasaran(G.json(k.Sasaran, {}) || {}, u) ? 'Peserta' : 'Tamu';
};
G.A['presensi.cek'] = {
  fn: function (c, p) {
    var k = G.cariKode(p.kode), s = G.presensiSaya(k.ID_Kegiatan, c.id);
    return { id: k.ID_Kegiatan, judul: k.Judul, tgl: k.Tanggal, mulai: k.Jam_Mulai, selesai: k.Jam_Selesai, lokasi: k.Lokasi, sudah: s && G.hadir(s) ? s.Waktu_Hadir : '' };
  }
};
G.A['presensi.isi'] = {
  tulis: true,
  pra: function (c, p) {                                       // tanda tangan diunggah sebelum lock agar 50 presensi serentak tetap lancar
    var k = G.cariKode(p.kode), s = G.presensiSaya(k.ID_Kegiatan, c.id); if (s && G.hadir(s)) return '';
    var m = /^data:image\/png;base64,([A-Za-z0-9+\/=]+)$/.exec(String(p.ttd || '')); if (!m) throw G.salah('Tanda tangan belum dibubuhkan.', { ttd: 1 });
    if (m[1].length > 200000) throw G.salah('Berkas tanda tangan terlalu besar.');
    return E.berkas.simpan({ base64: m[1], mime: 'image/png', nama: 'TTD_' + k.ID_Kegiatan + '_' + c.id + '.png', folder: '02_Notulen_dan_Berita_Acara' });
  },
  fn: function (c, p) {
    var k = G.cariKode(p.kode), s = G.presensiSaya(k.ID_Kegiatan, c.id), w = G.wib().penuh;
    if (s && G.hadir(s)) return { sudah: true, waktu: s.Waktu_Hadir, judul: k.Judul };
    var o = { Waktu_Hadir: w, Cara_Hadir: p.cara === 'QR' ? 'QR' : 'Kode', Link_TTD: p._pra, Status_Hadir: 'Hadir', Dicatat_Oleh: '' };
    if (s) E.db.update('Presensi_Log', s.ID_Presensi, o);
    else E.db.insert('Presensi_Log', [Object.assign({ ID_Presensi: E.id('PRS'), ID_Kegiatan: k.ID_Kegiatan, ID_User: c.id, NPSN: c.u.NPSN, Peran_Hadir: G.peranHadir(k, c.u) }, o)]);
    return { waktu: w, judul: k.Judul };
  }
};
G.A['presensi.manual'] = {
  fitur: 'kegiatan', tulis: true, fn: function (c, p) {
    var k = G.wajibKelolaKeg(c, p.id), st = ['Hadir', 'Izin', 'Sakit'].indexOf(p.status) > -1 ? p.status : 'Hadir', w = G.wib().penuh, baru = [], n = 0;
    if (k.Status_Kegiatan === 'Dibatalkan') throw G.salah('Kegiatan ini dibatalkan.');
    var sudah = G.peta(E.db.all('Presensi_Log').filter(function (x) { return x.ID_Kegiatan === p.id; }), 'ID_User');
    (p.uid || []).slice(0, 300).forEach(function (id) {
      var u = E.db.get('Pengguna', id), s = sudah[id]; if (!u || (s && G.hadir(s))) return; n++;
      if (s) E.db.update('Presensi_Log', s.ID_Presensi, { Status_Hadir: st, Waktu_Hadir: w, Dicatat_Oleh: c.id });
      else { baru.push({ ID_Presensi: E.id('PRS'), ID_Kegiatan: p.id, ID_User: id, NPSN: u.NPSN, Waktu_Hadir: w, Peran_Hadir: G.peranHadir(k, u), Cara_Hadir: 'Manual', Link_TTD: '', Status_Hadir: st, Dicatat_Oleh: c.id }); sudah[id] = baru[baru.length - 1]; }
    });
    E.db.insert('Presensi_Log', baru);
    if (n) G.log(c, 'Catat manual', 'Presensi', p.id, n + ' orang, ' + st + ' — ' + k.Judul);
    return { dicatat: n };
  }
};
G.A['presensi.hapus'] = {
  fitur: 'kegiatan', tulis: true, fn: function (c, p) {
    var s = E.db.get('Presensi_Log', p.id); if (!s) return; G.wajibKelolaKeg(c, s.ID_Kegiatan);
    var u = E.db.get('Pengguna', s.ID_User) || {}; E.db.remove('Presensi_Log', p.id);
    G.log(c, 'Hapus', 'Presensi', s.ID_Kegiatan, (u.Nama || s.ID_User) + ' (' + s.Cara_Hadir + ', ' + s.Waktu_Hadir + ')');
  }
};
/** Gambar tanda tangan untuk daftar hadir PDF, maks. 20 per panggilan. */
G.A['presensi.ttd'] = {
  fitur: 'kegiatan', cache: true, fn: function (c, p) {
    var o = {}, id = p.id; if (c.kp === 'ANGGOTA') throw G.galat('FORBIDDEN', 'Tanda tangan hanya untuk panitia.');
    E.db.all('Presensi_Log').filter(function (x) { return x.ID_Kegiatan === id && x.Link_TTD && (c.kp !== 'KEPSEK' || x.NPSN === c.u.NPSN); }).slice(+p.dari || 0, (+p.dari || 0) + 20).forEach(function (x) { try { o[x.ID_User] = 'data:image/png;base64,' + E.berkas.baca(x.Link_TTD).base64; } catch (e) { o[x.ID_User] = ''; } });
    return o;
  }
};

/**
 * Logika_Administrasi.gs — berkas, surat dan arsip, kas, bank materi, galeri dan berita.
 */
var G = (typeof G === 'object' && G) || {};
G.A = G.A || {};

/* ============================================================ BERKAS
 * Berkas selalu lewat server. Isi diperiksa dari tanda tangan biner, bukan dari nama berkas saja.
 */
G.TANDA_BERKAS = { 'application/pdf': 'JVBERi', 'image/png': 'iVBORw0KGgo', 'image/jpeg': '/9j/', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'UEsDB', 'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'UEsDB' };
G.simpanBerkas = function (c, b) {
  var a = G.BATAS_BERKAS[b.jenis]; if (!a) throw G.salah('Jenis berkas tidak dikenal.');
  var isi = String(b.base64 || '').replace(/^data:[^,]*,/, '');
  if (!isi) throw G.salah('Berkas belum dipilih.', { berkas: 1 });
  if (a.mime.indexOf(b.mime) === -1 || isi.indexOf(G.TANDA_BERKAS[b.mime]) !== 0) throw G.salah('Format berkas tidak sesuai. Yang diterima: ' + a.mime.map(function (m) { return { 'application/pdf': 'PDF', 'image/png': 'PNG', 'image/jpeg': 'JPG' }[m] || (/word/.test(m) ? 'DOCX' : 'PPTX'); }).join(', ') + '.', { berkas: 1 });
  if (isi.length * 0.75 > a.maks * 1048576) throw G.salah('Ukuran berkas melebihi ' + a.maks + ' MB.', { berkas: 1 });
  var nama = G.str(b.nama, 120).replace(/[^\w.\- ()]+/g, '_') || 'berkas', o = { id: E.berkas.simpan({ base64: isi, mime: b.mime, nama: G.wib().tgl + '_' + nama, folder: b.folder || a.folder }), thumb: '' };
  var t = String(b.thumb || '').replace(/^data:[^,]*,/, '');
  if (t && t.indexOf('/9j/') === 0 && t.length < 90000) { o.thumb = E.berkas.simpan({ base64: t, mime: 'image/jpeg', nama: 'thumb_' + nama, folder: a.folder }); E.cache.put('th_' + o.thumb, 'data:image/jpeg;base64,' + t, 21600); }
  return o;
};
/** Siapa boleh membuka berkas ini? Dicari dari data yang memakainya. */
G.izinBerkas = function (c, id) {
  if (!id) return false;
  if (id === G.set('ID_LOGO')) return true;
  var ada = function (t, k) { return E.db.all(t).filter(function (r) { return r[k] === id; })[0]; }, r;
  if ((r = ada('Galeri_Berita', 'ID_Berkas') || ada('Galeri_Berita', 'ID_Thumb'))) return G.boleh(c, 'galeri', 'l');
  if ((r = ada('Arsip_Dokumen', 'ID_Berkas'))) return G.boleh(c, 'surat', 'l');
  if ((r = ada('Bank_Materi', 'ID_Berkas'))) return r.Status_Kurasi === 'Disetujui' ? G.boleh(c, 'materi', 'l') : r.Pengunggah === c.id || G.boleh(c, 'materi_kurasi', 'u');
  if ((r = ada('Kas_Keuangan', 'ID_Bukti'))) return G.boleh(c, 'kas', 'l');
  if ((r = ada('Pendaftar', 'ID_Foto'))) return G.boleh(c, 'rekrutmen', 'l') || G.boleh(c, 'studio', 'l');
  if ((r = ada('Template_Desain', 'ID_Berkas'))) return G.boleh(c, 'studio', 'l');
  return false;
};
G.A['berkas.ambil'] = { fn: function (c, p) { if (!G.izinBerkas(c, p.id)) throw G.galat('FORBIDDEN', 'Anda tidak memiliki akses ke berkas ini.'); return E.berkas.baca(p.id); } };
G.A['berkas.thumb'] = {
  fn: function (c, p) {
    var o = {};
    (p.ids || []).slice(0, 12).forEach(function (id) {
      if (!G.izinBerkas(c, id)) return; var h = E.cache.get('th_' + id);
      if (!h) { try { var b = E.berkas.baca(id); h = 'data:' + b.mime + ';base64,' + b.base64; if (h.length < 95000) E.cache.put('th_' + id, h, 21600); } catch (e) { h = ''; } }
      o[id] = h;
    });
    return o;
  }
};

/* ============================================================ SURAT, SK, DAN NOTULEN (PRD 5.5) */
G.susunNomor = function (jenis, tgl, urut) {
  var kode = (G.JENIS_SURAT[jenis] || { kode: 'SRT' }).kode;
  return G.set('FORMAT_NOMOR').replace(/\{NO\}/g, ('00' + urut).slice(-Math.max(3, String(urut).length))).replace(/\{KODE\}/g, kode).replace(/\{BULAN\}/g, G.ROMAWI[+tgl.slice(5, 7) - 1]).replace(/\{TAHUN\}/g, tgl.slice(0, 4));
};
/** Nomor berikutnya: urut per tahun, tidak boleh ganda. Dipanggil di dalam lock saat menerbitkan. */
G.nomorBerikut = function (jenis, tgl) {
  var th = tgl.slice(0, 4), lanjut = G.set('NOMOR_LANJUT').split(':'), maks = lanjut[0] === th ? +lanjut[1] || 0 : 0, ada = {};
  E.db.all('Arsip_Dokumen').forEach(function (d) { if (d.Nomor_Surat) ada[d.Nomor_Surat.toLowerCase()] = 1; if (+d.Urutan && String(d.Tanggal).slice(0, 4) === th) maks = Math.max(maks, +d.Urutan); });
  var n = maks + 1, s = G.susunNomor(jenis, tgl, n); while (ada[s.toLowerCase()]) { n++; s = G.susunNomor(jenis, tgl, n); }
  return { urut: n, nomor: s };
};
G.A['surat.list'] = {
  fitur: 'surat', cache: true, fn: function (c) {
    var u = G.peta(E.db.all('Pengguna'), 'ID_User'), k = G.peta(E.db.all('Kegiatan'), 'ID_Kegiatan'), kelola = G.boleh(c, 'surat', 'u');
    return E.db.all('Arsip_Dokumen').filter(function (d) { return kelola || d.Status !== 'Draf'; }).map(function (d) {
      return { id: d.ID_Dokumen, jenis: d.Jenis, nomor: d.Nomor_Surat, tgl: d.Tanggal, judul: d.Judul, idKeg: d.ID_Kegiatan, kegiatan: k[d.ID_Kegiatan] ? k[d.ID_Kegiatan].Judul : '', berkas: d.ID_Berkas, kode: d.Kode_Verifikasi, status: d.Status, oleh: u[d.Pengunggah] ? u[d.Pengunggah].Nama : '', tulis: !!d.Isi, catatan: d.Catatan_Batal };
    });
  }
};
G.A['surat.detail'] = {
  fitur: 'surat', cache: true, fn: function (c, p) {
    var d = E.db.get('Arsip_Dokumen', p.id); if (!d || (d.Status === 'Draf' && !G.boleh(c, 'surat', 'u'))) throw G.galat('NOT_FOUND', 'Dokumen tidak ditemukan.');
    return { id: d.ID_Dokumen, jenis: d.Jenis, nomor: d.Nomor_Surat, tgl: d.Tanggal, judul: d.Judul, idKeg: d.ID_Kegiatan, kepada: d.Kepada, isi: d.Isi, ttd: G.json(d.Penandatangan, {}), kode: d.Kode_Verifikasi, status: d.Status, berkas: d.ID_Berkas };
  }
};
/** Data untuk formulir: nomor berikutnya, penanda tangan, dan variabel template. */
G.A['surat.siap'] = {
  fitur: 'surat', mode: 'u', cache: true, fn: function (c, p) {
    var tgl = G.tglValid(p.tgl) ? p.tgl : G.wib().tgl, per = G.presensiPer();
    return {
      nomor: G.nomorBerikut(p.jenis || 'Undangan', tgl).nomor, tpl: G.TPL_SURAT,
      pejabat: E.db.all('Pengguna').filter(function (u) { return u.Status === 'Aktif' && (u.Role === 'PENGURUS' || u.Role === 'PEMBINA'); }).map(function (u) { return { id: u.ID_User, nama: u.Nama, nip: u.NIP_NUPTK, jabatan: u.Role === 'PENGURUS' ? u.Jabatan_Gugus + ' Gugus 073' : u.Jabatan_Gugus, kp: G.kp(u) }; }),
      kegiatan: E.db.all('Kegiatan').filter(function (k) { return k.Status_Kegiatan !== 'Dibatalkan'; }).map(function (k) { var v = G.varKeg(k); return { id: k.ID_Kegiatan, judul: k.Judul, tgl: k.Tanggal, hari_tanggal: v.hari_tanggal, jam: v.jam, lokasi: k.Lokasi, hadir: (per[k.ID_Kegiatan] || []).filter(G.hadir).length }; }).sort(function (a, b) { return a.tgl < b.tgl ? 1 : -1; })
    };
  }
};
G.A['surat.simpan'] = {
  fitur: 'surat', tulis: true, fn: function (c, p) {
    var lama = p.id ? E.db.get('Arsip_Dokumen', p.id) : null; if (p.id && !lama) throw G.galat('NOT_FOUND', 'Dokumen tidak ditemukan.');
    if (lama && lama.Status !== 'Draf') throw G.salah('Dokumen yang sudah terbit tidak bisa diubah. Batalkan lalu terbitkan yang baru.');
    if (!G.TPL_SURAT[p.jenis]) throw G.salah('Pilih jenis dokumen.', { jenis: 1 });
    var pj = E.db.get('Pengguna', p.ttd);
    var o = { Jenis: p.jenis, Tanggal: G.str(p.tgl, 10), Judul: G.str(p.judul, 200), ID_Kegiatan: E.db.get('Kegiatan', p.idKeg) ? p.idKeg : '', Kepada: G.str(p.kepada, 200), Isi: G.str(p.isi, 20000), Pengunggah: c.id, Penandatangan: pj ? JSON.stringify({ id: pj.ID_User, nama: pj.Nama, nip: pj.NIP_NUPTK, jabatan: pj.Role === 'PENGURUS' ? pj.Jabatan_Gugus + ' Gugus 073' : pj.Jabatan_Gugus }) : '' };
    if (o.Judul.length < 4) throw G.salah('Judul atau perihal wajib diisi.', { judul: 1 });
    if (!G.tglValid(o.Tanggal)) throw G.salah('Tanggal tidak valid.', { tgl: 1 });
    if (p.terbit) {
      if (!o.Isi) throw G.salah('Isi surat masih kosong.', { isi: 1 });
      if (/\{\{\w+\}\}/.test(o.Isi)) throw G.salah('Masih ada penanda yang belum terisi: ' + o.Isi.match(/\{\{\w+\}\}/)[0] + '. Pilih kegiatan terkait atau tulis langsung.', { isi: 1 });
      if (!pj) throw G.salah('Pilih penanda tangan.', { ttd: 1 });
      var n = G.nomorBerikut(p.jenis, o.Tanggal); o.Nomor_Surat = n.nomor; o.Urutan = n.urut; o.Status = 'Terbit'; o.Kode_Verifikasi = E.acak(10, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789');
    } else o.Status = 'Draf';
    var id = p.id || E.id('DOK');
    if (lama) E.db.update('Arsip_Dokumen', id, o); else E.db.insert('Arsip_Dokumen', [Object.assign({ ID_Dokumen: id, Dibuat_Pada: G.wib().penuh }, o)]);
    G.log(c, p.terbit ? 'Terbitkan' : 'Simpan draf', 'Surat', id, (o.Nomor_Surat ? o.Nomor_Surat + ' — ' : '') + o.Judul);
    return { id: id, nomor: o.Nomor_Surat || '', kode: o.Kode_Verifikasi || '' };
  }
};
/** Simpan PDF hasil cetak ke Drive agar dipakai ulang. */
G.A['surat.setPdf'] = {
  tulis: true,
  pra: function (c, p) {
    var d = E.db.get('Arsip_Dokumen', p.id); if (!d) throw G.galat('NOT_FOUND', 'Dokumen tidak ditemukan.');
    if (!G.boleh(c, 'surat', 'u') && !(d.Jenis === 'Daftar Hadir' && G.boleh(c, 'kegiatan', 'u'))) throw G.galat('FORBIDDEN', 'Peran Anda tidak bisa menyimpan dokumen.');
    return G.simpanBerkas(c, { jenis: 'surat', folder: (G.JENIS_SURAT[d.Jenis] || {}).folder, mime: 'application/pdf', nama: (d.Nomor_Surat || d.Jenis).replace(/\//g, '-') + '.pdf', base64: p.base64 });
  },
  fn: function (c, p) { var d = E.db.get('Arsip_Dokumen', p.id); if (d.ID_Berkas) E.berkas.hapus(d.ID_Berkas); E.db.update('Arsip_Dokumen', p.id, { ID_Berkas: p._pra.id }); return { berkas: p._pra.id }; }
};
G.A['surat.unggah'] = {
  tulis: true,
  pra: function (c, p) {
    if (!G.boleh(c, 'surat', 'u')) { G.wajib(c, 'surat_lampiran', 'u'); if (p.jenis !== 'Lampiran Kegiatan') throw G.galat('FORBIDDEN', 'Koordinator hanya bisa mengunggah lampiran kegiatan.'); }
    if (!G.JENIS_SURAT[p.jenis]) throw G.salah('Pilih jenis dokumen.', { jenis: 1 });
    if (p.jenis === 'Lampiran Kegiatan' && !E.db.get('Kegiatan', p.idKeg)) throw G.salah('Pilih kegiatan untuk lampiran ini.', { idKeg: 1 });
    if (G.str(p.judul).length < 4) throw G.salah('Judul wajib diisi.', { judul: 1 });
    return G.simpanBerkas(c, Object.assign({}, p.berkas, { jenis: 'surat', folder: G.JENIS_SURAT[p.jenis].folder }));
  },
  fn: function (c, p) {
    var tgl = G.str(p.tgl, 10), nomor = G.str(p.nomor, 80), urut = ''; if (!G.tglValid(tgl)) throw G.salah('Tanggal tidak valid.', { tgl: 1 });
    if (nomor) { if (E.db.all('Arsip_Dokumen').some(function (d) { return d.Nomor_Surat.toLowerCase() === nomor.toLowerCase(); })) throw G.salah('Nomor surat ' + nomor + ' sudah dipakai.', { nomor: 1 }); }
    else if (p.nomorOtomatis && p.jenis !== 'Lampiran Kegiatan') { var n = G.nomorBerikut(p.jenis, tgl); nomor = n.nomor; urut = n.urut; }
    var id = E.id('DOK');
    E.db.insert('Arsip_Dokumen', [{ ID_Dokumen: id, Jenis: p.jenis, Nomor_Surat: nomor, Tanggal: tgl, Judul: G.str(p.judul, 200), ID_Kegiatan: E.db.get('Kegiatan', p.idKeg) ? p.idKeg : '', ID_Berkas: p._pra.id, Kode_Verifikasi: E.acak(10, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'), Status: 'Terbit', Pengunggah: c.id, Urutan: urut, Dibuat_Pada: G.wib().penuh }]);
    G.log(c, 'Unggah', 'Surat', id, (nomor ? nomor + ' — ' : '') + p.judul);
    return { id: id, nomor: nomor };
  }
};
G.A['surat.batal'] = {
  fitur: 'surat', tulis: true, fn: function (c, p) {
    var d = E.db.get('Arsip_Dokumen', p.id), cat = G.str(p.catatan, 300); if (!d) throw G.galat('NOT_FOUND', 'Dokumen tidak ditemukan.');
    if (d.Status === 'Draf') { E.db.remove('Arsip_Dokumen', p.id); G.log(c, 'Hapus', 'Draf surat', p.id, d.Judul); return { dihapus: true }; }
    if (d.Status !== 'Terbit') throw G.salah('Dokumen sudah dibatalkan.');
    if (!cat) throw G.salah('Tulis alasan pembatalan.', { catatan: 1 });
    E.db.update('Arsip_Dokumen', p.id, { Status: 'Dibatalkan', Catatan_Batal: cat }); G.log(c, 'Batalkan', 'Surat', p.id, d.Nomor_Surat + ' — ' + cat);
  }
};
/** Catatan arsip untuk PDF daftar hadir (satu per kegiatan), supaya PDF punya kode verifikasi. */
G.A['surat.daftarHadir'] = {
  fitur: 'kegiatan', tulis: true, fn: function (c, p) {
    var k = G.wajibKelolaKeg(c, p.idKeg), d = E.db.all('Arsip_Dokumen').filter(function (x) { return x.Jenis === 'Daftar Hadir' && x.ID_Kegiatan === p.idKeg && x.Status === 'Terbit'; })[0];
    if (d) return { id: d.ID_Dokumen, kode: d.Kode_Verifikasi };
    var o = { ID_Dokumen: E.id('DOK'), Jenis: 'Daftar Hadir', Tanggal: k.Tanggal, Judul: 'Daftar Hadir ' + k.Judul, ID_Kegiatan: p.idKeg, Kode_Verifikasi: E.acak(10, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'), Status: 'Terbit', Pengunggah: c.id, Dibuat_Pada: G.wib().penuh };
    E.db.insert('Arsip_Dokumen', [o]); G.log(c, 'Cetak', 'Daftar hadir', p.idKeg, k.Judul);
    return { id: o.ID_Dokumen, kode: o.Kode_Verifikasi };
  }
};
/** Halaman verifikasi publik: hanya jenis, nomor, judul, tanggal, dan status. */
G.kodeSertifikat = function (id) { return 'S.' + id + '.' + E.tanda('srt|' + id).slice(0, 12); };
G.A['publik.verifikasi'] = {
  publik: true, fn: function (c, p) {
    G.batasLaju('verif', 300, 60);
    var kode = G.str(p.d, 80);
    if (kode.indexOf('S.') === 0) {
      var id = kode.split('.')[1], s = E.db.get('Presensi_Log', id);
      if (!s || !s.No_Sertifikat || !G.sama(G.kodeSertifikat(id), kode)) return { ada: false };
      var k = E.db.get('Kegiatan', s.ID_Kegiatan) || {}, u = E.db.get('Pengguna', s.ID_User) || {};
      return { ada: true, jenis: 'Sertifikat', nomor: s.No_Sertifikat, judul: (k.Judul || '') + ' a.n. ' + (u.Nama || '-'), tgl: k.Tanggal, status: 'Terbit' };
    }
    var d = kode && E.db.all('Arsip_Dokumen').filter(function (x) { return x.Kode_Verifikasi === kode; })[0];
    return d ? { ada: true, jenis: d.Jenis, nomor: d.Nomor_Surat || '-', judul: d.Judul, tgl: d.Tanggal, status: d.Status } : { ada: false };
  }
};

/* ============================================================ KAS GUGUS (PRD 5.6) */
G.tandaKas = function (x) { return (x.Jenis === 'Masuk' ? 1 : -1) * (+x.Nominal || 0); };
G.kasSah = function () { return E.db.all('Kas_Keuangan').filter(function (x) { return x.Status_Verifikasi === 'Terverifikasi'; }); };
G.saldoKas = function (sampai) { return G.kasSah().reduce(function (s, x) { return !sampai || x.Tanggal <= sampai ? s + G.tandaKas(x) : s; }, 0); };
G.bulanPeriode = function (ta, smt) { var y = +ta.slice(0, 4), b = [], i; if (smt !== 'Genap') for (i = 7; i <= 12; i++) b.push(y + '-' + ('0' + i).slice(-2)); if (smt !== 'Ganjil') for (i = 1; i <= 6; i++) b.push((y + 1) + '-0' + i); return b; };
G.arusKas = function (ta, smt) {
  var sah = G.kasSah(), bln = G.bulanPeriode(ta, smt), saldo = sah.reduce(function (s, x) { return x.Tanggal < bln[0] ? s + G.tandaKas(x) : s; }, 0), awal = saldo;
  var data = bln.map(function (b) { var m = 0, k = 0; sah.forEach(function (x) { if (x.Tanggal.slice(0, 7) === b) { if (x.Jenis === 'Masuk') m += +x.Nominal; else k += +x.Nominal; } }); saldo += m - k; return { bln: b, masuk: m, keluar: k, saldo: saldo }; });
  var kat = {}; sah.forEach(function (x) { if (x.Jenis === 'Keluar' && bln.indexOf(x.Tanggal.slice(0, 7)) > -1) kat[x.Kategori] = (kat[x.Kategori] || 0) + (+x.Nominal); });
  return { awal: awal, bulan: data, kategori: Object.keys(kat).map(function (k) { return { nama: k, total: kat[k] }; }).sort(function (a, b) { return b.total - a.total; }) };
};
G.A['kas.data'] = {
  cache: true, fn: function (c, p) {
    var ta = p.ta || G.set('TAHUN_AJARAN'), smt = p.smt || 'Semua';
    if (!G.boleh(c, 'kas', 'l')) return { terbatas: true, saldo: G.saldoKas(), per: G.wib().penuh };
    var u = G.peta(E.db.all('Pengguna'), 'ID_User'), k = G.peta(E.db.all('Kegiatan'), 'ID_Kegiatan'), a = G.arusKas(ta, smt), semua = E.db.all('Kas_Keuangan'), tunggu = semua.filter(function (x) { return x.Status_Verifikasi === 'Menunggu'; });
    var nm = function (id) { return u[id] ? u[id].Nama : ''; };
    return {
      saldo: G.saldoKas(), arus: a, masuk: a.bulan.reduce(function (s, b) { return s + b.masuk; }, 0), keluar: a.bulan.reduce(function (s, b) { return s + b.keluar; }, 0),
      tunggu: { n: tunggu.length, masuk: tunggu.reduce(function (s, x) { return s + (x.Jenis === 'Masuk' ? +x.Nominal : 0); }, 0), keluar: tunggu.reduce(function (s, x) { return s + (x.Jenis === 'Keluar' ? +x.Nominal : 0); }, 0) },
      bolehVerifikasi: G.bolehVerifikasi(c) === true,
      list: semua.filter(function (x) { return G.dalam(x.Tanggal, ta, smt) || x.Status_Verifikasi === 'Menunggu'; }).map(function (x) { return { id: x.ID_Kas, tgl: x.Tanggal, jenis: x.Jenis, kategori: x.Kategori, uraian: x.Uraian, nominal: +x.Nominal, idKeg: x.ID_Kegiatan, kegiatan: k[x.ID_Kegiatan] ? k[x.ID_Kegiatan].Judul : '', bukti: x.ID_Bukti, pencatat: nm(x.Pencatat), sayaCatat: x.Pencatat === c.id, status: x.Status_Verifikasi, verifikator: nm(x.Verifikator), waktu: x.Waktu_Verifikasi, catatan: x.Catatan, dari: x.Koreksi_Dari }; })
    };
  }
};
G.A['kas.simpan'] = {
  fitur: 'kas', tulis: true,
  pra: function (c, p) { G.cekKas(p, p.id ? E.db.get('Kas_Keuangan', p.id) : null); return p.berkas ? G.simpanBerkas(c, Object.assign({}, p.berkas, { jenis: 'bukti' })).id : ''; },
  fn: function (c, p) {
    var lama = p.id ? E.db.get('Kas_Keuangan', p.id) : null, o = G.cekKas(p, lama);
    if (p._pra) o.ID_Bukti = p._pra;
    o.Status_Verifikasi = 'Menunggu'; o.Pencatat = c.id; o.Verifikator = ''; o.Waktu_Verifikasi = '';
    if (lama) { E.db.update('Kas_Keuangan', p.id, o); G.log(c, 'Ubah', 'Kas', p.id, o.Uraian + ' ' + G.rupiah(o.Nominal)); return { id: p.id }; }
    var id = E.id('KAS'); E.db.insert('Kas_Keuangan', [Object.assign({ ID_Kas: id }, o)]); G.log(c, 'Tambah', 'Kas', id, o.Jenis + ' ' + G.rupiah(o.Nominal) + ' — ' + o.Uraian);
    return { id: id };
  }
};
G.cekKas = function (p, lama) {
  if (p.id && !lama) throw G.galat('NOT_FOUND', 'Transaksi tidak ditemukan.');
  if (lama && lama.Status_Verifikasi === 'Terverifikasi') throw G.salah('Transaksi terverifikasi terkunci. Gunakan Buat Koreksi.');
  var o = { Tanggal: G.str(p.tgl, 10), Jenis: p.jenis === 'Masuk' ? 'Masuk' : p.jenis === 'Keluar' ? 'Keluar' : '', Kategori: G.str(p.kategori, 60), Uraian: G.str(p.uraian, 300), Nominal: Number(p.nominal), ID_Kegiatan: E.db.get('Kegiatan', p.idKeg) ? p.idKeg : '', Catatan: lama ? '' : G.str(p.catatan, 300) };
  if (!G.tglValid(o.Tanggal)) throw G.salah('Tanggal tidak valid.', { tgl: 1 });
  if (o.Tanggal > G.wib().tgl) throw G.salah('Tanggal transaksi tidak boleh di masa depan.', { tgl: 1 });
  if (!o.Jenis) throw G.salah('Pilih pemasukan atau pengeluaran.', { jenis: 1 });
  if (G.daftarKategori(o.Jenis).indexOf(o.Kategori) === -1 && !(lama && lama.Kategori === o.Kategori)) throw G.salah('Pilih kategori.', { kategori: 1 });
  if (o.Uraian.length < 4) throw G.salah('Uraian wajib diisi.', { uraian: 1 });
  if (!(o.Nominal > 0) || Math.floor(o.Nominal) !== o.Nominal || o.Nominal > 1e12) throw G.salah('Nominal harus bilangan bulat lebih dari 0.', { nominal: 1 });
  if (o.Jenis === 'Keluar' && !p.berkas && !(lama && lama.ID_Bukti)) throw G.salah('Bukti wajib dilampirkan untuk pengeluaran.', { berkas: 1 });
  return o;
};
/** true bila boleh; selain itu berisi alasan. Pencatat dan pemeriksa harus orang yang berbeda (PRD 3.2). */
G.bolehVerifikasi = function (c) {
  if (c.kp === 'BENDAHARA') return 'Bendahara tidak bisa memverifikasi kas.';
  if (!G.boleh(c, 'kas_verifikasi', 'u')) return 'Verifikasi kas dilakukan oleh Ketua.';
  if (c.kp === 'WAKIL' && G.set('KETUA_BERHALANGAN') !== 'YA') return 'Wakil Ketua bisa memverifikasi bila Ketua berhalangan. Aktifkan di Pengaturan, bagian Kas.';
  return true;
};
G.A['kas.verifikasi'] = {
  tulis: true, fn: function (c, p) {
    var b = G.bolehVerifikasi(c); if (b !== true) throw G.galat('FORBIDDEN', b);
    var cat = G.str(p.catatan, 300), n = 0; if (!p.terima && !cat) throw G.salah('Tulis alasan penolakan.', { catatan: 1 });
    (p.ids || []).slice(0, 100).forEach(function (id) {
      var x = E.db.get('Kas_Keuangan', id); if (!x || x.Status_Verifikasi !== 'Menunggu') return;
      if (x.Pencatat === c.id) throw G.galat('FORBIDDEN', 'Pencatat tidak bisa memverifikasi transaksinya sendiri.');
      E.db.update('Kas_Keuangan', id, { Status_Verifikasi: p.terima ? 'Terverifikasi' : 'Ditolak', Verifikator: c.id, Waktu_Verifikasi: G.wib().penuh, Catatan: cat || x.Catatan }); n++;
      G.log(c, p.terima ? 'Verifikasi' : 'Tolak', 'Kas', id, x.Uraian + ' ' + G.rupiah(x.Nominal) + (cat ? ' — ' + cat : ''));
      if (!p.terima) { var u = E.db.get('Pengguna', x.Pencatat); if (u) G.notif('KAS_DITOLAK', [{ nama: u.Nama, email: u.Email, hp: u.No_HP, v: { uraian: x.Uraian, nominal: G.rupiah(x.Nominal), catatan: cat } }], ''); }
    });
    if (!n) throw G.salah('Transaksi ini sudah diproses. Segarkan halaman.');
    return { n: n };
  }
};
G.A['kas.koreksi'] = {
  fitur: 'kas', tulis: true, fn: function (c, p) {
    var x = E.db.get('Kas_Keuangan', p.id), benar = Number(p.benar), ket = G.str(p.alasan, 200);
    if (!x || x.Status_Verifikasi !== 'Terverifikasi' || x.Koreksi_Dari) throw G.salah('Koreksi hanya untuk transaksi asli yang sudah terverifikasi.');
    if (!(benar >= 0) || Math.floor(benar) !== benar) throw G.salah('Nominal yang benar harus bilangan bulat, minimal 0.', { benar: 1 });
    if (ket.length < 4) throw G.salah('Tulis alasan koreksi.', { alasan: 1 });
    var efektif = +x.Nominal; E.db.all('Kas_Keuangan').forEach(function (k) { if (k.Koreksi_Dari === p.id && k.Status_Verifikasi !== 'Ditolak') efektif += (k.Jenis === x.Jenis ? 1 : -1) * k.Nominal; });
    var beda = benar - efektif; if (!beda) throw G.salah('Nominal sama dengan yang tercatat. Tidak perlu koreksi.', { benar: 1 });
    var jenis = beda > 0 ? x.Jenis : x.Jenis === 'Masuk' ? 'Keluar' : 'Masuk', id = E.id('KAS');
    E.db.insert('Kas_Keuangan', [{ ID_Kas: id, Tanggal: G.wib().tgl, Jenis: jenis, Kategori: beda > 0 ? x.Kategori : 'Koreksi', Uraian: 'Koreksi: ' + x.Uraian, Nominal: Math.abs(beda), ID_Kegiatan: x.ID_Kegiatan, ID_Bukti: x.ID_Bukti, Pencatat: c.id, Status_Verifikasi: 'Menunggu', Catatan: ket, Koreksi_Dari: p.id }]);
    G.log(c, 'Koreksi', 'Kas', p.id, G.rupiah(efektif) + ' menjadi ' + G.rupiah(benar) + ' — ' + ket);
    return { id: id, jenis: jenis, nominal: Math.abs(beda) };
  }
};
G.A['kas.hapus'] = {
  fitur: 'kas', tulis: true, fn: function (c, p) {
    var x = E.db.get('Kas_Keuangan', p.id); if (!x) return; if (x.Status_Verifikasi === 'Terverifikasi') throw G.salah('Transaksi terverifikasi tidak bisa dihapus. Gunakan Buat Koreksi.');
    E.db.remove('Kas_Keuangan', p.id); G.log(c, 'Hapus', 'Kas', p.id, x.Status_Verifikasi + ': ' + x.Uraian + ' ' + G.rupiah(x.Nominal));
  }
};

/* ============================================================ BANK MATERI (PRD 5.7) */
G.A['materi.list'] = {
  fitur: 'materi', cache: true, fn: function (c) {
    var kur = G.boleh(c, 'materi_kurasi', 'u');
    return E.db.all('Bank_Materi').filter(function (m) { return m.Status_Kurasi === 'Disetujui' || kur || m.Pengunggah === c.id; }).map(function (m) { return { id: m.ID_Materi, kategori: m.Kategori, judul: m.Judul, penulis: m.Penulis, npsn: m.NPSN, berkas: m.ID_Berkas, tautan: m.Tautan_Luar, ringkas: m.Ringkasan, status: m.Status_Kurasi, tgl: String(m.Tanggal_Unggah).slice(0, 10), format: m.Format, milik: m.Pengunggah === c.id, catatan: m.Catatan_Kurasi }; });
  }
};
G.A['materi.simpan'] = {
  fitur: 'materi', tulis: true,
  pra: function (c, p) { G.cekMateri(p, p.id ? E.db.get('Bank_Materi', p.id) : null); return p.berkas ? G.simpanBerkas(c, Object.assign({}, p.berkas, { jenis: 'materi' })).id : ''; },
  fn: function (c, p) {
    var lama = p.id ? E.db.get('Bank_Materi', p.id) : null, o = G.cekMateri(p, lama), kur = G.boleh(c, 'materi_kurasi', 'u');
    if (lama && lama.Pengunggah !== c.id && !kur) throw G.galat('FORBIDDEN', 'Anda hanya bisa mengubah materi sendiri.');
    if (p._pra) { o.ID_Berkas = p._pra; o.Tautan_Luar = ''; o.Format = /word/.test(p.berkas.mime) ? 'DOCX' : /present/.test(p.berkas.mime) ? 'PPTX' : 'PDF'; }
    else if (o.Tautan_Luar) { o.ID_Berkas = ''; o.Format = 'Tautan'; }
    o.Status_Kurasi = kur ? 'Disetujui' : 'Menunggu'; o.Catatan_Kurasi = '';
    if (lama) { E.db.update('Bank_Materi', p.id, o); G.log(c, 'Ubah', 'Materi', p.id, o.Judul); return { id: p.id, status: o.Status_Kurasi }; }
    var id = E.id('MTR'); E.db.insert('Bank_Materi', [Object.assign({ ID_Materi: id, NPSN: c.u.NPSN, Pengunggah: c.id, Tanggal_Unggah: G.wib().penuh }, o)]); G.log(c, 'Unggah', 'Materi', id, o.Judul);
    return { id: id, status: o.Status_Kurasi };
  }
};
G.cekMateri = function (p, lama) {
  if (p.id && !lama) throw G.galat('NOT_FOUND', 'Materi tidak ditemukan.');
  var o = { Kategori: G.str(p.kategori, 40), Judul: G.str(p.judul, 200), Penulis: G.str(p.penulis, 120), Ringkasan: G.str(p.ringkas, 600), Tautan_Luar: G.str(p.tautan, 500) };
  if (G.KATEGORI_MATERI.indexOf(o.Kategori) === -1) throw G.salah('Pilih kategori.', { kategori: 1 });
  if (o.Judul.length < 4) throw G.salah('Judul wajib diisi.', { judul: 1 });
  if (!o.Penulis) throw G.salah('Nama penulis wajib diisi.', { penulis: 1 });
  if (o.Tautan_Luar && !/^https:\/\/[^\s]+\.[^\s]+/.test(o.Tautan_Luar)) throw G.salah('Tautan harus diawali https://', { tautan: 1 });
  if (!p.berkas && !o.Tautan_Luar && !(lama && lama.ID_Berkas)) throw G.salah('Lampirkan berkas atau isi tautan.', { berkas: 1 });
  if (!p.berkas && !o.Tautan_Luar) delete o.Tautan_Luar;
  return o;
};
G.A['materi.kurasi'] = {
  fitur: 'materi_kurasi', tulis: true, fn: function (c, p) {
    var m = E.db.get('Bank_Materi', p.id), cat = G.str(p.catatan, 300); if (!m) throw G.galat('NOT_FOUND', 'Materi tidak ditemukan.');
    if (!p.terima && !cat) throw G.salah('Tulis alasan agar penulis bisa memperbaiki.', { catatan: 1 });
    E.db.update('Bank_Materi', p.id, { Status_Kurasi: p.terima ? 'Disetujui' : 'Ditolak', Catatan_Kurasi: cat }); G.log(c, p.terima ? 'Setujui' : 'Tolak', 'Materi', p.id, m.Judul + (cat ? ' — ' + cat : ''));
    var u = E.db.get('Pengguna', m.Pengunggah); if (u && u.ID_User !== c.id) G.notif('MATERI_DITINJAU', [{ nama: u.Nama, email: u.Email, hp: u.No_HP, v: { judul: m.Judul, status: p.terima ? 'Disetujui' : 'Perlu perbaikan', catatan: cat } }], '');
  }
};
G.A['materi.hapus'] = {
  tulis: true, fn: function (c, p) {
    var m = E.db.get('Bank_Materi', p.id); if (!m) return; if (m.Pengunggah !== c.id || m.Status_Kurasi === 'Disetujui') G.wajib(c, 'materi_kurasi', 'u', 'Materi yang sudah tampil hanya bisa dihapus oleh kurator.');
    E.db.remove('Bank_Materi', p.id); if (m.ID_Berkas) E.berkas.hapus(m.ID_Berkas); G.log(c, 'Hapus', 'Materi', p.id, m.Judul);
  }
};

/* ============================================================ GALERI DAN BERITA (PRD 5.8) */
G.A['galeri.list'] = {
  fitur: 'galeri', cache: true, fn: function (c) {
    var u = G.peta(E.db.all('Pengguna'), 'ID_User'), ubah = G.boleh(c, 'galeri', 'u');
    return E.db.all('Galeri_Berita').filter(function (g) { return g.Status === 'Terbit' || ubah; }).map(function (g) { return { id: g.ID_Konten, tipe: g.Tipe, idKeg: g.ID_Kegiatan, judul: g.Judul, isi: g.Isi, berkas: g.ID_Berkas, thumb: g.ID_Thumb || g.ID_Berkas, oleh: u[g.Pengunggah] ? u[g.Pengunggah].Nama : '', tgl: String(g.Tanggal).slice(0, 10), status: g.Status, milik: g.Pengunggah === c.id }; });
  }
};
G.A['galeri.simpan'] = {
  fitur: 'galeri', tulis: true,
  pra: function (c, p) {
    if (p.tipe === 'Berita') { if (G.str(p.judul).length < 6) throw G.salah('Judul berita wajib diisi.', { judul: 1 }); if (G.str(p.isi, 20000).length < 20) throw G.salah('Isi berita terlalu pendek.', { isi: 1 }); }
    else { if (!E.db.get('Kegiatan', p.idKeg)) throw G.salah('Pilih kegiatan untuk album ini.', { idKeg: 1 }); if (!p.izin) throw G.salah('Pastikan foto yang menampilkan wajah siswa sudah mendapat izin sekolah.', { izin: 1 }); if (!p.berkas) throw G.salah('Pilih foto.', { berkas: 1 }); }
    return p.berkas ? G.simpanBerkas(c, Object.assign({}, p.berkas, { jenis: 'foto' })) : null;
  },
  fn: function (c, p) {
    var lama = p.id ? E.db.get('Galeri_Berita', p.id) : null; if (p.id && !lama) throw G.galat('NOT_FOUND', 'Berita tidak ditemukan.');
    if (lama && lama.Pengunggah !== c.id && c.u.Role !== 'PENGURUS') throw G.galat('FORBIDDEN', 'Anda hanya bisa mengubah konten sendiri.');
    var o = { Tipe: p.tipe === 'Berita' ? 'Berita' : 'Foto', ID_Kegiatan: E.db.get('Kegiatan', p.idKeg) ? p.idKeg : '', Judul: G.str(p.judul, 200), Isi: G.str(p.isi, 20000), Status: p.status === 'Draf' ? 'Draf' : 'Terbit' };
    if (p._pra) { o.ID_Berkas = p._pra.id; o.ID_Thumb = p._pra.thumb; }
    if (lama) { E.db.update('Galeri_Berita', p.id, o); G.log(c, 'Ubah', o.Tipe, p.id, o.Judul); return { id: p.id }; }
    var id = E.id('GLR'); E.db.insert('Galeri_Berita', [Object.assign({ ID_Konten: id, Pengunggah: c.id, Tanggal: G.wib().penuh }, o)]); G.log(c, 'Unggah', o.Tipe, id, o.Judul || (E.db.get('Kegiatan', p.idKeg) || {}).Judul);
    return { id: id };
  }
};
G.A['galeri.hapus'] = {
  fitur: 'galeri', tulis: true, fn: function (c, p) {
    (p.ids || [p.id]).forEach(function (id) {
      var g = E.db.get('Galeri_Berita', id); if (!g) return; if (g.Pengunggah !== c.id && c.u.Role !== 'PENGURUS') throw G.galat('FORBIDDEN', 'Anda hanya bisa menghapus konten sendiri.');
      E.db.remove('Galeri_Berita', id); [g.ID_Berkas, g.ID_Thumb].forEach(function (x) { if (x) E.berkas.hapus(x); }); G.log(c, 'Hapus', g.Tipe, id, g.Judul);
    });
  }
};

/**
 * Logika_Laporan.gs — ringkasan (dashboard) dan laporan.
 * Angka di layar, PDF, dan Excel berasal dari satu perhitungan yang sama di berkas ini.
 */
var G = (typeof G === 'object' && G) || {};
G.A = G.A || {};

/** Kegiatan yang sudah selesai dalam periode, lengkap dengan hitungan hadir per orang. */
G.kegSelesai = function (ta, smt) {
  var per = G.presensiPer();
  return E.db.all('Kegiatan').filter(function (k) { return k.Status_Kegiatan !== 'Dibatalkan' && G.dalam(k.Tanggal, ta, smt) && E.now() > G.ms(k.Tanggal, k.Jam_Selesai); }).sort(function (a, b) { return a.Tanggal + a.Jam_Mulai < b.Tanggal + b.Jam_Mulai ? -1 : 1; })
    .map(function (k) { var h = {}, z = {}; (per[k.ID_Kegiatan] || []).forEach(function (x) { if (G.hadir(x)) h[x.ID_User] = 1; else z[x.ID_User] = 1; }); return { k: k, sas: G.anggotaSasaran(k), h: h, z: z }; });
};
G.rerata = function (list) { var a = 0, b = 0; list.forEach(function (x) { b += x.sas.length; a += x.sas.filter(function (u) { return x.h[u.ID_User]; }).length; }); return b ? Math.round(a / b * 100) : null; };
/** Rekap kehadiran per sekolah: hadir ÷ akun aktif yang menjadi sasaran di sekolah itu (PRD 5.4). */
G.rekapKehadiran = function (list) {
  var agt = G.kelompok(E.db.all('Pengguna').filter(function (u) { return u.Status === 'Aktif'; }), 'NPSN');
  return E.db.all('Sekolah').filter(function (s) { return s.Status_Aktif !== 'Nonaktif'; }).map(function (s) {
    var t = 0, h = 0, z = 0, ikut = 0, tren = [];
    list.forEach(function (x) { var a = x.sas.filter(function (u) { return u.NPSN === s.NPSN; }); if (!a.length) return; var n = a.filter(function (u) { return x.h[u.ID_User]; }).length; t += a.length; h += n; z += a.filter(function (u) { return x.z[u.ID_User]; }).length; if (n) ikut++; tren.push(Math.round(n / a.length * 100)); });
    return { npsn: s.NPSN, nama: s.Nama_Sekolah, status: s.Status_Gugus, anggota: (agt[s.NPSN] || []).length, undangan: t, hadir: h, izin: z, diikuti: ikut, persen: t ? Math.round(h / t * 100) : null, tren: tren.slice(-8) };
  }).sort(function (a, b) { return a.status === b.status ? (a.nama < b.nama ? -1 : 1) : a.status === 'SD Inti' ? -1 : 1; });
};
G.kegBerikut = function (c, n) {
  return E.db.all('Kegiatan').filter(function (k) { return k.Status_Kegiatan !== 'Dibatalkan' && E.now() <= G.ms(k.Tanggal, k.Jam_Selesai) && (c.kp !== 'ANGGOTA' || G.cocokSasaran(G.json(k.Sasaran, {}) || {}, c.u)); }).sort(function (a, b) { return a.Tanggal + a.Jam_Mulai < b.Tanggal + b.Jam_Mulai ? -1 : 1; }).slice(0, n)
    .map(function (k) { return { id: k.ID_Kegiatan, judul: k.Judul, tgl: k.Tanggal, mulai: k.Jam_Mulai, selesai: k.Jam_Selesai, lokasi: k.Lokasi }; });
};
G.A['dash.data'] = {
  cache: true, fn: function (c, p) {
    var ta = p.ta || G.set('TAHUN_AJARAN'), smt = p.smt || G.set('SEMESTER'), list = G.kegSelesai(ta, smt), per = G.wib().penuh;
    var keg = G.peta(E.db.all('Kegiatan'), 'ID_Kegiatan');
    var saya = E.db.all('Presensi_Log').filter(function (x) { return x.ID_User === c.id && keg[x.ID_Kegiatan]; }).sort(function (a, b) { return a.Waktu_Hadir < b.Waktu_Hadir ? 1 : -1; });
    var wajib = list.filter(function (x) { return x.sas.some(function (u) { return u.ID_User === c.id; }); });
    var pribadi = { persen: wajib.length ? Math.round(wajib.filter(function (x) { return x.h[c.id]; }).length / wajib.length * 100) : null, riwayat: saya.slice(0, 5).map(function (x) { return { judul: keg[x.ID_Kegiatan].Judul, waktu: x.Waktu_Hadir, status: x.Status_Hadir || 'Hadir', cara: x.Cara_Hadir }; }) };
    if (!G.boleh(c, 'dashboard', 'l')) return { ringkas: true, saldo: G.saldoKas(), saya: pribadi, terdekat: G.kegBerikut(c, 5), per: per };
    var l = G.periodeLalu(ta, smt), listL = G.kegSelesai(l.ta, l.smt), aktif = E.db.all('Pengguna').filter(function (u) { return u.Status === 'Aktif'; }), blnAwal = G.bulanPeriode(ta, smt)[0] + '-01', blnAkhir = G.bulanPeriode(ta, smt).slice(-1)[0] + '-31';
    var saldo = G.saldoKas(blnAkhir), saldoL = G.kasSah().reduce(function (s, x) { return x.Tanggal < blnAwal ? s + G.tandaKas(x) : s; }, 0), r = G.rerata(list), rL = G.rerata(listL), prog = {}, mat = {};
    G.STATUS_PROGRAM.forEach(function (s) { prog[s] = 0; }); E.db.all('Program_Kerja').forEach(function (x) { if (x.Tahun_Ajaran === ta && prog[x.Status] !== undefined) prog[x.Status]++; });
    E.db.all('Bank_Materi').forEach(function (m) { if (m.Status_Kurasi === 'Disetujui' && G.dalam(String(m.Tanggal_Unggah).slice(0, 10), ta, smt)) mat[m.NPSN] = (mat[m.NPSN] || 0) + 1; });
    var sek = E.db.all('Sekolah').filter(function (s) { return s.Status_Aktif !== 'Nonaktif'; }), arus = G.arusKas(ta, smt), rekap = G.rekapKehadiran(list);
    rekap.forEach(function (x) { x.materi = mat[x.npsn] || 0; });
    return {
      kartu: {
        sekolah: { n: sek.length, inti: sek.filter(function (s) { return s.Status_Gugus === 'SD Inti'; }).length },
        anggota: { n: aktif.length, beda: aktif.filter(function (u) { return u.Dibuat_Pada && String(u.Dibuat_Pada).slice(0, 10) >= blnAwal; }).length },
        kegiatan: { n: list.length, beda: list.length - listL.length }, hadir: { n: r, beda: r !== null && rL !== null ? r - rL : null },
        saldo: { n: saldo, beda: saldoL ? Math.round((saldo - saldoL) / Math.abs(saldoL) * 100) : null }
      },
      program: prog, rekap: rekap, terdekat: G.kegBerikut(c, 5), arus: arus, saya: pribadi, per: per
    };
  }
};

/* ============================================================ LAPORAN (PRD 5.10) */
G.LAPORAN = { kehadiran: 'Kehadiran per Sekolah', kas: 'Arus Kas', hadir: 'Daftar Hadir Kegiatan', arsip: 'Arsip Dokumen', program: 'Progres Program Kerja', materi: 'Bank Materi' };
G.bolehLaporan = function (c) {
  if (!G.boleh(c, 'laporan', 'l')) return [];
  if (c.u.Role === 'KOORDINATOR') return ['kehadiran', 'hadir', 'materi'];
  if (c.kp === 'KEPSEK') return ['kehadiran', 'kas', 'hadir'];
  if (c.kp === 'ANGGOTA') return ['kehadiran'];
  return Object.keys(G.LAPORAN);
};
G.A['laporan.data'] = {
  fitur: 'laporan', cache: true, fn: function (c, p) {
    var boleh = G.bolehLaporan(c), j = boleh.indexOf(p.jenis) > -1 ? p.jenis : p.jenis ? null : boleh[0]; if (!j) throw G.galat('FORBIDDEN', 'Laporan ini tidak tersedia untuk peran Anda.');
    var ta = p.ta || G.set('TAHUN_AJARAN'), smt = p.smt || 'Semua', o = { jenis: j, boleh: boleh.map(function (k) { return [k, G.LAPORAN[k]]; }), per: G.wib().penuh }, u, ps, k;
    var ketua = E.db.all('Pengguna').filter(function (x) { return x.Status === 'Aktif' && x.Role === 'PENGURUS'; });
    o.ttd = {}; ketua.forEach(function (x) { o.ttd[G.kp(x)] = { nama: x.Nama, nip: x.NIP_NUPTK }; });
    if (j === 'kehadiran') { o.rows = G.rekapKehadiran(G.kegSelesai(ta, smt).filter(function (x) { return !p.idKeg || x.k.ID_Kegiatan === p.idKeg; })); if (c.kp === 'KEPSEK' || c.kp === 'ANGGOTA') o.rows = o.rows.filter(function (r) { return r.npsn === c.u.NPSN; }); }
    if (j === 'kas') {
      o.arus = G.arusKas(ta, smt);
      o.rows = E.db.all('Kas_Keuangan').filter(function (x) { return G.dalam(x.Tanggal, ta, smt); }).sort(function (a, b) { return a.Tanggal + a.ID_Kas < b.Tanggal + b.ID_Kas ? -1 : 1; }).map(function (x) { return { tgl: x.Tanggal, uraian: x.Uraian, kategori: x.Kategori, masuk: x.Jenis === 'Masuk' ? +x.Nominal : 0, keluar: x.Jenis === 'Keluar' ? +x.Nominal : 0, status: x.Status_Verifikasi }; });
    }
    if (j === 'hadir') {
      k = E.db.get('Kegiatan', p.idKeg); o.rows = [];
      if (k) { u = G.peta(E.db.all('Pengguna'), 'ID_User'); ps = E.db.all('Presensi_Log').filter(function (x) { return x.ID_Kegiatan === k.ID_Kegiatan && (c.kp !== 'KEPSEK' || x.NPSN === c.u.NPSN); }); o.kegiatan = { judul: k.Judul, tgl: k.Tanggal, mulai: k.Jam_Mulai, selesai: k.Jam_Selesai, lokasi: k.Lokasi }; o.rows = ps.map(function (x) { return { nama: u[x.ID_User] ? u[x.ID_User].Nama : '-', npsn: x.NPSN, peran: x.Peran_Hadir, waktu: x.Waktu_Hadir, cara: x.Cara_Hadir, status: x.Status_Hadir || 'Hadir' }; }).sort(function (a, b) { return a.npsn + a.nama < b.npsn + b.nama ? -1 : 1; }); }
    }
    if (j === 'arsip') o.rows = E.db.all('Arsip_Dokumen').filter(function (d) { return d.Status !== 'Draf' && G.dalam(d.Tanggal, ta, smt); }).sort(function (a, b) { return a.Tanggal < b.Tanggal ? -1 : 1; }).map(function (d) { return { tgl: d.Tanggal, nomor: d.Nomor_Surat || '-', jenis: d.Jenis, judul: d.Judul, status: d.Status }; });
    if (j === 'program') o.rows = E.db.all('Program_Kerja').filter(function (x) { return x.Tahun_Ajaran === ta && (smt === 'Semua' || G.dalam(x.Jadwal_Rencana, ta, smt)); }).map(function (x) { return { nama: x.Nama_Kegiatan, bidang: x.Bidang, jadwal: x.Jadwal_Rencana, pj: x.PJ, anggaran: +x.Anggaran || 0, progres: +x.Progres || 0, status: x.Status }; });
    if (j === 'materi') o.rows = E.db.all('Bank_Materi').filter(function (m) { return m.Status_Kurasi === 'Disetujui' && G.dalam(String(m.Tanggal_Unggah).slice(0, 10), ta, smt); }).map(function (m) { return { tgl: String(m.Tanggal_Unggah).slice(0, 10), judul: m.Judul, kategori: m.Kategori, penulis: m.Penulis, npsn: m.NPSN, format: m.Format }; });
    return o;
  }
};

/**
 * Logika_Tambahan.gs — scan QR petugas, kuisioner, rekrutmen panitia, dan studio dokumen.
 */
var G = (typeof G === 'object' && G) || {};
G.A = G.A || {};

/* ============================================================ SCAN QR PETUGAS
 * Satu orang satu QR (Token_QR di kartu anggota). Setiap layanan sah satu kali per orang per kegiatan.
 * Hadir + snack tercatat dalam sekali scan. Nama petugas dan metode selalu dicatat.
 */
G.A['scan.index'] = {
  fitur: 'scan', mode: 'u', penanda: 'PETUGAS_SCAN', cache: true, fn: function (c, p) {
    var k = E.db.get('Kegiatan', p.idKeg); if (!k) throw G.salah('Pilih kegiatan.');
    var sd = {}, s = G.json(k.Sasaran, {}) || {};
    E.db.all('Presensi_Log').forEach(function (x) { if (x.ID_Kegiatan === p.idKeg && G.hadir(x)) (sd[x.ID_User] = sd[x.ID_User] || {}).HADIR = x.Waktu_Hadir; });
    E.db.all('Scan_Log').forEach(function (x) { if (x.ID_Kegiatan === p.idKeg && x.Status === 'SAH') (sd[x.ID_User] = sd[x.ID_User] || {})[x.Jenis] = x.Waktu; });
    return { idKeg: p.idKeg, judul: k.Judul, orang: E.db.all('Pengguna').filter(function (u) { return u.Status === 'Aktif'; }).map(function (u) { return { t: u.Token_QR, id: u.ID_User, n: u.Nama, s: u.NPSN, r: u.Role, x: G.cocokSasaran(s, u) ? 1 : 0, sd: sd[u.ID_User] || {} }; }) };
  }
};
G.bacaKodeQR = function (v) { v = G.str(v, 300); var m = /[?&]t=([A-Z0-9]{10})/i.exec(v); return (m ? m[1] : v).toUpperCase().replace(/[^A-Z0-9]/g, ''); };
G.satuScan = function (c, k, it, orang, scan) {
  var jenis = G.LAYANAN_SCAN[it.jenis] ? it.jenis : 'HADIR', klien = G.str(it.klien, 40), u = it.uid ? E.db.get('Pengguna', it.uid) : orang[G.bacaKodeQR(it.kode)];
  var lama = klien && scan.filter(function (x) { return x.ID_Klien === klien; })[0]; if (lama) return { status: lama.Status, pesan: 'Sudah tersinkron.', nama: lama.Nama, klien: klien };
  if (!u || u.Status !== 'Aktif') return { status: 'TIDAK_DITEMUKAN', pesan: 'QR ini bukan kartu anggota gugus.', klien: klien };
  var sek = E.db.get('Sekolah', u.NPSN), info = { nama: u.Nama, uid: u.ID_User, sekolah: sek ? sek.Nama_Sekolah : '', klien: klien }, w = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(it.waktu || '') ? it.waktu : G.wib().penuh;
  var pres = G.presensiSaya(k.ID_Kegiatan, u.ID_User), sudah = {};
  scan.forEach(function (x) { if (x.ID_User === u.ID_User && x.Status === 'SAH') sudah[x.Jenis] = x; });
  var ada = function (j) { return j === 'HADIR' ? (pres && G.hadir(pres) ? { w: pres.Waktu_Hadir, o: sudah.HADIR ? sudah.HADIR.Nama_Petugas : 'presensi mandiri' } : null) : sudah[j] ? { w: sudah[j].Waktu, o: sudah[j].Nama_Petugas } : null; };
  var paket = jenis === 'HADIR' ? G.PAKET_HADIR : [jenis], baru = paket.filter(function (j) { return !ada(j); }), metode = it.manual ? 'Centang manual' : 'Scan QR';
  var baris = function (j, st) { return { ID_Scan: E.id('SCN'), ID_Kegiatan: k.ID_Kegiatan, ID_User: u.ID_User, Jenis: j, Nama: u.Nama, Waktu: w, ID_Petugas: c.id, Nama_Petugas: c.u.Nama, Metode: metode, Status: st, ID_Klien: j === (baru[0] || jenis) ? klien : '' }; };
  if (!baru.length) { var a = ada(jenis), d = baris(jenis, 'DUPLIKAT'); E.db.insert('Scan_Log', [d]); scan.push(d); return Object.assign({ status: 'DUPLIKAT', pesan: 'Sudah tercatat pukul ' + String(a.w).slice(11, 16).replace(':', '.') + ' (' + a.o + ').' }, info); }
  if (baru.indexOf('HADIR') > -1) {
    if (pres) E.db.update('Presensi_Log', pres.ID_Presensi, { Status_Hadir: 'Hadir', Waktu_Hadir: w, Cara_Hadir: it.manual ? 'Manual' : 'Petugas', Dicatat_Oleh: c.id });
    else E.db.insert('Presensi_Log', [{ ID_Presensi: E.id('PRS'), ID_Kegiatan: k.ID_Kegiatan, ID_User: u.ID_User, NPSN: u.NPSN, Waktu_Hadir: w, Peran_Hadir: G.peranHadir(k, u), Cara_Hadir: it.manual ? 'Manual' : 'Petugas', Link_TTD: '', Status_Hadir: 'Hadir', Dicatat_Oleh: c.id }]);
  }
  var r = baru.map(function (j) { return baris(j, 'SAH'); }); E.db.insert('Scan_Log', r); r.forEach(function (x) { scan.push(x); });
  if (it.manual) G.log(c, 'Centang manual', 'Scan', k.ID_Kegiatan, u.Nama + ' — ' + baru.map(function (j) { return G.LAYANAN_SCAN[j]; }).join(' + '));
  return Object.assign({ status: 'SAH', pesan: baru.map(function (j) { return G.LAYANAN_SCAN[j]; }).join(' + ') + ' tercatat.', tercatat: baru }, info);
};
G.siapScan = function (idKeg) { var k = E.db.get('Kegiatan', idKeg); if (!k) throw G.salah('Pilih kegiatan.'); if (k.Status_Kegiatan === 'Dibatalkan') throw G.salah('Kegiatan ini dibatalkan.'); return { k: k, orang: G.peta(E.db.all('Pengguna'), 'Token_QR'), scan: E.db.all('Scan_Log').filter(function (x) { return x.ID_Kegiatan === idKeg; }) }; };
G.A['scan.catat'] = { fitur: 'scan', penanda: 'PETUGAS_SCAN', tulis: true, fn: function (c, p) { var s = G.siapScan(p.idKeg); if (s.k.Tanggal !== G.wib().tgl) throw G.salah('Scan hanya bisa dilakukan pada hari kegiatan (' + G.hariTanggal(s.k.Tanggal) + ').'); return G.satuScan(c, s.k, p, s.orang, s.scan); } };
G.A['scan.sinkron'] = { fitur: 'scan', penanda: 'PETUGAS_SCAN', tulis: true, fn: function (c, p) { var s = G.siapScan(p.idKeg); return (p.items || []).slice(0, 200).map(function (it) { if (String(it.waktu).slice(0, 10) !== s.k.Tanggal) return { status: 'DITOLAK', pesan: 'Bukan pada hari kegiatan.', klien: it.klien }; return G.satuScan(c, s.k, it, s.orang, s.scan); }); } };
G.A['scan.rekap'] = {
  fitur: 'scan', penanda: 'PETUGAS_SCAN', mode: 'l', cache: true, fn: function (c, p) {
    var u = G.peta(E.db.all('Pengguna'), 'ID_User');
    return E.db.all('Scan_Log').filter(function (x) { return x.ID_Kegiatan === p.idKeg; }).map(function (x) { return { id: x.ID_Scan, uid: x.ID_User, nama: x.Nama, npsn: u[x.ID_User] ? u[x.ID_User].NPSN : '', jenis: x.Jenis, waktu: x.Waktu, petugas: x.Nama_Petugas, metode: x.Metode, status: x.Status }; }).reverse();
  }
};
G.A['scan.batal'] = {
  fitur: 'scan', tulis: true, fn: function (c, p) {
    var x = E.db.get('Scan_Log', p.id); if (!x || x.Status !== 'SAH') throw G.salah('Catatan ini tidak bisa dibatalkan.');
    var pasangan = E.db.all('Scan_Log').filter(function (y) { return y.ID_User === x.ID_User && y.ID_Kegiatan === x.ID_Kegiatan && y.Waktu === x.Waktu && y.Status === 'SAH' && (x.Jenis === 'HADIR' || y.ID_Scan === x.ID_Scan); });
    pasangan.forEach(function (y) { E.db.update('Scan_Log', y.ID_Scan, { Status: 'BATAL' }); });
    if (x.Jenis === 'HADIR') { var pr = G.presensiSaya(x.ID_Kegiatan, x.ID_User); if (pr && pr.Waktu_Hadir === x.Waktu) E.db.remove('Presensi_Log', pr.ID_Presensi); }
    G.log(c, 'Batalkan', 'Scan', x.ID_Kegiatan, x.Nama + ' — ' + pasangan.map(function (y) { return G.LAYANAN_SCAN[y.Jenis]; }).join(' + '));
  }
};

/* ============================================================ KUISIONER
 * Jenis soal: SKALA10 (1–10), BINTANG (1–5, dikali 2), PILIHAN, ISIAN. Satu orang satu kali.
 */
G.JENIS_SOAL = ['SKALA10', 'BINTANG', 'PILIHAN', 'ISIAN'];
G.refKuis = function (f, uid) { return f.Anonim === 'YA' ? 'a:' + E.tanda('kuis|' + f.ID_Form + '|' + uid).slice(0, 20) : uid; };
G.kuisUntuk = function (c, f) {
  var t = String(f.Target || '').split(',').filter(Boolean); if (t.length && t.indexOf(c.u.Role) === -1) return false;
  if (f.ID_Kegiatan) { var p = G.presensiSaya(f.ID_Kegiatan, c.id); if (!p || !G.hadir(p)) return false; }
  return true;
};
G.soalPer = function () { return G.kelompok(E.db.all('Kuisioner_Soal').sort(function (a, b) { return a.Urutan - b.Urutan; }), 'ID_Form'); };
G.bentukSoal = function (s) { return { id: s.ID_Soal, aspek: s.Aspek, jenis: s.Jenis, tanya: s.Pertanyaan, opsi: G.json(s.Opsi_JSON, []), wajib: s.Wajib === 'YA' }; };
G.kuisBelum = function (c) {
  var isi = {}; E.db.all('Kuisioner_Jawaban').forEach(function (j) { isi[j.ID_Form + '|' + j.Respon_Ref] = 1; });
  return E.db.all('Kuisioner').filter(function (f) { return f.Status === 'Aktif' && G.kuisUntuk(c, f) && !isi[f.ID_Form + '|' + G.refKuis(f, c.id)]; });
};
G.A['kuis.saya'] = { cache: true, fn: function (c) { var s = G.soalPer(), k = G.peta(E.db.all('Kegiatan'), 'ID_Kegiatan'); return G.kuisBelum(c).map(function (f) { return { id: f.ID_Form, judul: f.Judul, desk: f.Deskripsi, anonim: f.Anonim === 'YA', kegiatan: k[f.ID_Kegiatan] ? k[f.ID_Kegiatan].Judul : '', soal: (s[f.ID_Form] || []).map(G.bentukSoal) }; }); } };
G.A['kuis.list'] = {
  fitur: 'kuisioner', cache: true, fn: function () {
    var s = G.soalPer(), n = G.kelompok(E.db.all('Kuisioner_Jawaban'), 'ID_Form'), k = G.peta(E.db.all('Kegiatan'), 'ID_Kegiatan');
    return E.db.all('Kuisioner').map(function (f) { return { id: f.ID_Form, judul: f.Judul, desk: f.Deskripsi, target: String(f.Target).split(',').filter(Boolean), idKeg: f.ID_Kegiatan, kegiatan: k[f.ID_Kegiatan] ? k[f.ID_Kegiatan].Judul : '', anonim: f.Anonim === 'YA', status: f.Status, respon: (n[f.ID_Form] || []).length, soal: (s[f.ID_Form] || []).map(G.bentukSoal), dibuat: f.Dibuat_Pada }; }).reverse();
  }
};
G.A['kuis.simpan'] = {
  fitur: 'kuisioner', tulis: true, fn: function (c, p) {
    var lama = p.id ? E.db.get('Kuisioner', p.id) : null, id = p.id || E.id('FRM'), judul = G.str(p.judul, 160); if (p.id && !lama) throw G.galat('NOT_FOUND', 'Kuisioner tidak ditemukan.');
    if (judul.length < 4) throw G.salah('Judul kuisioner wajib diisi.', { judul: 1 });
    var ada = E.db.all('Kuisioner_Jawaban').some(function (j) { return j.ID_Form === id; });
    var o = { Judul: judul, Deskripsi: G.str(p.desk, 600) }; if (!ada) { o.Target = (p.target || []).filter(function (r) { return G.ROLE[r]; }).join(','); o.ID_Kegiatan = E.db.get('Kegiatan', p.idKeg) ? p.idKeg : ''; o.Anonim = p.anonim ? 'YA' : 'TIDAK'; }
    var soal = (p.soal || []).filter(function (s) { return G.str(s.tanya); }).slice(0, 60).map(function (s, i) {
      var j = G.JENIS_SOAL.indexOf(s.jenis) > -1 ? s.jenis : 'SKALA10', op = (s.opsi || []).map(function (x) { return G.str(x, 120); }).filter(Boolean); if (j === 'PILIHAN' && op.length < 2) throw G.salah('Pertanyaan pilihan nomor ' + (i + 1) + ' perlu minimal 2 opsi.');
      return { ID_Soal: E.id('SOL'), ID_Form: id, Urutan: i + 1, Aspek: G.str(s.aspek, 60) || 'Umum', Jenis: j, Pertanyaan: G.str(s.tanya, 400), Opsi_JSON: j === 'PILIHAN' ? JSON.stringify(op) : '', Wajib: s.wajib ? 'YA' : 'TIDAK' };
    });
    if (!ada) { if (!soal.length) throw G.salah('Tambahkan minimal satu pertanyaan.'); E.db.all('Kuisioner_Soal').filter(function (s) { return s.ID_Form === id; }).forEach(function (s) { E.db.remove('Kuisioner_Soal', s.ID_Soal); }); E.db.insert('Kuisioner_Soal', soal); }
    if (lama) E.db.update('Kuisioner', id, o); else E.db.insert('Kuisioner', [Object.assign({ ID_Form: id, Status: 'Draft', Dibuat_Oleh: c.id, Dibuat_Pada: G.wib().penuh }, o)]);
    G.log(c, lama ? 'Ubah' : 'Tambah', 'Kuisioner', id, judul); return { id: id, terkunci: ada };
  }
};
G.A['kuis.status'] = { fitur: 'kuisioner', tulis: true, fn: function (c, p) { var f = E.db.get('Kuisioner', p.id), s = ['Draft', 'Aktif', 'Tutup'].indexOf(p.status) > -1 ? p.status : 'Draft'; if (!f) throw G.galat('NOT_FOUND', 'Kuisioner tidak ditemukan.'); E.db.update('Kuisioner', p.id, { Status: s }); G.log(c, s, 'Kuisioner', p.id, f.Judul); } };
G.A['kuis.hapus'] = {
  fitur: 'kuisioner', tulis: true, fn: function (c, p) {
    var f = E.db.get('Kuisioner', p.id), j = E.db.all('Kuisioner_Jawaban').filter(function (x) { return x.ID_Form === p.id; }); if (!f) return; if (j.length) throw G.salah('Kuisioner ini sudah punya ' + j.length + ' jawaban. Tutup saja agar hasilnya tetap tersimpan.');
    E.db.all('Kuisioner_Soal').filter(function (s) { return s.ID_Form === p.id; }).forEach(function (s) { E.db.remove('Kuisioner_Soal', s.ID_Soal); }); E.db.remove('Kuisioner', p.id); G.log(c, 'Hapus', 'Kuisioner', p.id, f.Judul);
  }
};
G.A['kuis.isi'] = {
  tulis: true, fn: function (c, p) {
    var f = E.db.get('Kuisioner', p.id); if (!f || f.Status !== 'Aktif') throw G.salah('Kuisioner ini sudah ditutup.'); if (!G.kuisUntuk(c, f)) throw G.galat('FORBIDDEN', 'Kuisioner ini bukan untuk Anda.');
    var ref = G.refKuis(f, c.id); if (E.db.all('Kuisioner_Jawaban').some(function (j) { return j.ID_Form === p.id && j.Respon_Ref === ref; })) throw G.salah('Anda sudah mengisi kuisioner ini.');
    var b = {}, jw = p.jawaban || {};
    E.db.all('Kuisioner_Soal').filter(function (s) { return s.ID_Form === p.id; }).forEach(function (s) {
      var v = jw[s.ID_Soal]; if (v === undefined || v === null || v === '') { if (s.Wajib === 'YA') throw G.salah('Pertanyaan "' + s.Pertanyaan + '" wajib diisi.', { soal: s.ID_Soal }); return; }
      if (s.Jenis === 'SKALA10') v = Math.min(10, Math.max(1, Math.round(+v || 1))); else if (s.Jenis === 'BINTANG') v = Math.min(5, Math.max(1, Math.round(+v || 1))); else if (s.Jenis === 'PILIHAN') { if (G.json(s.Opsi_JSON, []).indexOf(v) === -1) throw G.salah('Pilihan tidak dikenal.'); } else v = G.str(v, 1000);
      b[s.ID_Soal] = v;
    });
    E.db.insert('Kuisioner_Jawaban', [{ ID_Jawaban: E.id('JWB'), ID_Form: p.id, Respon_Ref: ref, Respon_Jenis: c.u.Role, Respon_Nama: f.Anonim === 'YA' ? '' : c.u.Nama, Jawaban_JSON: JSON.stringify(b), Waktu: f.Anonim === 'YA' ? G.wib().tgl : G.wib().penuh }]);
  }
};
G.A['kuis.hasil'] = {
  fitur: 'kuisioner', cache: true, fn: function (c, p) {
    var f = E.db.get('Kuisioner', p.id); if (!f) throw G.galat('NOT_FOUND', 'Kuisioner tidak ditemukan.');
    var soal = G.soalPer()[p.id] || [], jw = E.db.all('Kuisioner_Jawaban').filter(function (j) { return j.ID_Form === p.id; }).map(function (j) { return { r: j, d: G.json(j.Jawaban_JSON, {}) }; });
    var sas = {}, res = {}, rata = function (a) { return a.length ? Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length * 100) / 100 : null; };
    E.db.all('Pengguna').filter(function (u) { return u.Status === 'Aktif' && G.kuisUntuk({ u: u, id: u.ID_User }, f); }).forEach(function (u) { sas[u.Role] = (sas[u.Role] || 0) + 1; });
    jw.forEach(function (j) { res[j.r.Respon_Jenis] = (res[j.r.Respon_Jenis] || 0) + 1; });
    var hasil = soal.map(function (s) {
      var v = [], per = {}, dist = {}, kom = [];
      jw.forEach(function (j) { var x = j.d[s.ID_Soal]; if (x === undefined || x === '') return; if (s.Jenis === 'SKALA10' || s.Jenis === 'BINTANG') { var n = +x * (s.Jenis === 'BINTANG' ? 2 : 1); v.push(n); (per[j.r.Respon_Jenis] = per[j.r.Respon_Jenis] || []).push(n); dist[x] = (dist[x] || 0) + 1; } else if (s.Jenis === 'PILIHAN') dist[x] = (dist[x] || 0) + 1; else kom.push({ isi: x, oleh: G.ROLE[j.r.Respon_Jenis] || '' }); });
      var pk = {}; Object.keys(per).forEach(function (k) { pk[k] = rata(per[k]); });
      return { id: s.ID_Soal, aspek: s.Aspek, tanya: s.Pertanyaan, jenis: s.Jenis, rata: rata(v), n: v.length || kom.length || Object.keys(dist).reduce(function (a, k) { return a + dist[k]; }, 0), per: pk, dist: dist, opsi: G.json(s.Opsi_JSON, []), komentar: kom };
    });
    var ang = hasil.filter(function (h) { return h.rata !== null; }), urut = ang.slice().sort(function (a, b) { return b.rata - a.rata; }), k = E.db.get('Kegiatan', f.ID_Kegiatan);
    var o = { form: { id: f.ID_Form, judul: f.Judul, desk: f.Deskripsi, anonim: f.Anonim === 'YA', status: f.Status, kegiatan: k ? k.Judul : '' }, sasaran: sas, respon: res, total: jw.length, hasil: hasil, rataTotal: rata(ang.map(function (h) { return h.rata; })), terbaik: urut.slice(0, 2).map(function (h) { return h.aspek; }), rendah: urut.length > 2 ? urut.slice(-2).reverse().map(function (h) { return h.aspek; }) : [] };
    if (p.mentah) o.mentah = jw.map(function (j) { return { waktu: j.r.Waktu, kelompok: G.ROLE[j.r.Respon_Jenis], nama: j.r.Respon_Nama, jawaban: j.d }; });
    return o;
  }
};
G.A['kuis.undang'] = {
  fitur: 'kuisioner', tulis: true, fn: function (c, p) {
    var f = E.db.get('Kuisioner', p.id); if (!f || f.Status !== 'Aktif') throw G.salah('Aktifkan kuisioner terlebih dahulu.');
    var isi = {}; E.db.all('Kuisioner_Jawaban').forEach(function (j) { if (j.ID_Form === p.id) isi[j.Respon_Ref] = 1; });
    var d = E.db.all('Pengguna').filter(function (u) { return u.Status === 'Aktif' && G.kuisUntuk({ u: u, id: u.ID_User }, f) && !isi[G.refKuis(f, u.ID_User)]; });
    var n = G.notif('KUISIONER', d.map(function (u) { return { nama: u.Nama, email: u.Email, hp: u.No_HP, v: { judul: f.Judul, link: G.linkApp('#/kuisioner') } }; }), f.ID_Kegiatan);
    G.log(c, 'Undang', 'Kuisioner', p.id, n + ' pesan'); return { antre: n, orang: d.length };
  }
};

/* ============================================================ REKRUTMEN PANITIA */
G.cfgRekrut = function (k) { var o = G.json(k.Rekrutmen_JSON, {}) || {}; return { buka: !!o.buka, info: o.info || '', kuota: o.kuota || {}, divisi: o.divisi && o.divisi.length ? o.divisi : G.DIVISI }; };
G.A['publik.rekrutInfo'] = {
  publik: true, cache: true, fn: function (c, p) {
    var k = E.db.get('Kegiatan', p.k); if (!k) throw G.galat('NOT_FOUND', 'Tautan pendaftaran tidak valid.'); var r = G.cfgRekrut(k), v = G.varKeg(k);
    return { judul: k.Judul, hari: v.hari_tanggal, jam: v.jam, lokasi: k.Lokasi, buka: r.buka && k.Status_Kegiatan !== 'Dibatalkan', info: r.info, divisi: r.divisi, gugus: G.set('NAMA_GUGUS'), sekolah: E.db.all('Sekolah').filter(function (s) { return s.Status_Aktif !== 'Nonaktif'; }).map(function (s) { return [s.NPSN, s.Nama_Sekolah]; }) };
  }
};
G.cekPendaftar = function (p) {
  var k = E.db.get('Kegiatan', p.k); if (!k || !G.cfgRekrut(k).buka) throw G.salah('Pendaftaran panitia sudah ditutup.');
  var r = G.cfgRekrut(k), o = { ID_Kegiatan: k.ID_Kegiatan, Nama: G.str(p.nama, 120), Identitas: G.str(p.identitas, 30).replace(/[^\d]/g, ''), No_HP: G.hp(p.hp), Email: G.lower(p.email), NPSN: E.db.get('Sekolah', p.npsn) ? p.npsn : '', Asal_Sekolah: G.str(p.asal, 120), Divisi_1: G.str(p.divisi1, 60), Divisi_2: G.str(p.divisi2, 60) };
  if (p.situs) throw G.salah('Pendaftaran tidak dapat diproses.');                               // jebakan bot: kolom tersembunyi
  if (o.Nama.length < 3) throw G.salah('Nama lengkap wajib diisi.', { nama: 1 }); if (!G.hpValid(o.No_HP)) throw G.salah('Nomor WhatsApp harus diawali 08.', { hp: 1 }); if (!G.emailValid(o.Email)) throw G.salah('Email tidak valid.', { email: 1 });
  if (!o.NPSN && o.Asal_Sekolah.length < 3) throw G.salah('Pilih atau tulis asal sekolah.', { npsn: 1 }); if (r.divisi.indexOf(o.Divisi_1) === -1) throw G.salah('Pilih divisi pertama.', { divisi1: 1 }); if (o.Divisi_2 && (o.Divisi_2 === o.Divisi_1 || r.divisi.indexOf(o.Divisi_2) === -1)) throw G.salah('Divisi kedua harus berbeda dari divisi pertama.', { divisi2: 1 });
  if (!p.setuju) throw G.salah('Centang persetujuan terlebih dahulu.', { setuju: 1 });
  if (E.db.all('Pendaftar').some(function (d) { return d.ID_Kegiatan === o.ID_Kegiatan && d.Email === o.Email; })) throw G.salah('Email ini sudah terdaftar untuk kegiatan ini.', { email: 1 });
  return o;
};
G.A['publik.rekrutDaftar'] = {
  publik: true, tulis: true,
  pra: function (c, p) { G.batasLaju('rekrut_' + G.str(p.k, 40), 20, 60); var o = G.cekPendaftar(p); G.batasLaju('rekrut_e_' + o.Email, 3, 120); return p.foto ? G.simpanBerkas(c, { jenis: 'foto', folder: '06_Desain_Studio', mime: 'image/jpeg', nama: 'panitia_' + o.Nama + '.jpg', base64: p.foto }).id : ''; },
  fn: function (c, p) { var o = G.cekPendaftar(p), id = E.id('PDF'); E.db.insert('Pendaftar', [Object.assign({ ID_Pendaftar: id, ID_Foto: p._pra, Status: 'Menunggu', Waktu: G.wib().penuh }, o)]); return { nama: o.Nama }; }
};
G.A['rekrut.data'] = {
  fitur: 'rekrutmen', cache: true, fn: function (c, p) {
    var k = E.db.get('Kegiatan', p.idKeg); if (!k) return { kosong: true }; var s = G.peta(E.db.all('Sekolah'), 'NPSN'), ubah = G.boleh(c, 'rekrutmen', 'u');
    return { idKeg: k.ID_Kegiatan, judul: k.Judul, cfg: G.cfgRekrut(k), list: E.db.all('Pendaftar').filter(function (d) { return d.ID_Kegiatan === p.idKeg; }).map(function (d) { return { id: d.ID_Pendaftar, nama: d.Nama, nip: d.Identitas, hp: ubah ? d.No_HP : '', email: ubah ? d.Email : '', sekolah: s[d.NPSN] ? s[d.NPSN].Nama_Sekolah : d.Asal_Sekolah, foto: d.ID_Foto, d1: d.Divisi_1, d2: d.Divisi_2, status: d.Status, divisi: d.Divisi_Ditetapkan, uid: d.ID_User, waktu: d.Waktu, catatan: d.Catatan }; }).reverse() };
  }
};
G.A['rekrut.setting'] = {
  fitur: 'rekrutmen', tulis: true, fn: function (c, p) {
    var k = E.db.get('Kegiatan', p.idKeg); if (!k) throw G.salah('Pilih kegiatan.'); var r = G.cfgRekrut(k);
    if (p.buka !== undefined) r.buka = !!p.buka; if (p.info !== undefined) r.info = G.str(p.info, 1000);
    if (p.divisi) { r.divisi = p.divisi.map(function (d) { return G.str(d, 60); }).filter(Boolean).slice(0, 15); if (!r.divisi.length) throw G.salah('Minimal satu divisi.'); }
    if (p.kuota) { r.kuota = {}; r.divisi.forEach(function (d) { var n = Math.round(+p.kuota[d] || 0); if (n > 0) r.kuota[d] = n; }); }
    E.db.update('Kegiatan', p.idKeg, { Rekrutmen_JSON: JSON.stringify(r) }); G.log(c, 'Ubah', 'Rekrutmen', p.idKeg, (r.buka ? 'Dibuka' : 'Ditutup') + ' — ' + k.Judul); return r;
  }
};
G.A['rekrut.proses'] = {
  fitur: 'rekrutmen', tulis: true, sekali: true, fn: function (c, p) {
    var st = { terima: 'Diterima', tolak: 'Ditolak', menunggu: 'Menunggu' }[p.aksi], pin = [], n = 0, email = {}, baru = []; if (!st) throw G.salah('Aksi tidak dikenal.');
    E.db.all('Pengguna').forEach(function (u) { email[u.Email] = u; });
    (p.ids || []).slice(0, 25).forEach(function (id) {
      var d = E.db.get('Pendaftar', id); if (!d) return; var k = E.db.get('Kegiatan', d.ID_Kegiatan), r = G.cfgRekrut(k), o = { Status: st, Catatan: G.str(p.catatan, 300), Diproses_Oleh: c.id }, div = r.divisi.indexOf(p.divisi) > -1 ? p.divisi : d.Divisi_1;
      if (st === 'Diterima') {
        o.Divisi_Ditetapkan = div; var u = email[d.Email];
        if (!u) { var pn = G.pinAcak(); u = G.akunBaru({ Nama: d.Nama, NIP_NUPTK: d.Identitas, Email: d.Email, Role: 'ANGGOTA', NPSN: d.NPSN, Jabatan_Gugus: 'Guru Kelas', No_HP: d.No_HP }, pn); email[d.Email] = u; baru.push(u); pin.push({ id: u.ID_User, nama: d.Nama, email: d.Email, hp: d.No_HP, pin: pn }); }
        o.ID_User = u.ID_User;
      } else o.Divisi_Ditetapkan = '';
      E.db.update('Pendaftar', id, o); n++;
      if (p.kabari !== false && st !== 'Menunggu') G.notif(st === 'Diterima' ? 'REKRUT_DITERIMA' : 'REKRUT_DITOLAK', [{ nama: d.Nama, email: d.Email, hp: d.No_HP, v: { acara: k.Judul, divisi: div, catatan: o.Catatan, link: G.linkApp('') } }], d.ID_Kegiatan);
    });
    E.db.insert('Pengguna', baru); if (n) G.log(c, st, 'Pendaftar panitia', '', n + ' orang'); return { n: n, akun: baru.length, pin: pin };
  }
};
G.A['rekrut.tambah'] = {
  fitur: 'rekrutmen', tulis: true, fn: function (c, p) {
    var k = E.db.get('Kegiatan', p.idKeg), w = G.wib().penuh, baru = []; if (!k) throw G.salah('Pilih kegiatan.'); var r = G.cfgRekrut(k), ada = {}; if (r.divisi.indexOf(p.divisi) === -1) throw G.salah('Pilih divisi.', { divisi: 1 });
    E.db.all('Pendaftar').forEach(function (d) { if (d.ID_Kegiatan === p.idKeg) ada[d.Email] = 1; });
    (p.uid || []).forEach(function (id) { var u = E.db.get('Pengguna', id); if (!u || ada[u.Email]) return; baru.push({ ID_Pendaftar: E.id('PDF'), ID_Kegiatan: p.idKeg, Nama: u.Nama, Identitas: u.NIP_NUPTK, No_HP: u.No_HP, Email: u.Email, NPSN: u.NPSN, Divisi_1: p.divisi, Status: 'Diterima', Divisi_Ditetapkan: p.divisi, ID_User: id, Waktu: w, Diproses_Oleh: c.id, Catatan: 'Ditunjuk langsung' }); });
    if (!baru.length) throw G.salah('Pilih anggota yang belum menjadi panitia.'); E.db.insert('Pendaftar', baru); G.log(c, 'Tunjuk', 'Panitia', p.idKeg, baru.length + ' orang — ' + p.divisi); return { n: baru.length };
  }
};
G.A['rekrut.pindah'] = {
  fitur: 'rekrutmen', tulis: true, fn: function (c, p) {
    var n = 0; (p.pindah || []).slice(0, 200).forEach(function (x) { var d = E.db.get('Pendaftar', x.id); if (!d || d.Status !== 'Diterima' || d.Divisi_Ditetapkan === x.divisi) return; var k = E.db.get('Kegiatan', d.ID_Kegiatan); if (G.cfgRekrut(k).divisi.indexOf(x.divisi) === -1) return; if (p.kabari) G.notif('REKRUT_PINDAH', [{ nama: d.Nama, email: d.Email, hp: d.No_HP, v: { acara: k.Judul, divisi_lama: d.Divisi_Ditetapkan, divisi: x.divisi } }], d.ID_Kegiatan); E.db.update('Pendaftar', x.id, { Divisi_Ditetapkan: x.divisi }); n++; });
    if (n) G.log(c, 'Pindah divisi', 'Panitia', '', n + ' orang'); return { n: n };
  }
};
G.A['rekrut.hapus'] = { fitur: 'rekrutmen', tulis: true, fn: function (c, p) { var n = 0; (p.ids || []).forEach(function (id) { var d = E.db.get('Pendaftar', id); if (!d) return; E.db.remove('Pendaftar', id); if (d.ID_Foto) E.berkas.hapus(d.ID_Foto); n++; }); if (n) G.log(c, 'Hapus', 'Pendaftar panitia', '', n + ' data (akun anggota tetap ada)'); } };

/* ============================================================ STUDIO DOKUMEN */
G.A['tpl.list'] = { fitur: 'studio', cache: true, fn: function () { return E.db.all('Template_Desain').map(function (t) { return { id: t.ID_Template, jenis: t.Jenis, nama: t.Nama, w: +t.Lebar_MM, h: +t.Tinggi_MM, berkas: t.ID_Berkas, layout: G.json(t.Layout_JSON, {}), aktif: t.Aktif === 'YA' }; }); } };
G.A['tpl.simpan'] = {
  fitur: 'studio', tulis: true, pra: function (c, p) { return p.berkas ? G.simpanBerkas(c, Object.assign({}, p.berkas, { jenis: 'desain' })).id : ''; },
  fn: function (c, p) {
    var lama = p.id ? E.db.get('Template_Desain', p.id) : null, o = { Diperbarui_Pada: G.wib().penuh }; if (p.layout) o.Layout_JSON = JSON.stringify(p.layout).slice(0, 40000); if (p._pra) o.ID_Berkas = p._pra; if (p.nama) o.Nama = G.str(p.nama, 80);
    if (lama) { E.db.update('Template_Desain', p.id, o); return { id: p.id }; }
    if (!G.JENIS_STUDIO[p.jenis]) throw G.salah('Jenis dokumen tidak dikenal.'); if (!o.Nama) throw G.salah('Nama template wajib diisi.', { nama: 1 });
    var u = G.JENIS_STUDIO[p.jenis], id = E.id('TPL'), pertama = !E.db.all('Template_Desain').some(function (t) { return t.Jenis === p.jenis; });
    E.db.insert('Template_Desain', [Object.assign({ ID_Template: id, Jenis: p.jenis, Lebar_MM: Math.min(500, +p.w || u[0]), Tinggi_MM: Math.min(500, +p.h || u[1]), Aktif: pertama ? 'YA' : 'TIDAK', Dibuat_Oleh: c.id, ID_Berkas: '' }, o)]); G.log(c, 'Tambah', 'Template desain', id, o.Nama); return { id: id };
  }
};
G.A['tpl.aktif'] = { fitur: 'studio', tulis: true, fn: function (c, p) { var t = E.db.get('Template_Desain', p.id); if (!t) return; E.db.all('Template_Desain').forEach(function (x) { if (x.Jenis === t.Jenis) { var a = x.ID_Template === p.id ? 'YA' : 'TIDAK'; if (x.Aktif !== a) E.db.update('Template_Desain', x.ID_Template, { Aktif: a }); } }); } };
G.A['tpl.hapus'] = { fitur: 'studio', tulis: true, fn: function (c, p) { var t = E.db.get('Template_Desain', p.id); if (!t) return; E.db.remove('Template_Desain', p.id); if (t.ID_Berkas) E.berkas.hapus(t.ID_Berkas); G.log(c, 'Hapus', 'Template desain', p.id, t.Nama); } };
/** Baris siap cetak. Urutan selalu sama agar nomor rentang menunjuk orang yang sama. */
G.A['doc.data'] = {
  fitur: 'studio', cache: true, fn: function (c, p) {
    var k = E.db.get('Kegiatan', p.idKeg), s = G.peta(E.db.all('Sekolah'), 'NPSN'), foto = {}, rows = [], v = k ? G.varKeg(k) : {}; E.db.all('Pendaftar').forEach(function (d) { if (d.ID_User && d.ID_Foto) foto[d.ID_User] = d.ID_Foto; });
    var dasar = function (u) { return { id: u.ID_User, nama: u.Nama, nip: u.NIP_NUPTK, jabatan: u.Role === 'ANGGOTA' ? u.Jabatan_Gugus || 'Anggota' : u.Jabatan_Gugus + (u.Role === 'PENGURUS' ? ' Gugus' : ''), peran: G.ROLE[u.Role], sekolah: s[u.NPSN] ? s[u.NPSN].Nama_Sekolah : '', npsn: u.NPSN, foto: foto[u.ID_User] || '', qr: u.Token_QR }; };
    var urut = function (a, b) { return a.sekolah + a.nama < b.sekolah + b.nama ? -1 : 1; };
    if (p.jenis === 'KARTU') rows = E.db.all('Pengguna').filter(function (u) { return u.Status === 'Aktif'; }).map(dasar).sort(urut);
    else if (!k) return { rows: [], perluKegiatan: true };
    else if (p.jenis === 'SERTIFIKAT') { var u = G.peta(E.db.all('Pengguna'), 'ID_User'); rows = E.db.all('Presensi_Log').filter(function (x) { return x.ID_Kegiatan === p.idKeg && G.hadir(x) && u[x.ID_User]; }).map(function (x) { var o = dasar(u[x.ID_User]); o.sebagai = x.Peran_Hadir || 'Peserta'; o.nomor = x.No_Sertifikat; o.qr = G.linkApp('#/verifikasi?d=' + G.kodeSertifikat(x.ID_Presensi)); return o; }).sort(urut); }
    else rows = G.anggotaSasaran(k).map(function (x) { var o = dasar(x); if (p.jenis === 'UNDANGAN') o.qr = v.link; return o; }).sort(urut);
    var pj = {}; E.db.all('Pengguna').forEach(function (x) { if (x.Status === 'Aktif') { var kp = G.kp(x); if (kp === 'KETUA' || kp === 'PEMBINA') pj[kp] = pj[kp] || { nama: x.Nama, nip: x.NIP_NUPTK, jabatan: kp === 'KETUA' ? 'Ketua Gugus 073' : x.Jabatan_Gugus }; } });
    return { rows: rows, vars: { acara: k ? k.Judul : '', hari_tanggal: v.hari_tanggal || '', jam: v.jam || '', lokasi: k ? k.Lokasi : '', gugus: G.set('NAMA_GUGUS'), kecamatan: G.set('KECAMATAN'), tahun_ajaran: G.set('TAHUN_AJARAN') }, pejabat: pj };
  }
};
G.A['doc.nomor'] = {
  fitur: 'studio', mode: 'u', tulis: true, fn: function (c, p) {
    var k = E.db.get('Kegiatan', p.idKeg); if (!k) throw G.salah('Pilih kegiatan.'); var th = k.Tanggal.slice(0, 4), maks = 0, u = G.peta(E.db.all('Pengguna'), 'ID_User'), n = 0;
    E.db.all('Presensi_Log').forEach(function (x) { var m = /^(\d+)\/.*\/(\d{4})$/.exec(x.No_Sertifikat || ''); if (m && m[2] === th) maks = Math.max(maks, +m[1]); });
    E.db.all('Presensi_Log').filter(function (x) { return x.ID_Kegiatan === p.idKeg && G.hadir(x) && !x.No_Sertifikat && u[x.ID_User]; }).sort(function (a, b) { return u[a.ID_User].Nama < u[b.ID_User].Nama ? -1 : 1; }).forEach(function (x) { maks++; n++; E.db.update('Presensi_Log', x.ID_Presensi, { No_Sertifikat: ('00' + maks).slice(-Math.max(3, String(maks).length)) + '/SERT/GUGUS-073/' + G.ROMAWI[+k.Tanggal.slice(5, 7) - 1] + '/' + th }); });
    if (n) G.log(c, 'Beri nomor', 'Sertifikat', p.idKeg, n + ' sertifikat — ' + k.Judul); return { n: n };
  }
};

/**
 * Logika_Notif.gs — antrean email dan WhatsApp, kontak (CRM), pesan massal, pengingat, dan migrasi data.
 * Transaksi hanya menulis antrean. Pengiriman dilakukan di luar waktu tunggu pengguna (Layanan.gs).
 */
var G = (typeof G === 'object' && G) || {};
G.A = G.A || {};

G.matriks = function () {
  var m = G.json(G.set('NOTIF_MATRIKS'), {}) || {}, o = {};
  Object.keys(G.KEJADIAN).forEach(function (k) { o[k] = Object.assign({}, G.KEJADIAN[k], m[k] || {}); }); return o;
};
/**
 * Masukkan pesan ke antrean. daftar: [{nama, email, hp, v:{variabel}}].
 * paksa = pengguna meminta langsung (mengabaikan matriks kejadian, tetap tunduk pada saklar utama).
 */
G.notif = function (kejadian, daftar, idKeg, paksa, blast) {
  var m = G.matriks()[kejadian] || blast, em = G.set('NOTIF_EMAIL_AKTIF') === 'YA' && (paksa || m.email), wa = G.set('NOTIF_WA_AKTIF') === 'YA' && (paksa || m.wa), w = G.wib().penuh, e = [], h = [], optout = {};
  if (blast) { em = blast.email && G.set('NOTIF_EMAIL_AKTIF') === 'YA'; wa = blast.wa && G.set('NOTIF_WA_AKTIF') === 'YA'; }
  if (!em && !wa) return 0;
  if (kejadian === 'KUISIONER' || blast) E.db.all('Kontak_CRM').forEach(function (k) { if (k.Opt_Out === 'YA') { optout[k.Email] = 1; optout[k.No_HP] = 1; } });
  daftar.forEach(function (d) {
    var v = Object.assign({ nama: d.nama, gugus: G.set('NAMA_GUGUS'), link: G.linkApp('') }, d.v || {}), pesan = G.isi(m.pesan, v).replace(/\n{3,}/g, '\n\n').trim();
    if (em && G.emailValid(d.email) && !optout[d.email]) e.push({ ID_Antrean: E.id('EML'), ID_Kegiatan: idKeg || '', Email_Tujuan: d.email, Subjek: G.isi(m.subjek, v), Status_Kirim: 'Antre', Percobaan: 0, Pesan: pesan, Nama: d.nama, Kejadian: kejadian, Dibuat_Pada: w, ID_Blast: blast ? blast.id : '' });
    if (wa && G.hpValid(d.hp) && !optout[G.hp(d.hp)]) h.push({ ID_Antrean: E.id('WA'), ID_Kegiatan: idKeg || '', No_Tujuan: G.hp62(d.hp), Nama: d.nama, Pesan: pesan, Kejadian: kejadian, Status_Kirim: 'Antre', Percobaan: 0, Dibuat_Pada: w, ID_Blast: blast ? blast.id : '' });
  });
  if (e.length) E.db.insert('Antrean_Email', e); if (h.length) E.db.insert('Antrean_WA', h);
  E.antre(e.length + h.length); return e.length + h.length;
};
/** Pengingat H-1. Dipanggil pemicu harian; aman diulang karena memeriksa antrean yang sudah ada. */
G.buatPengingat = function () {
  var besok = G.wib(E.now() + 86400e3).tgl, n = 0, ada = {}; if (G.set('PENGINGAT_EMAIL') !== 'YA') return 0;
  ['Antrean_Email', 'Antrean_WA'].forEach(function (t) { E.db.all(t).forEach(function (x) { if (x.Kejadian === 'PENGINGAT_KEGIATAN') ada[x.ID_Kegiatan] = 1; }); });
  E.db.all('Kegiatan').filter(function (k) { return k.Tanggal === besok && k.Status_Kegiatan !== 'Dibatalkan' && !ada[k.ID_Kegiatan]; }).forEach(function (k) { n += G.notif('PENGINGAT_KEGIATAN', G.anggotaSasaran(k).map(function (u) { return { nama: u.Nama, email: u.Email, hp: u.No_HP, v: G.varKeg(k) }; }), k.ID_Kegiatan); });
  return n;
};
/** Ambil pesan yang siap dikirim dan tandai Diproses (di dalam lock) agar dua proses tidak mengirim pesan yang sama. */
G.ambilAntrean = function (tabel, maks) {
  var batas = G.wib(E.now() - 10 * 60000).penuh, r = E.db.all(tabel).filter(function (x) { return x.Status_Kirim === 'Antre' || (x.Status_Kirim === 'Diproses' && x.Waktu_Kirim < batas); }).slice(0, maks);
  r.forEach(function (x) { E.db.update(tabel, x.ID_Antrean, { Status_Kirim: 'Diproses', Waktu_Kirim: G.wib().penuh }); }); return r.map(function (x) { return Object.assign({}, x); });
};
G.catatAntrean = function (tabel, hasil) {
  hasil.forEach(function (h) { var x = E.db.get(tabel, h.id); if (!x) return; var n = (+x.Percobaan || 0) + 1; E.db.update(tabel, h.id, { Status_Kirim: h.ok ? 'Terkirim' : n >= 3 ? 'Gagal' : 'Antre', Percobaan: n, Respon: G.str(h.pesan, 200), Waktu_Kirim: G.wib().penuh }); });
};
G.sisaAntrean = function () { var n = { email: 0, wa: 0 }; E.db.all('Antrean_Email').forEach(function (x) { if (x.Status_Kirim === 'Antre') n.email++; }); E.db.all('Antrean_WA').forEach(function (x) { if (x.Status_Kirim === 'Antre') n.wa++; }); return n; };
/** Hapus antrean lama yang sudah selesai (lebih dari 60 hari). */
G.rapikanAntrean = function () { var batas = G.wib(E.now() - 60 * 86400e3).penuh; ['Antrean_Email', 'Antrean_WA'].forEach(function (t) { E.db.all(t).filter(function (x) { return x.Status_Kirim !== 'Antre' && x.Dibuat_Pada < batas; }).slice(0, 500).forEach(function (x) { E.db.remove(t, x.ID_Antrean); }); }); };

G.A['notif.kuras'] = { fn: function () { return E.layanan.kuras(); } };
G.A['notif.data'] = {
  fitur: 'notif', cache: true, fn: function () {
    var st = function (t) { var o = {}; E.db.all(t).forEach(function (x) { o[x.Status_Kirim] = (o[x.Status_Kirim] || 0) + 1; }); return o; }, per = {};
    ['Antrean_Email', 'Antrean_WA'].forEach(function (t) { E.db.all(t).forEach(function (x) { if (x.ID_Blast) { var b = per[x.ID_Blast] = per[x.ID_Blast] || { Terkirim: 0, Gagal: 0, Antre: 0, Batal: 0 }; var s = x.Status_Kirim === 'Diproses' ? 'Antre' : x.Status_Kirim; b[s]++; } }); });
    var baris = E.db.all('Antrean_Email').map(function (x) { return { id: x.ID_Antrean, kanal: 'Email', tujuan: x.Email_Tujuan, nama: x.Nama, kejadian: x.Kejadian, status: x.Status_Kirim, waktu: x.Waktu_Kirim || x.Dibuat_Pada, respon: x.Respon }; }).concat(E.db.all('Antrean_WA').map(function (x) { return { id: x.ID_Antrean, kanal: 'WhatsApp', tujuan: x.No_Tujuan, nama: x.Nama, kejadian: x.Kejadian, status: x.Status_Kirim, waktu: x.Waktu_Kirim || x.Dibuat_Pada, respon: x.Respon }; }));
    return { email: G.set('NOTIF_EMAIL_AKTIF') === 'YA', wa: G.set('NOTIF_WA_AKTIF') === 'YA', batch: +G.set('WA_BATCH'), jeda: +G.set('WA_JEDA'), matriks: G.matriks(), stat: { email: st('Antrean_Email'), wa: st('Antrean_WA') }, baris: baris.sort(function (a, b) { return a.waktu < b.waktu ? 1 : -1; }).slice(0, 300), blast: E.db.all('Blast_WA').map(function (b) { return Object.assign({ id: b.ID_Blast, judul: b.Judul, kanal: b.Kanal, total: +b.Total, status: b.Status, waktu: b.Dibuat_Pada }, per[b.ID_Blast] || {}); }).reverse(), token: E.rahasia.status('FONNTE_TOKEN') };
  }
};
G.A['notif.status'] = { fitur: 'notif', mode: 'u', fn: function () { return { kuotaEmail: E.layanan.kuotaEmail(), wa: E.layanan.perangkatWA() }; } };
G.A['notif.simpan'] = {
  fitur: 'notif', tulis: true, fn: function (c, p) {
    if (p.email !== undefined) G.tulisSet('NOTIF_EMAIL_AKTIF', p.email ? 'YA' : 'TIDAK');
    if (p.wa !== undefined) { if (p.wa && !E.rahasia.status('FONNTE_TOKEN').ada) throw G.salah('Isi token Fonnte dulu sebelum menyalakan WhatsApp.'); G.tulisSet('NOTIF_WA_AKTIF', p.wa ? 'YA' : 'TIDAK'); }
    if (p.batch) G.tulisSet('WA_BATCH', Math.min(50, Math.max(5, Math.round(+p.batch)))); if (p.jeda) G.tulisSet('WA_JEDA', Math.min(60, Math.max(3, Math.round(+p.jeda))));
    if (p.matriks) { var o = G.json(G.set('NOTIF_MATRIKS'), {}) || {}; Object.keys(p.matriks).forEach(function (k) { if (!G.KEJADIAN[k]) return; var x = p.matriks[k]; o[k] = { wa: !!x.wa, email: !!x.email, subjek: G.str(x.subjek, 200) || G.KEJADIAN[k].subjek, pesan: G.str(x.pesan, 2000) || G.KEJADIAN[k].pesan }; }); G.tulisSet('NOTIF_MATRIKS', JSON.stringify(o)); }
    G.log(c, 'Ubah', 'Notifikasi', '', '');
  }
};
G.A['notif.uji'] = { fitur: 'notif', mode: 'u', fn: function (c, p) { var wa = p.kanal === 'WA', t = wa ? G.hp(p.tujuan) : G.lower(p.tujuan); if (wa ? !G.hpValid(t) : !G.emailValid(t)) throw G.salah('Tujuan tidak valid.'); var r = E.layanan.kirimLangsung(p.kanal, t, 'Uji SIM-GUGUS 073', 'Pesan uji dari SIM-GUGUS 073 berhasil diterima.\n\n' + G.set('NAMA_GUGUS')); if (!r.ok) throw G.salah('Gagal mengirim: ' + r.pesan); return r; } };
G.A['notif.ulang'] = { fitur: 'notif', tulis: true, fn: function () { var n = 0; ['Antrean_Email', 'Antrean_WA'].forEach(function (t) { E.db.all(t).forEach(function (x) { if (x.Status_Kirim === 'Gagal') { E.db.update(t, x.ID_Antrean, { Status_Kirim: 'Antre', Percobaan: 0 }); n++; } }); }); if (!n) throw G.salah('Tidak ada pesan gagal.'); E.antre(n); return { n: n }; } };

/* ============================================================ PESAN MASSAL */
G.A['blast.kirim'] = {
  fitur: 'notif', tulis: true, fn: function (c, p) {
    var judul = G.str(p.judul, 120), pesan = G.str(p.pesan, 2000), s = p.sasaran || {}; if (judul.length < 4) throw G.salah('Judul wajib diisi.', { judul: 1 }); if (pesan.length < 10) throw G.salah('Isi pesan terlalu pendek.', { pesan: 1 });
    var k = E.db.all('Kontak_CRM').filter(function (x) { return x.Opt_Out !== 'YA' && (!(s.segmen || []).length || s.segmen.indexOf(x.Segmen) > -1) && (!s.tag || String(x.Tag).split(',').map(G.lower).indexOf(G.lower(s.tag)) > -1) && (!(s.ids || []).length || s.ids.indexOf(x.ID_Kontak) > -1); }); if (!k.length) throw G.salah('Tidak ada kontak yang cocok. Sinkronkan kontak dulu.');
    var id = E.id('BLS'), b = { id: id, email: !!p.email, wa: !!p.wa, subjek: judul, pesan: pesan }; if (!b.email && !b.wa) throw G.salah('Pilih minimal satu kanal.');
    var n = G.notif('BLAST', k.map(function (x) { return { nama: x.Nama, email: x.Email, hp: x.No_HP }; }), '', false, b); if (!n) throw G.salah('Tidak ada pesan yang bisa dikirim. Periksa saklar utama kanal dan data kontak.');
    E.db.insert('Blast_WA', [{ ID_Blast: id, Judul: judul, Kanal: [b.wa ? 'WhatsApp' : '', b.email ? 'Email' : ''].filter(Boolean).join(' + '), Pesan: pesan, Sasaran: JSON.stringify(s), Total: n, Status: 'Berjalan', Dibuat_Oleh: c.id, Dibuat_Pada: G.wib().penuh }]); G.log(c, 'Kirim', 'Pesan massal', id, judul + ' — ' + n + ' pesan'); return { n: n };
  }
};
G.A['blast.henti'] = { fitur: 'notif', tulis: true, fn: function (c, p) { var n = 0; ['Antrean_Email', 'Antrean_WA'].forEach(function (t) { E.db.all(t).forEach(function (x) { if (x.ID_Blast === p.id && x.Status_Kirim === 'Antre') { E.db.update(t, x.ID_Antrean, { Status_Kirim: 'Batal' }); n++; } }); }); E.db.update('Blast_WA', p.id, { Status: 'Dihentikan' }); G.log(c, 'Hentikan', 'Pesan massal', p.id, n + ' pesan dibatalkan'); return { n: n }; } };

/* ============================================================ KONTAK (CRM) */
G.A['crm.list'] = {
  fitur: 'notif', cache: true, fn: function () {
    var i = G.kelompok(E.db.all('Interaksi_CRM'), 'ID_Kontak'), n = {}; ['Antrean_WA', 'Antrean_Email'].forEach(function (t) { E.db.all(t).forEach(function (x) { if (x.Status_Kirim === 'Terkirim') { var k = t === 'Antrean_WA' ? G.hp(x.No_Tujuan) : x.Email_Tujuan; n[k] = (n[k] || 0) + 1; } }); });
    return E.db.all('Kontak_CRM').map(function (k) { return { id: k.ID_Kontak, nama: k.Nama, email: k.Email, hp: k.No_HP, segmen: k.Segmen, sumber: k.Sumber, tag: k.Tag, wa: k.Status_WA, optout: k.Opt_Out === 'YA', catatan: k.Catatan, pesan: (n[k.No_HP] || 0) + (n[k.Email] || 0), interaksi: (i[k.ID_Kontak] || []).map(function (x) { return { kanal: x.Kanal, isi: x.Ringkasan, waktu: x.Waktu }; }).reverse().slice(0, 20) }; });
  }
};
/** Gabungkan anggota dan pendaftar ke kontak tanpa menimpa tag, catatan, dan pilihan berhenti berlangganan. */
G.A['crm.sinkron'] = {
  fitur: 'notif', tulis: true, fn: function (c) {
    var ada = {}, baru = [], ubah = 0, w = G.wib().penuh; E.db.all('Kontak_CRM').forEach(function (k) { if (k.Ref_ID) ada[k.Sumber + '|' + k.Ref_ID] = k; });
    var satu = function (sumber, ref, o) { var k = ada[sumber + '|' + ref]; if (!k) { baru.push(Object.assign({ ID_Kontak: E.id('KTK'), Sumber: sumber, Ref_ID: ref, Opt_Out: 'TIDAK', Dibuat_Pada: w, Diperbarui_Pada: w }, o)); return; } if (k.Nama !== o.Nama || k.Email !== o.Email || k.No_HP !== o.No_HP || k.Segmen !== o.Segmen) { if (k.No_HP !== o.No_HP) o.Status_WA = ''; o.Diperbarui_Pada = w; E.db.update('Kontak_CRM', k.ID_Kontak, o); ubah++; } };
    E.db.all('Pengguna').filter(function (u) { return u.Status === 'Aktif'; }).forEach(function (u) { satu('Anggota', u.ID_User, { Nama: u.Nama, Email: u.Email, No_HP: u.No_HP, Segmen: G.ROLE[u.Role] || 'Anggota' }); });
    E.db.all('Pendaftar').filter(function (d) { return !d.ID_User; }).forEach(function (d) { satu('Pendaftar', d.ID_Pendaftar, { Nama: d.Nama, Email: d.Email, No_HP: d.No_HP, Segmen: 'Pendaftar panitia' }); });
    E.db.insert('Kontak_CRM', baru); if (baru.length + ubah) G.log(c, 'Sinkron', 'Kontak', '', baru.length + ' baru, ' + ubah + ' diperbarui'); return { baru: baru.length, ubah: ubah };
  }
};
G.A['crm.simpan'] = {
  fitur: 'notif', tulis: true, fn: function (c, p) {
    var lama = p.id ? E.db.get('Kontak_CRM', p.id) : null, o = { Tag: String(p.tag || '').split(',').map(function (t) { return t.trim(); }).filter(Boolean).join(', '), Catatan: G.str(p.catatan, 500), Opt_Out: p.optout ? 'YA' : 'TIDAK', Diperbarui_Pada: G.wib().penuh };
    if (!lama || !lama.Ref_ID) { o.Nama = G.str(p.nama, 120); o.Email = G.lower(p.email); o.No_HP = G.hp(p.hp); o.Segmen = G.str(p.segmen, 60) || 'Lainnya'; if (o.Nama.length < 2) throw G.salah('Nama wajib diisi.', { nama: 1 }); if (o.Email && !G.emailValid(o.Email)) throw G.salah('Email tidak valid.', { email: 1 }); if (o.No_HP && !G.hpValid(o.No_HP)) throw G.salah('Nomor HP harus diawali 08.', { hp: 1 }); if (!o.Email && !o.No_HP) throw G.salah('Isi email atau nomor HP.', { hp: 1 }); }
    if (lama) { E.db.update('Kontak_CRM', p.id, o); return { id: p.id }; } var id = E.id('KTK'); E.db.insert('Kontak_CRM', [Object.assign({ ID_Kontak: id, Sumber: 'Manual', Ref_ID: '', Dibuat_Pada: G.wib().penuh }, o)]); return { id: id };
  }
};
G.A['crm.hapus'] = { fitur: 'notif', tulis: true, fn: function (c, p) { var k = E.db.get('Kontak_CRM', p.id); if (!k) return; if (k.Ref_ID) throw G.salah('Kontak ini berasal dari data ' + k.Sumber + '. Tandai "Jangan kirimi pesan" bila tidak ingin dihubungi.'); E.db.remove('Kontak_CRM', p.id); } };
G.A['crm.interaksi'] = { fitur: 'notif', tulis: true, fn: function (c, p) { if (!E.db.get('Kontak_CRM', p.id)) throw G.galat('NOT_FOUND', 'Kontak tidak ditemukan.'); if (G.str(p.isi).length < 3) throw G.salah('Tulis ringkasan percakapan.', { isi: 1 }); E.db.insert('Interaksi_CRM', [{ ID_Interaksi: E.id('INT'), ID_Kontak: p.id, Kanal: G.str(p.kanal, 30) || 'Catatan', Ringkasan: G.str(p.isi, 500), Oleh: c.id, Waktu: G.wib().penuh }]); } };
G.A['crm.cekWA'] = {
  fitur: 'notif', tulis: true, pra: function () { var d = E.db.all('Kontak_CRM').filter(function (k) { return k.No_HP && !k.Status_WA; }).slice(0, 50); if (!d.length) throw G.salah('Semua nomor sudah diperiksa.'); return { ids: d.map(function (k) { return k.ID_Kontak; }), hasil: E.layanan.cekWA(d.map(function (k) { return G.hp62(k.No_HP); })) }; },
  fn: function (c, p) { var h = p._pra.hasil, n = 0; p._pra.ids.forEach(function (id) { var k = E.db.get('Kontak_CRM', id), s = k && h[G.hp62(k.No_HP)]; if (s) { E.db.update('Kontak_CRM', id, { Status_WA: s }); n++; } }); return { n: n, sisa: E.db.all('Kontak_CRM').filter(function (k) { return k.No_HP && !k.Status_WA; }).length }; }
};

/* ============================================================ MIGRASI DARI SPREADSHEET LAMA
 * Sumber hanya dibaca. Kolom dicocokkan lewat nama kepala. Aman diulang: baris yang sudah ada tidak digandakan
 * dan hanya kolom kosong yang diisi, sehingga keputusan baru di aplikasi ini tidak tertimpa.
 */
G.MIGRASI = {
  Sekolah: { kunci: ['NPSN'] }, Pengguna: { kunci: ['Email'] }, Program_Kerja: { kunci: ['ID_Program', 'Tahun_Ajaran|Nama_Kegiatan'] }, Kegiatan: { kunci: ['ID_Kegiatan', 'Tanggal|Judul'] }, Presensi_Log: { kunci: ['ID_Kegiatan|ID_User'] },
  Arsip_Dokumen: { kunci: ['Nomor_Surat', 'ID_Dokumen'] }, Kas_Keuangan: { kunci: ['ID_Kas', 'Tanggal|Uraian|Nominal'] }, Bank_Materi: { kunci: ['ID_Materi', 'Judul|Penulis'] }, Galeri_Berita: { kunci: ['ID_Konten', 'Tanggal|Judul'] }
};
G.PREFIX = { Pengguna: 'USR', Program_Kerja: 'PRG', Kegiatan: 'KGT', Presensi_Log: 'PRS', Arsip_Dokumen: 'DOK', Kas_Keuangan: 'KAS', Bank_Materi: 'MTR', Galeri_Berita: 'GLR' };
G.normKolom = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ''); };
G.ALIAS = { nama: ['namalengkap', 'namaguru'], email: ['alamatemail', 'surel'], nohp: ['nowa', 'nohp', 'telepon', 'hp', 'nomorhp', 'whatsapp'], nipnuptk: ['nip', 'nuptk'], namasekolah: ['sekolah', 'nama'], kepalasekolah: ['namakepalasekolah', 'kepsek'], jumlahguru: ['guru'], nomorsurat: ['nomor', 'nosurat'], uraian: ['keterangan'], nominal: ['jumlah', 'rupiah'], judul: ['namakegiatan', 'kegiatan', 'perihal'], jammulai: ['mulai'], jamselesai: ['selesai'], lokasi: ['tempat'] };
G.kunciBaris = function (t, o) { var ks = G.MIGRASI[t].kunci; for (var i = 0; i < ks.length; i++) { var v = ks[i].split('|').map(function (k) { return G.lower(o[k]); }); if (v.every(Boolean)) return ks[i] + ':' + v.join('|'); } return ''; };
G.rencanaMigrasi = function (sumber, tulis, maksAkun) {
  var hasil = [], pin = [];
  Object.keys(G.MIGRASI).forEach(function (t) {
    var tab = Object.keys(sumber).filter(function (n) { return G.normKolom(n) === G.normKolom(t); })[0]; if (!tab) { hasil.push({ tabel: t, ada: false }); return; }
    var kol = G.SCHEMA[t].cols, pk = G.SCHEMA[t].pk, peta = {}, r = { tabel: t, ada: true, total: sumber[tab].length, tambah: 0, lengkapi: 0, lewat: 0, contoh: '' }, indeks = {}, lihat = {}, baru = [];
    var kepala = sumber[tab][0] ? Object.keys(sumber[tab][0]) : [];
    kol.forEach(function (k) { var n = G.normKolom(k), c = kepala.filter(function (h) { return G.normKolom(h) === n; })[0] || kepala.filter(function (h) { return (G.ALIAS[n] || []).indexOf(G.normKolom(h)) > -1; })[0]; if (c) peta[k] = c; });
    G.MIGRASI[t].kunci.forEach(function (kk) { E.db.all(t).forEach(function (o) { var v = kk.split('|').map(function (k) { return G.lower(o[k]); }); if (v.every(Boolean)) indeks[kk + ':' + v.join('|')] = o; }); });
    sumber[tab].forEach(function (s) {
      var o = {}; Object.keys(peta).forEach(function (k) { o[k] = G.SCHEMA[t].num[k] ? Number(s[peta[k]]) || 0 : G.str(s[peta[k]], 20000); }); if (o.Email !== undefined && t === 'Pengguna') o.Email = G.lower(o.Email); if (o.No_HP) o.No_HP = G.hp(o.No_HP);
      ['PIN_Hash', 'PIN_Salt', 'Token_QR', 'Terkunci_Sampai', 'Gagal_Login', 'Wajib_Ganti_PIN'].forEach(function (k) { delete o[k]; });
      var k = G.kunciBaris(t, o); if (!k || lihat[k]) { r.lewat++; r.contoh = r.contoh || 'ada baris tanpa kunci atau ganda'; return; } lihat[k] = 1;
      var lama = indeks[k];
      if (lama) { var isi = {}; Object.keys(o).forEach(function (x) { if (x !== pk && (lama[x] === '' || lama[x] === undefined) && o[x] !== '') isi[x] = o[x]; }); if (Object.keys(isi).length) { r.lengkapi++; if (tulis) E.db.update(t, lama[pk], isi); } else r.lewat++; return; }
      if (t === 'Pengguna') { o.Role = G.bacaRole(o.Role) || 'ANGGOTA'; if (o.Role === 'PENGURUS' && G.JABATAN.PENGURUS.indexOf(o.Jabatan_Gugus) === -1) o.Role = 'ANGGOTA'; if (!G.emailValid(o.Email)) { r.lewat++; r.contoh = 'email tidak valid: ' + o.Email; return; } if (tulis && pin.length >= maksAkun) { r.sisa = (r.sisa || 0) + 1; return; } }
      if (t === 'Kas_Keuangan') { o.Status_Verifikasi = o.Status_Verifikasi || 'Menunggu'; } if (t === 'Arsip_Dokumen') o.Status = o.Status || 'Terbit'; if (t === 'Kegiatan') { o.Status_Kegiatan = o.Status_Kegiatan || 'Terjadwal'; } if (t === 'Sekolah') o.Status_Aktif = o.Status_Aktif || 'Aktif';
      r.tambah++; if (!tulis) return; if (pk !== 'NPSN' && !o[pk]) o[pk] = E.id(G.PREFIX[t]);
      if (t === 'Pengguna') { var p = G.pinAcak(), id = o.ID_User; o = G.akunBaru(o, p); if (id) o.ID_User = id; o.Status = o.Status || 'Aktif'; pin.push({ id: o.ID_User, nama: o.Nama, email: o.Email, hp: o.No_HP, pin: p }); }
      if (t === 'Kegiatan' && !o.Token_Presensi) o.Token_Presensi = E.acak(6, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'); if (t === 'Arsip_Dokumen' && !o.Kode_Verifikasi) o.Kode_Verifikasi = E.acak(10, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789');
      baru.push(o); indeks[k] = o;
    });
    if (tulis) E.db.insert(t, baru); r.kolom = Object.keys(peta).length; hasil.push(r);
  });
  return { hasil: hasil, pin: pin };
};
G.A['migrasi.pindai'] = { fn: function (c, p) { if (c.kp !== 'KETUA') throw G.galat('FORBIDDEN', 'Migrasi hanya bisa dilakukan Ketua.'); return G.rencanaMigrasi(E.layanan.sumberMigrasi(p.sumber), false, 0); } };
G.A['migrasi.jalankan'] = { tulis: true, sekali: true, pra: function (c, p) { if (c.kp !== 'KETUA') throw G.galat('FORBIDDEN', 'Migrasi hanya bisa dilakukan Ketua.'); return E.layanan.sumberMigrasi(p.sumber); }, fn: function (c, p) { var r = G.rencanaMigrasi(p._pra, true, 40); G.log(c, 'Migrasi', 'Database', '', r.hasil.filter(function (x) { return x.ada; }).map(function (x) { return x.tabel + ' +' + x.tambah; }).join(', ')); return r; } };
