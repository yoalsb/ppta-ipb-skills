# Referensi 02: Tata Letak, Margin Bolak-Balik, Penomoran, Watermark, Sampul, dan Tipografi OOXML (Suplemen 1)

## 1. Spesifikasi Kertas, Margin, dan Pencetakan Bolak-Balik
| Parameter | Aturan Resmi PPTA 2026 | Nilai Teknis OOXML (`.docx`) |
|---|---|---|
| Ukuran Kertas | **A4** (`21,0 × 29,7 cm`), HVS 80 gram putih | `w:pgSz w="11906" h="16838"` (toleransi ±0,35 cm) |
| Halaman Lebar (Tabel/Peta/Diagram) | Boleh **Landscape**; judul diletakkan di sisi jilid | `w:pgSz w="16838" h="11906" orient="landscape"` |
| Margin Dalam (*Inside* / Kiri) | **4 cm** | `left="2268"` twips (atau `left="1701" gutter="567"` pada TA Berkelompok) |
| Margin Luar (*Outside* / Kanan), Atas, Bawah | **3 cm** | `right="1701" top="1701" bottom="1701"` |
| Area Cetak Efektif (*Printable Width*) | **14,0 cm** | **`7937` twips** |
| Mode Bolak-Balik & Mirror Header | **Wajib aktif** (halaman gasal rata kanan, genap rata kiri) | `<w:mirrorMargins/>` & `<w:evenAndOddHeaders/>` di `word/settings.xml` |
| Jarak Nomor Halaman dari Tepi | **3 cm** dari tepi samping, **2 cm** dari tepi atas | Pedoman: `header="1134"` twips (`.dotx` resmi: `720`) |
| Halaman Berhadapan Wajib | **Tim Penguji = halaman genap (`evenPage`)**; **Lembar Pengesahan = halaman gasal (`oddPage`)** | `<w:sectPr><w:type w:val="oddPage"/>` |

## 2. Penomoran Halaman
- **Sampul, Halaman Judul, Pernyataan & Hak Cipta:** Nomor halaman tidak ditampilkan (`titlePg` / header kosong).
- **Bagian Awal (`Sorotan` s.d. `Daftar Lampiran`):** Angka **Romawi kecil** (`i, ii, iii, ...`), pojok kanan atas (gasal) / pojok kiri atas (genap), `<w:pgNumType w:fmt="lowerRoman" w:start="1"/>`.
- **Bagian Utama & Akhir (`Bab I` s.d. `Riwayat Hidup`):** Angka **Arab** (`1, 2, 3, ...`), mulai dari `1` pada halaman pertama Bab I (`<w:pgNumType w:start="1"/>`). Halaman awal bab baru memakai `titlePg` agar nomor tidak menabrak judul bab.

## 3. Kebijakan Digital-First, Watermark IPB, & Warna Sampul Fisik
- **Submisi Digital (Repositori IPB):** Sampul berwarna **putih polos**, disematkan **Watermark / Penanda Hak Cipta Resmi IPB** di **sisi kiri setiap lembar** dengan **opacity 50%** (`https://ipb.link/pengesahan-tugasakhir`).
- **Pencetakan Fisik (jika diminta pembimbing/penguji):** Karton tebal berlaminasi sesuai warna fakultas/sekolah/strata + sisipkan Halaman Judul (sampul dalam) di kertas HVS putih.
- **Penulisan Sampul:** Diameter logo IPB **2,5 cm**. Nama fakultas/sekolah ditulis tanpa singkatan dalam kurung (mis. `SEKOLAH SAINS DATA, MATEMATIKA, DAN INFORMATIKA`, bukan disertai `(SSMI)`). Departemen bersifat opsional bagi sekolah yang langsung membawahi prodi.

| Kode | Fakultas / Sekolah / Strata | Warna Sampul 2026 | Jilid |
|---|---|---|---|
| `FAPERTA` | Fakultas Pertanian | Hijau | Soft Cover |
| `SKHB` | Sekolah Kedokteran Hewan dan Biomedis | Ungu | Soft Cover |
| `FPIK` | Fakultas Perikanan dan Ilmu Kelautan | Biru | Soft Cover |
| `FAPET` | Fakultas Peternakan | Cokelat | Soft Cover |
| `FAHUTAN` | Fakultas Kehutanan dan Lingkungan | Abu-abu | Soft Cover |
| `FTT` | Fakultas Teknologi Pertanian / Teknik | Merah | Soft Cover |
| `FMIPA` | Fakultas Matematika dan Ilmu Pengetahuan Alam | Putih | Soft Cover |
| `FEM` | Fakultas Ekonomi dan Manajemen | Jingga | Soft Cover |
| `FISEMA` | Fakultas Ilmu Sosial, Ekologi Manusia, dan Humaniora | Hijau Toska | Soft Cover |
| `FKGIZ` | Fakultas Kedokteran dan Gizi | Sage | Soft Cover |
| `SSMI` | Sekolah Sains Data, Matematika, dan Informatika | Terakota | Soft Cover |
| `SB` | Sekolah Bisnis | Marun | Soft Cover |
| `SV` | Sekolah Vokasi / Sarjana Terapan | Magenta | Soft Cover |
| `SPS_M` | Sekolah Pascasarjana: Magister & Magister Terapan (S2) | Merah Tua | **Hard Cover** |
| `SPS_D` | Sekolah Pascasarjana: Doktor & Doktor Terapan (S3) | Hitam | **Hard Cover** |

## 4. Tipografi, Spasi, Indentasi, dan Hirarki Judul 3 Tingkat
| Elemen | Font | Ukuran | Gaya & Warna |
|---|---|---|---|
| Badan Teks Utama | Times New Roman | **12 pt** (`sz="24"`) | Hitam `#000000`, reguler |
| Judul Bab / Bagian Utama / Sampul | Times New Roman | **14 pt** (`sz="28"`) | Hitam, **Bold**, KAPITAL |
| Keluaran Komputer / Kode | Courier New | **11 pt** (`sz="22"`) | Hitam, monospace |
| Persamaan Matematika | Cambria Math | **12 pt** | Hitam |
| Isi Tabel | Times New Roman | **11 pt** (10-12 pt) | Hitam |
| Catatan Kaki Tabel | Times New Roman (atau Arial 9 pt) | **10 pt** (`sz="20"`) | Hitam |

- **Spasi & Paragraf:** Naskah final **1,0 spasi** (`line="240" lineRule="auto" before="0" after="0"`), draft bimbingan opsional 1,5 atau 2,0 spasi. Rata kiri-kanan (**Justify** / `jc="both"`). Indentasi baris pertama **1,0 cm (`firstLine="567"`)**. Paragraf bertingkat menjorok **+0,5 cm (`+283` twips)** per tingkat.
- **Hirarki Judul (Maksimum 3 Tingkat; dilarang `1.1.1.1`):**
  1. **Level 1 (Bab & Bagian Utama):** Angka Romawi **tanpa kata `BAB` dan tanpa titik** (`I PENDAHULUAN`, `DAFTAR PUSTAKA`), KAPITAL, **14 pt Bold**, tengah (`center`), jarak atas `0`, jarak bawah **2 spasi (`after="480"`)**, wajib **halaman baru** (`pageBreakBefore`), `keepNext` & `keepLines` aktif.
  2. **Level 2 (Subbab):** Angka Arab **tanpa titik akhir** (`1.1 Latar Belakang`), *Title Case* (kecuali 14 kata tugas di posisi non-awal), **12 pt Bold**, rata kiri (*hanging* sejajar teks), atas **2 spasi (`before="480"`)**, bawah **1 spasi (`after="240"`)**, `keepNext` & `keepLines` aktif.
  3. **Level 3 (Sub-subbab):** Angka Arab **tanpa titik akhir** (`3.3.1 Persiapan Sampel`), *Title Case*, **12 pt TIDAK Bold**, rata kiri (`left="851" hanging="567"`), atas **1,5 spasi (`before="360"`)**, bawah **1 spasi (`after="240"`)**.
- **Rincian di Bawah 3 Tingkat:** Dalam subbab: `a, b, c` lalu `1), 2), 3)`. Dalam sub-subbab: `a), b), c)` lalu `(1), (2), (3)`.
- **Tajuk Identitas Sorotan / Abstrak / Ringkasan:** `NAMA MAHASISWA. Judul Tugas Akhir. Dibimbing oleh NAMA PEMBIMBING 1 dan NAMA PEMBIMBING 2.` (EN: `STUDENT NAME. Title. Supervised by ...`; versi bahasa asing dicetak **italic**).
