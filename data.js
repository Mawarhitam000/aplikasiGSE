// File ini berisi semua data statis untuk aplikasi.
// Memisahkan data dari logika membuat kode lebih rapi dan mudah dikelola.

const icons = {
  P3K: `<svg class="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="12" r="10" stroke-width="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 8v8m-4-4h8" /></svg>`,
  FireProtection: `<svg class="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>`,
  RuangTenan: `<svg class="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l-1-1m6-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
  Elektrikal: `<svg class="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>`,
  ProsedurKerja: `<svg class="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`,
  PetugasPengolahan: `<svg class="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
};

const dataMotorized = {
  P3K: ["Terdapat Kotak P3K & Telah Dilakukan Pengecekan Berkala"],
  FireProtection : [
    "Jenis APAR Yang Digunakan Sesuai Standar",
    "Terdapat Informasi Jumlah APAR",
    "Selalu Dilakukan Pengecekan Kondisi APAR",
    "Penempatan APAR Mudah Terlihat, Dijangkau & Tinggi Peletakan Tidak Lebih Dari 1,25 CM",
    "Terdapat Petunjuk / Tata Cara Penggunaan APAR",
    "Terdapat Pelatihan Cegah Bahaya Kebakaran",
    "Terdapat Smoke / Head Detecktor",
    "Terdapat Smoke / Head Detecktor Sesuai Dengan Kebutuhan",
    "Kondisi Smoke / Head Detecktor Berfungsi Dengan Baik",
    "Letak Smoke / Head Detecktor Sesuai Dengan Kebutuhan",
    "Fasilitas Fire Protection Terkoneksi Dengan Sistem",
    "Penempatan Bahan Yang Mudah Terbakar Sesuai Dengan Prosedur",
    "Penggunaan Alat Masak / Pemanas (Tidak Menggunakan Kompor Gas)"
  ],
  RuangTenan: [
    "Dapur Dalam Keadaan Rapih & Bersih",
    "Penempatan Peralatan Makan & Minum Dalam Kondisi Baik & Sudah Disterilisasi",
    "Keberadaan Ducting / Exhaust Fan",
    "Keberadaan Manhole Plafon",
    "Dilaksanakan Pembasmian Hama & Serangga",
    "Tersedia Tempat Sampah (Basah & Kering)",
    "Tersedia Grease Trap & Berfungsi Baik",
    "Terdapat istalasi Pipa Air Bersih",
    "Terdapat Istalasi Pipa Air Kotor",
    "Instalasi Air Dalam Keadaan Tidak Tersumbat"
  ],
  Elektrikal: [
    "Tersedia Pembatas & KWH Meter Yaitu MCB 1 Phase & MCB 3 Phase",
    "Tersedia Panel Penghubung Bagi PHB",
    "Menggunakan Kabel Bonding Pada PHB",
    "Menggunakan Istalasi Jenis Kabel NYY Warna Hitam",
    "Kabel Stop Kontak Jenis NYY 3 x 2,5mm2 (Max 2200 W)",
    "Kabel Lighting Jenis NYY 3 x 1,5mm2 (Max 1000 W)",
    "Stop Kontak Hanya Diperbolehkan Satu Alat / Beban Besar (3 Phase)",
    "Stop Kontak Deret Max 4 Lobang Untuk Daya Ringan (SNI) Menggunakan Kabel NYY 3 x 2,5mm2 (Max 2200 W)",
    "Kerapihan, Keamanan Instalasi & Peralatan Listrik Lainnya. Penggunaan Pipa PVC & Untuk Sambungan Kabel Menggunakan T.Dos Dalam Instalasi",
    "Menggunakan MCB & ELCB Setara Dengan Merk Schneider Baik MCB & ELCB Sesuai Dengan Daya Yang Dibutuhkan",
    "Kabel Toovor / Kabel Fedeer Disesuaikan Dengan Kebutuhan",
    "Jenis Kabel NYY Setara Dengan Merk Supreme Menggunakan Kabel Grounding Untuk Instalasi Listrik",
    "Penempatan Penel Yang Mudah Dijangkau & Tidak Terhalang Oleh Benda Apapun",
    "Panel Distribusi Dijauhkan Dari Alat-Alat Panas / Pemanas"
  ],
  ProsedurKerja: [
    "Memastikan Ketersediaan SOP (SOP Opening, SOP Closing & SOP Tanggap Darurat",
    "Terdapat Penyesuaian Jam Operasional",
    "Terdapat Kesesuaian Jumlah Shift karyawan",
    "Petugas Dapur Tidak Dalam Menderita Sakit (Virus, Infeksi Kulit, Luka, Flu, Iritasi & Diare)",
    "Memiliki Identitas Petugas / Pekerja",
    "Tercantum Emergency Call Number Ketika Terjadi Keadaan Darurat"
  ],
  PetugasPengolahan: [
    "Sehat & Bebas Dari Penyakit Menular",
    "Menggunakan APD (Celemek, Masker, & Hairnet / Penutup Rambut",
    "Berkuku Pendek, Bersih & Tidak Memakai Pewarna Kuku",
    "Selalu Mencuci Tangan Dengan Sabun & Air Mengalir Secara Berkala Sebelum Mengolah Pangan",
    "Tidak Menggunakan Perhiasan & Aksesoris Lain (Cincin, Gelang, Bros, & Lain-lain) Ketika Mengolah Pangan",
    "Mengambil Pangan Matang Menggunakan Sarung Tangan / Alat Bantu (Contoh Sendok, Penjapit Makanan)",
    "Jika Terluka Maka Luka Ditutup Dengan Perban / Sejenisnya & Ditutup Penutup Tahan Air & Kondisi Bersih",
    "Tidak Merokok Pada Saat Menangani Pangan"
  ]
};

const dataNonMotorized = {
  P3K: ["Terdapat Kotak P3K & Telah Dilakukan Pengecekan Berkala"],
  FireProtection : [
    "Jenis APAR Yang Digunakan Sesuai Standar",
    "Terdapat Informasi Jumlah APAR",
    "Selalu Dilakukan Pengecekan Kondisi APAR",
    "Penempatan APAR Mudah Terlihat, Dijangkau & Tinggi Peletakan Tidak Lebih Dari 1,25 CM",
    "Terdapat Petunjuk / Tata Cara Penggunaan APAR",
    "Terdapat Pelatihan Cegah Bahaya Kebakaran",
    "Terdapat Smoke / Head Detecktor",
    "Terdapat Smoke / Head Detecktor Sesuai Dengan Kebutuhan",
    "Kondisi Smoke / Head Detecktor Berfungsi Dengan Baik",
    "Letak Smoke / Head Detecktor Sesuai Dengan Kebutuhan",
    "Fasilitas Fire Protection Terkoneksi Dengan Sistem",
    "Penempatan Bahan Yang Mudah Terbakar Sesuai Dengan Prosedur",
    "Penggunaan Alat Masak / Pemanas (Tidak Menggunakan Kompor Gas)"
  ],
  Elektrikal: [
    "Tersedia Pembatas & KWH Meter Yaitu MCB 1 Phase & MCB 3 Phase",
    "Tersedia Panel Penghubung Bagi PHB",
    "Menggunakan Kabel Bonding Pada PHB",
    "Menggunakan Istalasi Jenis Kabel NYY Warna Hitam",
    "Kabel Stop Kontak Jenis NYY 3 x 2,5mm2 (Max 2200 W)",
    "Kabel Lighting Jenis NYY 3 x 1,5mm2 (Max 1000 W)",
    "Stop Kontak Hanya Diperbolehkan Satu Alat / Beban Besar (3 Phase)",
    "Stop Kontak Deret Max 4 Lobang Untuk Daya Ringan (SNI) Menggunakan Kabel NYY 3 x 2,5mm2 (Max 2200 W)",
    "Kerapihan, Keamanan Instalasi & Peralatan Listrik Lainnya. Penggunaan Pipa PVC & Untuk Sambungan Kabel Menggunakan T.Dos Dalam Instalasi",
    "Menggunakan MCB & ELCB Setara Dengan Merk Schneider Baik MCB & ELCB Sesuai Dengan Daya Yang Dibutuhkan",
    "Kabel Toovor / Kabel Fedeer Disesuaikan Dengan Kebutuhan",
    "Jenis Kabel NYY Setara Dengan Merk Supreme Menggunakan Kabel Grounding Untuk Instalasi Listrik",
    "Penempatan Penel Yang Mudah Dijangkau & Tidak Terhalang Oleh Benda Apapun",
    "Panel Distribusi Dijauhkan Dari Alat-Alat Panas / Pemanas"
  ],
  ProsedurKerja: [
    "Memastikan Ketersediaan SOP (SOP Opening, SOP Closing & SOP Tanggap Darurat",
    "Terdapat Penyesuaian Jam Operasional",
    "Terdapat Kesesuaian Jumlah Shift karyawan",
    "Petugas Dapur Tidak Dalam Menderita Sakit (Virus, Infeksi Kulit, Luka, Flu, Iritasi & Diare)",
    "Memiliki Identitas Petugas / Pekerja",
    "Tercantum Emergency Call Number Ketika Terjadi Keadaan Darurat"
  ]
};
