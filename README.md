# PPTA IPB 2026 Agent Skill

<p>
  <a href="https://yoalsb.github.io/ppta-ipb-skills/"><img src="https://img.shields.io/badge/panduan-yoalsb.github.io-0a734a?style=flat" alt="Panduan & Video Instalasi" /></a>
  <a href="https://agentskills.io"><img src="https://img.shields.io/badge/standar-Agent_Skills-14131d?style=flat" alt="Standar Agent Skills" /></a>
  <img src="https://img.shields.io/badge/acuan-Perrek_48%2F2025-14131d?style=flat" alt="Acuan Perrek IPB Nomor 48 Tahun 2025" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/lisensi-MIT-14131d?style=flat" alt="Lisensi MIT" /></a>
</p>

Panduan **Pedoman Penyajian Tugas Akhir (PPTA) IPB University 2026** dalam format Agent Skill. Membantu agen AI memeriksa draf, merapikan daftar pustaka, dan menerapkan aturan pemformatan `.docx` tanpa perlu mengunggah buku pedoman 104 halaman pada setiap sesi.

**[Buka halaman instalasi dan video tutorial →](https://yoalsb.github.io/ppta-ipb-skills/)**

---

## Pemasangan

### 1. Melalui CLI (`npx skills`)

```bash
npx skills add yoalsb/ppta-ipb-skills
```

Jalankan ulang perintah yang sama untuk memperbarui skill ke versi terbaru.

### 2. Minta Agen AI Memasang

Tempel instruksi berikut langsung di obrolan agen AI Anda (Antigravity, Claude Code, Cursor, Codex CLI, Gemini CLI, atau Windsurf):

```text
Pasang skill ppta-ipb-2026 dari https://github.com/yoalsb/ppta-ipb-skills ke direktori skill agen ini, lalu konfirmasi setelah terpasang.
```

<details>
<summary>3. Gemini, Claude.ai, dan ChatGPT (Web)</summary>

1. Unduh [paket ZIP repositori](https://github.com/yoalsb/ppta-ipb-skills/archive/refs/heads/main.zip).
2. Unggah berkas `.zip` melalui menu **Skills** pada platform yang digunakan:
   - **Gemini (`gemini.google.com`):** **Settings → Skills → Upload** (panggil dengan `/ppta-ipb-2026`).
   - **Claude.ai:** **Settings → Customize → Skills → + → Upload a skill**.
   - **ChatGPT:** **Skills → Create / Upload Skill** (panggil dengan `@ppta-ipb-2026`).
3. Pastikan arsip memuat satu folder induk yang berisi `SKILL.md` dan `references/` (bukan berkas lepas). Jika akun belum menampilkan menu Skills, lampirkan berkas [SKILL.md](./SKILL.md) langsung di obrolan.

</details>

<details>
<summary>4. Pemasangan Manual (<code>git clone</code>)</summary>

Pilih lokasi sesuai agen AI yang digunakan:

| Agen AI | Global | Per Proyek |
|---|---|---|
| **Google Antigravity** | `~/.gemini/config/skills/ppta-ipb-2026` | `.agents/skills/ppta-ipb-2026` |
| **Claude Code** | `~/.claude/skills/ppta-ipb-2026` | `.claude/skills/ppta-ipb-2026` |
| **Cursor** | `~/.cursor/skills/ppta-ipb-2026` | `.agents/skills/ppta-ipb-2026` |
| **OpenAI Codex CLI** | `~/.codex/skills/ppta-ipb-2026` | `.agents/skills/ppta-ipb-2026` |
| **Gemini CLI** | `~/.gemini/skills/ppta-ipb-2026` | `.gemini/skills/ppta-ipb-2026` *(alias: `.agents/skills/`)* |
| **Windsurf** | `~/.codeium/windsurf/skills/ppta-ipb-2026` | `.windsurf/skills/ppta-ipb-2026` |

Contoh di **macOS / Linux**:

```bash
git clone https://github.com/yoalsb/ppta-ipb-skills.git ~/.gemini/config/skills/ppta-ipb-2026
```

Contoh di **Windows (PowerShell)**:

```powershell
git clone https://github.com/yoalsb/ppta-ipb-skills.git "$HOME\.gemini\config\skills\ppta-ipb-2026"
```

Jalankan `git pull` di dalam folder skill untuk memperbarui, atau hapus folder tersebut untuk menghapus skill.

</details>

Sebelum memasang, Anda dapat meninjau isi [SKILL.md](./SKILL.md) secara langsung.

---

## Isi Skill

Aturan dipecah menjadi satu berkas ringkas dan lima referensi tematik agar agen AI hanya memuat bagian yang relevan dengan tugas pengguna.

| Berkas | Cakupan |
|---|---|
| [SKILL.md](./SKILL.md) | Ringkasan spesifikasi inti PPTA 2026 dan tabel pengarah referensi. |
| [01-jenis-ta-dan-etika.md](./references/01-jenis-ta-dan-etika.md) | 8 jenis TA, TA Berkelompok, komite etik, aturan & deklarasi AI, target TKT, dan matriks 18 templat `.dotx`. |
| [02-tata-letak-dan-ooxml.md](./references/02-tata-letak-dan-ooxml.md) | Kertas A4, margin bolak-balik, nilai twips OOXML, penomoran halaman, watermark digital, 15 warna sampul, dan 3 tingkat judul. |
| [03-kebahasaan-dan-suplemen4.md](./references/03-kebahasaan-dan-suplemen4.md) | EYD V, KBBI VI, peluluhan K-P-S-T, 17 frasa baku, anti-overclaim, angka, satuan SI, matematika, biologi, dan kimia. |
| [04-ilustrasi-dan-tabel.md](./references/04-ilustrasi-dan-tabel.md) | Tabel terbuka 3 garis, grafik, foto dan izin reproduksi, peta, Abstrak Grafis, video ilmiah, serta standar desain PUPR. |
| [05-kepustakaan-cse9.md](./references/05-kepustakaan-cse9.md) | Sitasi CSE Edisi ke-9, perubahan PPKI 4 ke PPTA 2026, nama antarnegara, pola sumber, dan 51 singkatan penerbit. |

---

## Contoh Penggunaan

- *"Periksa draf Bab I ini terhadap EYD V, satuan SI, dan aturan kata hubung namun/tetapi sesuai PPTA IPB 2026."*
- *"Ubah daftar pustaka ini ke format CSE Edisi ke-9 PPTA IPB 2026 lengkap dengan singkatan penerbit Suplemen 9."*
- *"Susun kerangka tugas akhir Prototipe Perangkat Lunak S1 sesuai PPTA IPB 2026 beserta target TKT wajibnya."*
- *"Periksa format tabel terbuka 3-garis dan keterangan gambar pada dokumen `.docx` ini sesuai Suplemen 5 dan 6."*

---

## Catatan dan Penyangkalan

Repositori ini merupakan alat bantu independen dan **bukan rilisan resmi IPB University**. Penggunaan di luar kendali pembuat, termasuk keputusan penyuntingan serta keluaran agen AI yang dihasilkan, sepenuhnya menjadi tanggung jawab pengguna.

Seluruh isi aturan mengacu pada **Peraturan Rektor IPB Nomor 48 Tahun 2025** (ditetapkan 15 Desember 2025, wajib berlaku paling lambat Semester Ganjil 2026/2027), buku resmi *Pedoman Penyajian Tugas Akhir IPB* Cetakan 1 (Januari 2026, QRCBN `62-2677-7420-151`), **Suplemen 1-9 (ID & EN)**, **18 templat `.dotx`**, serta verifikasi silang `ipb.csl` dan `ipb_en.csl`.

Repositori ini tidak menyertakan berkas PDF maupun templat `.dotx` resmi, dan berupa panduan aturan AI (bukan penyunting `.docx` otomatis mandiri).

## Sumber Resmi IPB

- Suplemen & Templat Resmi PPTA: https://ipb.link/suplemen-ppta
- Panduan Pengesahan & Watermark Digital: https://ipb.link/pengesahan-tugasakhir
- Komite Etik Penelitian IPB: https://kep.ipb.ac.id/

## Kontribusi

Menemukan ketidaksesuaian, salah ketik, atau pembaruan suplemen terbaru? Buka Issue atau kirim Pull Request beserta rujukan halaman atau suplemen PPTA resminya.

## Lisensi

Struktur dan ringkasan skill dalam repositori ini dirilis di bawah lisensi [MIT](./LICENSE). Hak cipta buku *Pedoman Penyajian Tugas Akhir Institut Pertanian Bogor* sepenuhnya dimiliki oleh Institut Pertanian Bogor.
