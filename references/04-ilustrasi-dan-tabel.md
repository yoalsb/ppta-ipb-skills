# Referensi 04: Ilustrasi, Tabel Terbuka, Gambar, Grafik, Foto, Peta, Video, dan Perujukan (Bab VI & Suplemen 2, 5, 6)

## 1. Pedoman Umum & Penempatan Ilustrasi (Bab VI §6.1 PDF)
- Digunakan hanya bila data tidak cukup dijelaskan dalam satu kalimat sederhana; harus **berdiri sendiri** (*self-explanatory*) dan bebas *cherry-picking data*.
- Gaya seragam di seluruh naskah (tata letak, tipografi, warna). Perhatikan izin hak cipta bila mereproduksi dari sumber lain.
- **Penempatan:** Sedekat-dekatnya **setelah** paragraf yang merujuk; diletakkan **tengah horizontal**; judul & ilustrasi berada pada **halaman yang sama**; tidak meninggalkan ruang kosong setelah ilustrasi (harus diikuti paragraf); boleh halaman **lanskap** jika lebar.

## 2. Tabel Terbuka 3-Garis (Bab VI §6.2, Tabel 29 PDF, & Suplemen 5)
- **5 Bagian Utama:** (1) Nomor & judul tabel, (2) Judul kolom pertama (paling kiri), (3) Judul kolom (+ subjudul kolom bila ada), (4) Area informasi (judul baris + subjudul baris menjorok), (5) Catatan kaki tabel.
- **Garis (Border):** **Tabel terbuka TANPA garis vertikal** (`left=none`, `right=none`, `insideV=none`). Hanya **3 garis horizontal utama**: (a) garis atas tabel, (b) garis bawah baris judul kolom, (c) garis dasar tabel (garis bantu horizontal seperlunya saja untuk sub-header/total). OOXML: `val="single" sz="4" color="000000"`.
- **Nomor & Judul Tabel:** Di **atas** tabel, angka Arab **tanpa titik** (`Tabel 1` atau `Tabel 2.1`), diikuti **2 ketukan (2 spasi)** sebelum huruf pertama judul, *Sentence case*, frasa ringkas **tanpa tanda titik akhir**, rata tengah; jika >1 baris pakai *hanging indent* sejajar huruf pertama judul. Jarak dari teks atas **2 spasi (`before="480"`)**, jarak ke garis atas tabel **3 pt (`after="60"`)**.
- **Isi & Tabel Lintas Halaman:** Font isi **TNR 11 pt** (atau 10-12 pt), spasi 1,0, padding atas & bawah sel **3 pt (`60` twips)**, kolom pertama rata kiri; hindari judul kolom berupa lambang tunggal saja (*"Jumlah"* bukan *"n"*). Wajib **`<w:tblHeader/>`** (judul kolom berulang) & **`<w:cantSplit/>`** pada tiap baris bila lintas halaman. Format pendek-lebar lebih disukai; tabel terlalu kompleks dipindah ke lampiran/suplemen.
- **Catatan Kaki Tabel:** Penanda superskrip huruf kecil urut abjad (`a, b, c`) di bawah garis dasar; **baris Sumber ditulis paling awal** (`a Sumber: ...`); tiap catatan kaki diakhiri titik; font **TNR 10 pt** (atau Arial 9 pt); jarak 3 pt dari garis dasar tabel dan 2 spasi ke teks bawahnya.

## 3. Gambar: Grafik, Foto, Peta, dan Abstrak Grafis (Bab VI §6.3 & Suplemen 6)
- **Judul Gambar:** Di **bawah** gambar, rata **tengah**, singkat, mandiri, informatif (termasuk ulangan/uji statistik bila relevan), diawali huruf kapital, **tanpa titik akhir** kecuali ada keterangan tambahan. Nomor gambar tanpa titik diikuti **2 ketukan**; baris kedua lurus di bawah huruf pertama judul. Hindari memulai judul dengan *"Grafik..."* atau *"Peta..."* serta hindari mengulang label sumbu.
- **Grafik & Diagram (§6.3.1):**
  - **Data-ink ratio tinggi:** Tanpa efek 3D dan tanpa *gridline* berlebihan.
  - **Warna:** Kontras, **kurang dari 5 warna**, konsisten, **ramah buta warna** (*ColorBrewer / ColorOracle*).
  - Font & angka proporsional, konsisten di semua grafik, tidak tumpang tindih; sertakan **error bar** untuk data berulang serta **asterisk/penanda signifikansi**.
  - Pemilihan jenis grafik: hindari *pie chart* jika >5 kategori (ganti *bar chart*/tabel); banyak kategori batang pakai *lollipop/Cleveland plot*; ≥3 distribusi pakai *violin/boxplot*.
- **Foto (§6.3.2):**
  - Karya asli penulis; **dilarang manipulasi yang mengubah representasi data** (modifikasi warna minor hanya boleh konsisten di semua foto & dijelaskan pada Metode).
  - Format **TIFF atau EPS** disarankan dibanding JPEG; resolusi cetak minimal **300 ppi (DPI)** (pada lebar cetak 14 cm ≈ ≥1654 px).
  - Wajib **skala fisik atau garis skala (`⎯`) digital** untuk objek mikroskopis/lapangan guna **menghindari pernyataan perbesaran numerik** (mis. `500×`).
  - Subjek manusia wajib disertai persetujuan / *ethical clearance*.
  - **3 Redaksi Resmi Izin Reproduksi (setelah judul gambar):**
    1. Reproduksi utuh: *"Gambar direproduksi dari XXX (tahun) dengan seizin penerbit YYY."*
    2. Gambar ulang: *"Digambar ulang dari XXX (tahun) dengan seizin penerbit YYY."*
    3. Modifikasi: *"Dimodifikasi (diadaptasi) dari XXX (tahun) dengan seizin penerbit YYY."*
- **Peta (§6.3.3):**
  - **7 Komponen Wajib:** (1) Judul peta, (2) Koordinat geografis, (3) Legenda, (4) **Skala (WAJIB skala garis)**, (5) Arah mata angin, (6) Sumber/pembuat peta, (7) Tahun pembuatan.
  - Data tematik dapat memakai *choropleth map* atau *bubble map*.
- **Abstrak Grafis / Ringkasan Visual (§6.3.4):**
  - 1 halaman penuh, ≥300 DPI, judul di **bawah gambar** maks. **6 kata inti** (di luar kata depan/sambung), bilingual, fokus 1 pesan kunci, hierarki visual jelas, *self-explanatory*, wajib deklarasi AI bila memakai AI.

## 4. Video (Bab VI §6.4 PDF)
- Cantumkan **beberapa cuplikan representatif sebagai gambar** di dalam naskah disertai **tautan permanen video**.
- Syarat: visual jernih/stabil/resolusi tinggi, audio bebas derau (*noise*), singkat & fokus, boleh ada skala, wajib anotasi/narasi/*on-screen text*, memiliki 1 tujuan spesifik.

## 5. Perujukan Ilustrasi dalam Teks (Bab VI §6.5 PDF)
- Setiap ilustrasi wajib dirujuk **minimal 1 kali** di paragraf **sebelum** ilustrasi muncul.
- Kata **`Tabel`** dan **`Gambar`** (serta **`Lampiran`**) diawali **huruf kapital** bila diikuti nomor (`Gambar 5`, `Tabel 3`), urut sesuai kemunculan.
- **Dilarang memakai perujukan kosong** seperti *"Hasilnya dapat dilihat pada Tabel 3"* atau *"Hasilnya disajikan pada Tabel 3"*; gunakan pernyataan bermakna: *"Pada Tabel 3 ditunjukkan bahwa sampel kacang hijau lebih banyak memancarkan spektrum biru daripada sampel kacang tanah."*

## 6. Standar Grafis Desain Teknik (Suplemen 2)
- Tugas akhir kategori Desain Teknik mengacu *Modul Standar Penyajian Gambar Arsitektur PUPR (2021)* dengan **12 standar grafis wajib**: identitas (kop gambar), judul & skala, orientasi gambar, ketebalan garis, jenis grafis, leader, garis potong, garis dimensi, teks, dimensi, legenda, dan ukuran kertas.
