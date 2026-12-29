# PPTA IPB 2026 Agent Skill

Agent Skill terbuka untuk membantu penyusunan, pemeriksaan kepatuhan, pemformatan, dan pengembangan perangkat lunak berbasis **Pedoman Penyajian Tugas Akhir (PPTA) Institut Pertanian Bogor 2026**.

Seluruh aturan dalam repositori ini diringkas secara terstruktur dari **Peraturan Rektor IPB Nomor 48 Tahun 2025** (ditetapkan 15 Desember 2025, mencabut PPKI Edisi IV 2019, berlaku wajib paling lambat Semester Ganjil Tahun Akademik 2026/2027), buku resmi *Pedoman Penyajian Tugas Akhir Institut Pertanian Bogor* (Cetakan 1, Januari 2026, QRCBN `62-2677-7420-151`), seluruh **Suplemen 1-9 (Bahasa Indonesia & English)**, **18 templat resmi `.dotx`**, serta verifikasi silang **CSL IPB (`ipb.csl` dan `ipb_en.csl`)**.

---

## Kompatibilitas Agen AI

Repositori ini menggunakan standar terbuka **Agent Skills** (`SKILL.md` + `references/` dengan prinsip *progressive disclosure*), sehingga dapat dipasang dan digunakan secara langsung pada berbagai agen AI modern:

- Google Antigravity
- Claude Code
- Cursor
- OpenAI Codex CLI
- Gemini CLI
- Windsurf dan agen lain yang mendukung format `SKILL.md`

---

## Cara Pemasangan

### 1. Menggunakan CLI (`npx skills`)

```bash
npx skills add ultra-dot/ppta-ipb-skills
```

### 2. Pemasangan Manual (Global atau Proyek)

Klon repositori ke direktori skill agen AI yang digunakan:

| Agen AI | Lokasi Global | Lokasi Proyek (Workspace) |
|---|---|---|
| **Google Antigravity** | `~/.gemini/config/skills/ppta-ipb-2026` | `.agents/skills/ppta-ipb-2026` |
| **Claude Code** | `~/.claude/skills/ppta-ipb-2026` | `.claude/skills/ppta-ipb-2026` |
| **Cursor** | `~/.cursor/skills/ppta-ipb-2026` | `.agents/skills/ppta-ipb-2026` |
| **OpenAI Codex CLI** | `~/.codex/skills/ppta-ipb-2026` | `.agents/skills/ppta-ipb-2026` |
| **Gemini CLI** | `~/.gemini/skills/ppta-ipb-2026` | `.agents/skills/ppta-ipb-2026` |

Contoh perintah klon untuk Google Antigravity (Windows PowerShell):

```powershell
git clone https://github.com/ultra-dot/ppta-ipb-skills.git "$HOME\.gemini\config\skills\ppta-ipb-2026"
```

Contoh perintah klon untuk macOS / Linux (Claude Code atau Antigravity):

```bash
git clone https://github.com/ultra-dot/ppta-ipb-skills.git ~/.gemini/config/skills/ppta-ipb-2026
```

---

## Struktur dan Arsitektur Hemat Konteks (*Progressive Disclosure*)

Skill ini dipecah menjadi satu berkas ringkasan inti dan lima berkas referensi tematik agar agen AI hanya memuat bagian aturan yang benar-benar diperlukan pada suatu tugas:

```text
ppta-ipb-skills/
├── SKILL.md                               # Ringkasan inti PPTA 2026 & tabel routing referensi
├── references/
│   ├── 01-jenis-ta-dan-etika.md           # Bab I-III & Suplemen 1-3 (8 jenis TA, TA Kelompok, Etika, AI, TKT)
│   ├── 02-tata-letak-dan-ooxml.md         # Suplemen 1 teknis (A4, margin mirror, OOXML, sampul, 3 tingkat judul)
│   ├── 03-kebahasaan-dan-suplemen4.md     # Bab IV-V & Suplemen 4 (EYD V, 17 frasa baku, SI, biologi, kimia)
│   ├── 04-ilustrasi-dan-tabel.md          # Bab VI & Suplemen 2, 5, 6 (tabel 3 garis, grafik, foto, peta, video)
│   └── 05-kepustakaan-cse9.md             # Bab VII & Suplemen 7-9 (CSE 9th, nama negara, 51 singkatan penerbit)
├── LICENSE
└── README.md
```

---

## Ringkasan Cakupan Aturan

| Berkas Referensi | Cakupan Utama |
|---|---|
| [01-jenis-ta-dan-etika.md](./references/01-jenis-ta-dan-etika.md) | Dasar hukum Peraturan Rektor 48/2025, 8 bentuk tugas akhir (Skripsi/Tesis/Disertasi Model I & II, Prototipe Fisik, Desain, Perangkat Lunak, Rencana Bisnis, Produk Multimedia, Studi Kasus, Risalah Kebijakan khusus Magister), 2 model TA Berkelompok, 3 Komite Etik IPB (KEPK, KEH, KEPSH), *Do's & Don'ts* AI, redaksi resmi Deklarasi AI, target TKT 3-9, dan matriks 18 templat `.dotx`. |
| [02-tata-letak-dan-ooxml.md](./references/02-tata-letak-dan-ooxml.md) | Kertas A4 (`21,0 × 29,7 cm`), margin bolak-balik Dalam 4 cm / Luar-Atas-Bawah 3 cm, nilai OOXML (`twips`), penomoran Romawi ke Arab, halaman genap Tim Penguji berhadapan halaman gasal Pengesahan, kebijakan digital-first + watermark IPB 50%, 15 warna sampul fisik fakultas/sekolah/strata, tipografi Times New Roman, dan hirarki judul maksimal 3 tingkat. |
| [03-kebahasaan-dan-suplemen4.md](./references/03-kebahasaan-dan-suplemen4.md) | EYD Edisi V & KBBI VI, esai naratif pasif, aturan `namun` vs `tetapi/sedangkan/sehingga/dan`, 17 frasa baku, peluluhan `meN-`/`peN-` K-P-S-T, tanda baca, larangan overclaim (*hedging*), kaidah *tenses* bahasa Inggris akademik, penulisan bilangan, satuan SI, operator matematika, serta tata nama biologi dan kimia. |
| [04-ilustrasi-dan-tabel.md](./references/04-ilustrasi-dan-tabel.md) | Tabel terbuka 3 garis horizontal (Tabel 29 & spesifikasi OOXML), judul gambar 2 ketukan, grafik <5 warna ramah buta warna tanpa efek 3D, foto TIFF/EPS minimal 300 ppi dengan skala garis & 3 redaksi izin reproduksi, 7 komponen wajib peta, Abstrak Grafis/Ringkasan Visual, video ilmiah, perujukan bermakna, dan 12 standar grafis desain teknik PUPR. |
| [05-kepustakaan-cse9.md](./references/05-kepustakaan-cse9.md) | Gaya sitasi CSE Edisi ke-9 (2024), perubahan PPKI 4 (2019) ke PPTA (2026), kutipan langsung singkat (`Tahun:hlm` tanpa spasi) dan blok, aturan nama penulis antarnegara (Suplemen 7), pola daftar pustaka seluruh jenis sumber (jurnal, buku, prosiding, 10 jenis TA, paten, surat kabar, dokumen legal, larangan `anonim`, pangkalan data & perangkat lunak hanya di tubuh teks), serta 51 singkatan penerbit resmi (Suplemen 9). |

---

## Contoh Penggunaan

Setelah skill terpasang, pengguna dapat langsung memberikan instruksi seperti:

- *"Periksa draf bab pendahuluan saya ini terhadap aturan kebahasaan EYD V, satuan SI, dan sitasi CSE 9th PPTA IPB 2026."*
- *"Bantu ubah daftar pustaka ini agar sesuai format PPTA IPB 2026 lengkap dengan singkatan penerbit Suplemen 9."*
- *"Susun kerangka tugas akhir jenis Prototipe Perangkat Lunak S1 sesuai PPTA IPB 2026 dan cek target TKT-nya."*
- *"Periksa apakah tabel dan keterangan gambar pada dokumen `.docx` ini sudah mematuhi Suplemen 5 dan 6 PPTA IPB 2026."*

---

## Sumber Resmi dan Penyangkalan

Repositori ini merupakan ringkasan teknis berbasis *Agent Skill* yang disusun untuk membantu mahasiswa, dosen, dan pengembang perangkat lunak menerapkan kaidah PPTA IPB 2026 secara konsisten. Dokumen resmi, templat `.dotx`, dan suplemen terbaru tetap mengacu pada publikasi resmi **Institut Pertanian Bogor (IPB University)**:

- Suplemen & Templat Resmi PPTA IPB: https://ipb.link/suplemen-ppta
- Panduan Pengesahan & Watermark Digital: https://ipb.link/pengesahan-tugasakhir
- Komite Etik Penelitian IPB: https://kep.ipb.ac.id/

## Lisensi

Kode dan dokumentasi struktur skill dalam repositori ini dirilis di bawah lisensi [MIT](./LICENSE). Hak cipta atas buku *Pedoman Penyajian Tugas Akhir Institut Pertanian Bogor* sepenuhnya dimiliki oleh Institut Pertanian Bogor.
