<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/header-dark.png">
    <img src="docs/readme/header-light.png" alt="Header Website Portofolio cgraditya — logo monogram CG, nama cgraditya, Siswa SMA Kelas 10" width="100%">
  </picture>
</p>

<h1 align="center">Website Portofolio cgraditya</h1>

<p align="center">
  <em>Belajar, berkarya, dan bertumbuh.</em><br>
  Website pribadi dan portofolio <strong>cgraditya</strong>, siswa SMA kelas 10.
</p>

Website ini dibangun dengan [Astro](https://astro.build) (situs statis), tampilan hitam-putih bergaya editorial, dan bisa diubah isinya lewat [Pages CMS](https://pagescms.org) langsung dari ponsel atau laptop. Website tersedia dalam **dua bahasa**: Indonesia di alamat utama dan English di awalan `/en/`, diganti lewat tombol `ID | EN` di header. Header dan logo di atas otomatis mengikuti mode terang/gelap GitHub — filenya ada di `docs/readme/` (`header-light`, `header-dark`, `logo-light`, `logo-dark` dalam format PNG dan SVG).

Semua halaman:

| Halaman | Alamat Indonesia | Alamat English | Isi |
| --- | --- | --- | --- |
| Beranda | `/` | `/en/` | Foto, nama, tagline, tombol, tentang singkat, 3 prestasi unggulan, 3 artikel terbaru |
| Tentang | `/tentang/` | `/en/about/` | Cerita diri, minat & cita-cita, skill, timeline |
| Prestasi | `/prestasi/` | `/en/achievements/` | Daftar prestasi dengan filter tahun dan tingkat |
| Sertifikat | `/sertifikat/` | `/en/certificates/` | Galeri sertifikat, klik untuk memperbesar, tautan verifikasi |
| Kursus | `/kursus/` | `/en/courses/` | Kursus yang sedang diikuti dan yang sudah selesai |
| Proyek | `/proyek/` | `/en/projects/` | Karya dengan gambar, deskripsi, teknologi, dan tautan |
| Blog | `/blog/` | `/en/blog/` | Daftar artikel dengan pencarian + filter kategori/tag, dan halaman baca |
| Kontak | `/kontak/` | `/en/contact/` | Email (kirim & salin) dan media sosial |
| 404 | `/404.html` | — | Halaman saat alamat tidak ditemukan |

Fitur bawaan yang sudah aktif:

- **Dua bahasa (ID & EN):** tombol `ID | EN` di header, sejajar dengan tombol tema, mengganti bahasa seluruh halaman. Pilihan tersimpan di perangkat pengunjung (`localStorage` dengan kunci `bahasa`). Halaman English punya alamat `/en/...` sendiri, `hreflang`, format tanggal, dan RSS (`/en/rss.xml`) sendiri. Kunjungan berikutnya ke alamat Indonesia otomatis diarahkan ke padanan English bila pengunjung sebelumnya memilih English.
- Tema terang/gelap mengikuti perangkat, bisa diganti lewat tombol di pojok kanan atas, tersimpan di perangkat, tanpa kilatan warna saat halaman dibuka.
- Sitemap (`/sitemap-index.xml`), RSS (`/rss.xml` dan `/en/rss.xml`), dan `robots.txt` dibuat otomatis.
- Gambar dioptimalkan otomatis (AVIF/WebP), abu-abu saat diam dan berwarna saat disentuh kursor.
- Artikel berstatus **Draft** tidak ikut tampil di website, RSS, maupun sitemap.
- Tampilan tetap rapi walau belum ada konten (muncul pesan "Konten belum tersedia").
- Bisa dipakai tanpa JavaScript (menu tampil sebagai baris tautan biasa).

---

## Yang perlu disiapkan

1. **Akun GitHub** (gratis) di [github.com](https://github.com).
2. **Node.js versi 24** (minimal 22.23.4) di [nodejs.org](https://nodejs.org). Setelah memasang, cek di terminal:
   ```powershell
   node -v
   ```
3. **Akun Netlify atau Vercel** (pilih salah satu, keduanya gratis) untuk menerbitkan website.
4. **Akun Pages CMS** (gratis) — nanti cukup masuk memakai akun GitHub.
5. **Editor teks** seperti [VS Code](https://code.visualstudio.com) (opsional, untuk mengedit file secara langsung).

> **Catatan pengguna Windows:** bila PowerShell menolak perintah `npm` dengan pesan soal `npm.ps1`, tulis `npm.cmd` sebagai gantinya, misalnya `npm.cmd run dev`.

---

## 1. Menjalankan website di komputer

Buka terminal (PowerShell) di folder proyek, lalu jalankan:

```powershell
npm install
npm run dev
```

- `npm install` hanya perlu sekali untuk mengunduh semua kebutuhan proyek.
- `npm run dev` membuka server pratinjau di **http://localhost:4321**. Setiap kali file disimpan, halaman langsung diperbarui.
- Untuk menghentikan server, tekan `Ctrl + C` di terminal.

Perintah lain:

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan server pratinjau (termasuk artikel draft dengan label DRAFT) |
| `npm run check` | Memeriksa kesalahan tipe dan format konten |
| `npm run build` | Memeriksa lalu membangun website final ke folder `dist/` |
| `npm run preview` | Melihat hasil `npm run build` seperti tampilan aslinya |

> Build pertama bisa memakan waktu sekitar 30 detik karena membuat ratusan varian gambar. Build berikutnya hanya beberapa detik.

---

## 2. Mengenal struktur folder

```text
.
├── .pages.yml                  # Pengaturan Pages CMS (label bahasa Indonesia)
├── astro.config.mjs            # Pengaturan Astro (alamat situs, sitemap)
├── netlify.toml                # Pengaturan deploy Netlify
├── vercel.json                 # Pengaturan deploy Vercel (pengalihan alamat artikel lama)
├── package.json                # Daftar perintah & kebutuhan proyek
├── docs/readme/                # Banner header & logo README (versi terang & gelap)
├── public/                     # Favicon & gambar bagikan bawaan
└── src/
    ├── assets/uploads/         # Semua gambar yang diunggah lewat CMS
    ├── components/             # Komponen tampilan (header, kartu, ikon, dll.)
    ├── content/
    │   ├── site/               # Teks halaman Indonesia (JSON): pengaturan, beranda, tentang, kontak, 404, judul halaman
    │   │   └── en/             # Teks halaman English (JSON) dengan nama file yang sama
    │   ├── achievements/       # Prestasi (satu file JSON per prestasi)
    │   ├── certificates/       # Sertifikat (satu file JSON per sertifikat)
    │   ├── courses/            # Kursus (satu file JSON per kursus)
    │   ├── projects/           # Proyek (satu file JSON per proyek)
    │   ├── blog/               # Artikel blog Indonesia (satu file Markdown per artikel)
    │   └── blog-en/            # Artikel blog English (nama file disamakan dengan versi Indonesia)
    ├── content.config.ts       # Aturan/format data tiap koleksi
    ├── layouts/                # Kerangka halaman (head, header, footer)
    ├── lib/                    # Fungsi bantu & label (termasuk i18n.ts untuk peta alamat ID <-> EN)
    ├── pages/                  # Halaman website (satu file = satu alamat); en/ berisi halaman English
    ├── views/                  # Tampilan halaman yang dipakai bersama versi ID dan EN
    └── styles/global.css       # Semua gaya tampilan (warna, font, komponen)
```

**Mau mengubah apa?** Sebagian besar cukup lewat Pages CMS. Kalau ingin mengedit langsung dari editor teks, gunakan tabel ini:

| Ingin mengubah | Lewat Pages CMS | Atau edit file |
| --- | --- | --- |
| Nama, monogram, email, tautan repo, menu, media sosial, footer | Halaman & Pengaturan → **Identitas & Tampilan** | `src/content/site/settings.json` |
| Teks beranda (hero, tentang singkat, judul bagian) | Halaman & Pengaturan → **Beranda** | `src/content/site/home.json` |
| Cerita, minat, skill, timeline | Halaman & Pengaturan → **Halaman Tentang** | `src/content/site/about.json` |
| Teks halaman kontak | Halaman & Pengaturan → **Halaman Kontak** | `src/content/site/contact.json` |
| Teks halaman 404 | Halaman & Pengaturan → **Halaman 404** | `src/content/site/notfound.json` |
| Judul & deskripsi halaman Prestasi, Sertifikat, Kursus, Proyek, Blog | Halaman & Pengaturan → **Judul Halaman Daftar** | `src/content/site/pages.json` |
| Prestasi / Sertifikat / Kursus / Proyek / Blog | Konten Portofolio → menu masing-masing | `src/content/<nama-koleksi>/` |
| Gambar | Diunggah dari kolom gambar mana pun | `src/assets/uploads/` |
| Warna, font, jarak, gaya tombol | — | `src/styles/global.css` |
| Menu & label navigasi | Identitas & Tampilan → **Menu navigasi** | `src/content/site/settings.json` |
| Teks halaman versi English | Halaman & Pengaturan → menu berlabel **(English)** | `src/content/site/en/` |
| Terjemahan English untuk Prestasi / Sertifikat / Kursus / Proyek | Konten Portofolio → entri → **Terjemahan English (opsional)** | kolom `"en"` di file JSON entri |
| Artikel blog versi English | Konten Portofolio → **Blog (English)** | `src/content/blog-en/` |

Semua teks yang tampil di website diambil dari file di `src/content/`, jadi tidak ada teks yang "terkunci" di dalam kode tampilan.

---

## 3. Mengganti konten bawaan dengan data asli

Saat ini website berisi **data ilustrasi** agar tampilan bisa langsung dilihat. Data yang sudah asli: nama `cgraditya`, email `cgraditya@gmail.com`, tautan GitHub, dan tautan repositori. **Selain itu perlu diganti atau dihapus** sebelum website dibagikan:

- [ ] Teks sambutan, tagline, dan intro di Beranda (pilih satu tagline, atau tulis sendiri).
- [ ] Cerita diri, minat & cita-cita, skill, dan timeline di Tentang.
- [ ] Teks pembuka di halaman Kontak.
- [ ] Media sosial **Instagram** dan **TikTok** — ganti tautan dan nama akunnya, atau hapus item-nya bila belum punya.
- [ ] Tagline footer.
- [ ] **Hapus semua entri bawaan** di Prestasi, Sertifikat, Kursus, Proyek, dan Blog, lalu ganti dengan milikmu. (Halaman yang kosong akan menampilkan pesan rapi "Konten belum tersedia".)
- [ ] File gambar ilustrasi di `src/assets/uploads/` (mis. `foto-profil.jpg`, `sertifikat-1.jpg`) dan `public/og-default.jpg` bila ingin gambar bagikan sendiri.
- [ ] Foto profil dan foto tentang masih berupa ilustrasi — ganti dengan foto asli (atau kosongkan agar tampil kotak placeholder).
- [ ] Semua teks versi **English** juga masih berisi terjemahan contoh (di `src/content/site/en/`, kolom `en` pada entri, dan `src/content/blog-en/`). Ganti dengan terjemahanmu sendiri, atau biarkan kosong agar versi English memakai teks Indonesia.

**Jaga privasi:** jangan pernah mencantumkan alamat rumah, nomor HP, tanggal lahir lengkap, atau NIS di website maupun di gambar sertifikat. Halaman Kontak sudah berisi catatan privasi untuk pengunjung.

Cara menghapus entri bawaan: buka koleksinya di Pages CMS → pilih entri → tombol hapus (ikon tempat sampah / menu tiga titik) → konfirmasi. Bisa juga menghapus file JSON di folder koleksi masing-masing atau file Markdown di `src/content/blog/` lewat editor teks. Untuk artikel blog, hapus juga file pasangannya di `src/content/blog-en/` (nama file sama). Jangan hapus file `.gitkeep` dan jangan hapus folder koleksinya.

---

## 4. Mengunggah ke GitHub

Pages CMS dan layanan hosting (Netlify/Vercel) bekerja dari repositori GitHub, jadi kode ini perlu diunggah ke sana. Repositori yang dituju: `https://github.com/cgraditya/cgraditya.github.io.git`.

### Cara A — lewat terminal (Git)

Pastikan [Git](https://git-scm.com) sudah terpasang, lalu di folder proyek jalankan berurutan:

```powershell
git init
git add .
git commit -m "Website portofolio pertama"
git branch -M main
git remote add origin https://github.com/cgraditya/cgraditya.github.io.git
git push -u origin main
```

- Folder `node_modules/`, `dist/`, dan `.astro/` sudah masuk `.gitignore`, jadi tidak akan ikut terunggah.
- Jika repositori di GitHub sebelumnya sudah dibuat dengan file README atau lisensi, jalankan `git pull --rebase origin main` sebelum `git push`.
- Saat diminta masuk, gunakan akun GitHub `cgraditya` (atau akun yang punya akses ke repositori itu).

### Cara B — tanpa terminal (GitHub Desktop)

1. Pasang dan buka [GitHub Desktop](https://desktop.github.com), lalu masuk dengan akun GitHub.
2. Pilih **File → Add local repository**, arahkan ke folder proyek ini, lalu klik **create a repository** bila diminta.
3. Tulis ringkasan perubahan (misalnya "Website portofolio pertama"), klik **Commit to main**.
4. Klik **Publish repository** (atau **Push origin** bila repositori sudah ada di GitHub).

Setiap kali nanti ada perubahan dari Pages CMS, perubahan itu otomatis tersimpan sebagai commit di GitHub — tidak perlu mengunggah manual lagi.

---

## 5. Menerbitkan website (deploy) — pilih salah satu

Kamu hanya perlu memilih **salah satu**: Netlify atau Vercel. Keduanya gratis untuk website statis seperti ini, dan keduanya membaca pengaturan yang sudah ada di proyek.

### 5A. Netlify

1. Buka [app.netlify.com](https://app.netlify.com) dan masuk (bisa memakai akun GitHub).
2. Pilih **Add new site → Import an existing project**.
3. Pilih **GitHub**, izinkan Netlify mengakses repositori `cgraditya/cgraditya.github.io` (atau repositori tempat kamu mengunggah proyek ini).
4. Periksa pengaturan build — biasanya sudah terisi otomatis dari `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** `24`
5. Klik **Deploy**. Tunggu 1–2 menit sampai selesai.
6. Netlify memberi alamat gratis seperti `https://nama-acak.netlify.app`. Salin alamat itu.

### 5B. Vercel

1. Buka [vercel.com](https://vercel.com) dan masuk (bisa memakai akun GitHub).
2. Pilih **Add New → Project**, lalu hubungkan dan pilih repositori proyek ini.
3. Periksa pengaturan:
   - **Framework Preset:** Astro
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
   - **Node.js Version:** 24.x (ubah di **Settings → General** bila yang terpilih bukan 24.x)
4. Klik **Deploy** dan tunggu selesai.
5. Vercel memberi alamat gratis seperti `https://nama-proyek.vercel.app`. Salin alamat itu.

### Setelah deploy: samakan "Alamat website"

Alamat website di pengaturan dipakai untuk membuat tautan kanonik, sitemap, RSS, dan gambar bagikan. Saat ini nilainya sudah diarahkan ke alamat Vercel `https://cgraditya.vercel.app`. Bila alamat hosting-mu berbeda (misalnya pindah ke Netlify atau domain sendiri):

1. Buka Pages CMS → **Identitas & Tampilan**.
2. Isi kolom **Alamat website** dengan alamat barumu, misalnya `https://cgraditya.netlify.app` (tanpa garis miring di akhir).
3. Simpan. Hosting akan otomatis membangun ulang website.

### Domain sendiri (opsional)

Bila nanti membeli domain (misalnya `cgraditya.com`):

1. Di Netlify/Vercel, buka pengaturan domain lalu tambahkan domain tersebut dan ikuti petunjuk pengarahan DNS dari penyedia domain.
2. Setelah domain aktif, ubah **Alamat website** di Pages CMS menjadi `https://cgraditya.com` dan simpan.

---

## 6. Menghubungkan Pages CMS

1. Buka [app.pagescms.org](https://app.pagescms.org) lalu masuk dengan **GitHub**.
2. Pasang aplikasi GitHub Pages CMS pada akun **cgraditya**, dan beri izin untuk repositori proyek ini.
3. Cari dan pilih repositori proyek ini. Pages CMS langsung membaca file `.pages.yml` di dalamnya — tidak ada pengaturan lain yang perlu diisi.
4. Di sisi kiri akan muncul dua kelompok menu:
   - **Halaman & Pengaturan** → *Identitas & Tampilan, Beranda, Halaman Tentang, Halaman Kontak, Judul Halaman Daftar, Halaman 404*, ditambah versi English masing-masing (*English (versi Inggris) - Identitas & Teks, Beranda (English), Halaman Tentang (English), Halaman Kontak (English), Judul Halaman Daftar (English), Halaman 404 (English)*).
   - **Konten Portofolio** → *Prestasi, Sertifikat, Kursus, Proyek, Blog, Blog (English)*.
5. Klik salah satu menu, ubah isinya, lalu klik **Save**. Pages CMS menyimpan perubahan sebagai commit di GitHub, dan hosting (Netlify/Vercel) otomatis membangun ulang website dalam 1–3 menit. Muat ulang halaman website untuk melihat hasilnya.

**Cara kerja singkat:**

- **Menambah entri:** buka koleksi (misalnya Prestasi) → **Add entry** → isi kolom → **Save**. Nama file dibuat otomatis dari judul.
- **Mengunggah gambar:** klik kolom gambar → pilih **Upload** → pilih foto dari ponsel/laptop. Gambar tersimpan di `src/assets/uploads/` dan otomatis dioptimalkan oleh Astro. Ukuran maksimal 5 MB per gambar; bila lebih, kecilkan dulu.
- **Menghapus entri:** buka entrinya → tombol hapus → konfirmasi.
- Tombol **Unggulan** membuat entri tampil di bagian unggulan (Beranda memakai prestasi unggulan, maksimal 3 terbaru; kartu sertifikat/kursus/proyek/blog menampilkan label "Unggulan").
- Tombol **Draft** menyembunyikan entri dari website hasil build. Saat `npm run dev` di komputer, entri draft masih terlihat dengan label DRAFT agar mudah dipratinjau.

> Jangan mengubah struktur file atau memindahkan folder dari GitHub secara manual kalau tidak perlu — Pages CMS bergantung pada lokasi folder yang sudah diatur di `.pages.yml`.

---

## 7. Panduan mengisi konten

### Identitas & Tampilan

| Kolom | Keterangan |
| --- | --- |
| Nama tampilan | Nama besar di beranda, header, dan footer (`cgraditya`) |
| Monogram | 1–3 huruf untuk logo kecil di header dan footer (`CG`) |
| Nama pengguna (handle) | Contoh `@cgraditya` |
| Peran / status singkat | Contoh `Siswa SMA Kelas 10` |
| Alamat website | Alamat lengkap tanpa `/` di akhir |
| Alamat email | Tampil di halaman Kontak |
| Tautan repositori GitHub | Tampil di bagian bawah footer |
| **SEO & Media Sosial** | Pola judul tab peramban (`%s` diganti judul halaman), judul bawaan, deskripsi bawaan, gambar bagikan bawaan (`/og-default.jpg`), akun X/Twitter (opsional) |
| **Menu navigasi** | Daftar menu header & footer: nama menu + alamat tujuan (mis. `/` atau `/blog/`). Bisa ditambah, diurutkan ulang, atau dihapus |
| **Media sosial & kontak** | Nama platform, tautan, ikon (Instagram/TikTok/GitHub/Email/Tautan umum), nama akun. Tampil di footer dan halaman Kontak |
| **Footer** | Tagline, judul kolom menu, judul kolom sosial, teks hak cipta, label tautan kode sumber |
| **Teks antarmuka** | Label tombol, filter, pencarian, dan pesan kosong. Teks jumlah memakai `{tampil}` dan `{total}`, mis. `Menampilkan {tampil} dari {total} prestasi`. Ada juga label tombol bahasa (`Pilih bahasa`, `Bahasa Indonesia`, `English`) dan nama tingkat prestasi (`Sekolah`, `Kota/Kabupaten`, dst.) yang dipakai di versi English |

### Beranda

- **Bagian pembuka (hero):** teks kecil di atas nama, sapaan, judul kedua, paragraf perkenalan, tagline, foto profil (potret/tegak) + deskripsi foto (alt), tombol utama & tombol kedua (teks + tujuan), label status dan isinya, judul grup angka, serta label jumlah prestasi/proyek/artikel.
- **Tentang singkat:** judul, paragraf-paragraf, teks dan alamat tautan "Selengkapnya".
- **Bagian prestasi unggulan** dan **Bagian catatan terbaru:** teks kecil, judul, deskripsi, dan teks tautan. Tautannya selalu menuju `/prestasi/` dan `/blog/`.
- Bagian prestasi unggulan otomatis disembunyikan bila belum ada prestasi berlabel Unggulan. Bagian artikel otomatis disembunyikan bila belum ada artikel terbit.

### Halaman Tentang

- Cerita diri: judul, paragraf, foto pendamping (opsional) + deskripsi foto + keterangan foto. Bila foto dikosongkan, kolom foto tidak ditampilkan.
- Minat & cita-cita: daftar kartu (judul + penjelasan).
- Skill: kelompok skill (nama kelompok + daftar skill satu per baris).
- Timeline: daftar momen (periode, judul, cerita singkat).

Bagian yang daftarnya kosong otomatis tidak ditampilkan.

### Prestasi

| Kolom | Wajib | Keterangan |
| --- | --- | --- |
| Judul prestasi | Ya | Contoh: `Juara 1 Olimpiade Sains Tingkat Sekolah` |
| Tingkat | Ya | Pilihan: Sekolah, Kota/Kabupaten, Provinsi, Nasional, Internasional |
| Peringkat atau capaian | Ya | Contoh: `Juara 1`, `Finalis` |
| Penyelenggara | Ya | Nama sekolah, dinas, atau lembaga |
| Tahun | Ya | Empat digit, mis. `2026` |
| Foto atau ilustrasi | Tidak | Bila kosong tampil kotak "Gambar belum tersedia" |
| Deskripsi gambar (alt) | Tidak* | *Wajib diisi bila ada gambar, agar pembaca layar tahu isinya |
| Ringkasan | Tidak | Satu-dua kalimat |
| Unggulan | Tidak | Tampil di Beranda (maksimal 3 terbaru) |
| Draft | Tidak | Sembunyikan dari website |

Halaman Prestasi otomatis menyediakan filter tahun dan tingkat berdasarkan data yang ada.

### Sertifikat

| Kolom | Wajib | Keterangan |
| --- | --- | --- |
| Judul sertifikat | Ya | |
| Penerbit | Ya | Nama platform kursus, sekolah, atau lembaga |
| Tanggal terbit | Ya | Format `yyyy-MM-dd` (dipilih lewat kalender) |
| Foto atau pindaian sertifikat | Tidak | Bila ada, gambar bisa diklik untuk diperbesar (lightbox) di halaman Sertifikat |
| Deskripsi gambar (alt) | Tidak* | *Wajib diisi bila ada gambar |
| ID kredensial | Tidak | Ditampilkan di kartu dan lightbox |
| Tautan verifikasi | Tidak | Harus diawali `http://` atau `https://`; tombol verifikasi hanya muncul bila tautan valid |
| Unggulan / Draft | Tidak | |

> Sertifikat sering memuat nama lengkap, nomor induk, atau tanggal lahir. Tutupi bagian pribadi sebelum mengunggah gambarnya.

### Kursus

| Kolom | Wajib | Keterangan |
| --- | --- | --- |
| Nama kursus | Ya | |
| Platform atau penyelenggara | Ya | |
| Status | Ya | `Sedang diikuti` atau `Selesai` |
| Tanggal mulai | Ya | Format `yyyy-MM-dd` |
| Tanggal selesai | Tidak | Kosongkan bila masih berjalan; bila status "Sedang diikuti", website menampilkan "Sekarang" |
| Skill yang dipelajari | Tidak | Satu skill per baris |
| Deskripsi singkat | Tidak | |
| Tautan kursus | Tidak | Diawali `http://` atau `https://` |
| Unggulan / Draft | Tidak | |

Kursus berstatus "Sedang diikuti" otomatis tampil paling atas.

### Proyek

| Kolom | Wajib | Keterangan |
| --- | --- | --- |
| Judul proyek | Ya | |
| Deskripsi | Ya | |
| Gambar proyek | Tidak | Bila kosong tampil kotak placeholder |
| Deskripsi gambar (alt) | Tidak* | *Wajib diisi bila ada gambar |
| Tautan proyek | Tidak | Situs/hasil karya, diawali `https://` |
| Tautan kode sumber | Tidak | Mis. tautan repositori GitHub, diawali `https://` |
| Teknologi yang dipakai | Tidak | Satu teknologi per baris |
| Tahun | Ya | Empat digit |
| Unggulan / Draft | Tidak | |

### Blog

| Kolom | Wajib | Keterangan |
| --- | --- | --- |
| Judul artikel | Ya | |
| Ringkasan | Ya | Tampil di kartu blog dan saat tautan dibagikan |
| Tanggal terbit | Ya | Format `yyyy-MM-dd` |
| Tanggal diperbarui | Tidak | Kosongkan bila belum pernah diperbarui |
| Kategori | Ya | Satu kategori utama, mis. `Catatan Belajar`. Muncul otomatis sebagai tombol filter |
| Tag | Tidak | Satu tag per baris, tanpa tanda pagar. Muncul otomatis sebagai tombol filter `#tag` |
| Gambar sampul | Tidak | Bila kosong, kartu tampil tanpa gambar |
| Deskripsi gambar sampul (alt) | Tidak* | *Wajib diisi bila ada gambar sampul |
| Unggulan / Draft | Tidak | |
| Isi artikel | Ya | Ditulis di editor visual; ada tombol gambar untuk menyisipkan gambar dari media |

Halaman Blog mencari di judul, ringkasan, kategori, tag, dan seluruh isi artikel. Waktu baca dihitung otomatis (sekitar 200 kata per menit).

### Versi bahasa Inggris (English)

Tombol `ID | EN` di header membawa pengunjung ke halaman padanan di bahasa lain (mis. `/tentang/` ↔ `/en/about/`, artikel `/blog/judul/` ↔ `/en/blog/judul/`). Semua teks English bisa diubah lewat Pages CMS pada menu berlabel **(English)**. Aturan kerjanya:

- **Teks halaman** (Beranda, Tentang, Kontak, 404, judul halaman daftar, menu, footer, label antarmuka, SEO) ada di `src/content/site/en/` — file JSON terpisah dengan nama yang sama seperti versi Indonesia. Identitas (nama, monogram, email, media sosial, tautan repo, alamat website) tetap memakai satu sumber di **Identitas & Tampilan**.
- **Prestasi, Sertifikat, Kursus, Proyek:** satu file JSON untuk dua bahasa. Isi bagian **Terjemahan English (opsional)** (`title`, `rank`, `organizer`, `summary`, `issuer`, `description`, `imageAlt`, `tags`, `skills`, dst. sesuai koleksinya). Kolom English yang dikosongkan otomatis memakai teks Indonesia. Tingkat prestasi diterjemahkan lewat **Teks antarmuka → Nama tingkat prestasi** di menu English.
- **Blog:** artikel English ditulis sebagai file Markdown terpisah di `src/content/blog-en/` (menu **Blog (English)** di CMS) dengan **nama file yang sama** seperti artikel Indonesia di `src/content/blog/`. Bila pasangannya belum ada, atau masih berstatus draft saat build produksi, versi English menampilkan artikel Indonesia agar tautan bahasa tidak rusak. Artikel berstatus draft (Indonesia maupun English) tidak ikut tampil di website, RSS, maupun sitemap.
- **Tanggal, waktu baca, pencarian, dan filter** otomatis mengikuti bahasa halaman (`id-ID` atau `en-US`).
- **Menyimpan pilihan bahasa:** saat tombol `ID` atau `EN` diklik, pilihan disimpan di `localStorage` dengan kunci `bahasa`. Pengunjung yang memilih English akan diarahkan otomatis ke halaman `/en/...` saat membuka alamat Indonesia; tautan `/en/...` tetap bisa dibuka langsung kapan saja.
- **SEO:** setiap halaman punya `hreflang` untuk `id`, `en`, dan `x-default`, `og:locale` sesuai bahasa, serta RSS terpisah (`/rss.xml` dan `/en/rss.xml`). Sitemap memuat kedua bahasa.

### Foto & gambar

- Format yang diterima: JPG, PNG, WebP, AVIF. Maksimal 5 MB.
- Semua gambar otomatis diubah ke ukuran responsif AVIF/WebP dan tampil hitam-putih (berubah warna saat disentuh kursor). Di lightbox sertifikat, gambar tampil berwarna.
- Selalu isi kolom **Deskripsi gambar (alt)** dengan kalimat singkat tentang isi gambar — penting untuk pengunjung tunanetra dan mesin pencari.
- Gambar untuk dibagikan di media sosial diatur di **Identitas & Tampilan → SEO & Media Sosial → Gambar bagikan bawaan** (bawaannya `/og-default.jpg`, ukuran ideal 1200 × 630 piksel, simpan di folder `public/`).

---

## 8. Tema, tampilan, dan privasi

- **Tema:** kunjungan pertama mengikuti setelan terang/gelap perangkat. Tombol matahari/bulan di header mengganti tema dan menyimpannya di peramban pengunjung (`localStorage` dengan kunci `tema`).
- **Bahasa:** tombol `ID | EN` di header (di sebelah tombol tema) mengganti bahasa seluruh halaman dan menyimpan pilihannya di peramban pengunjung (`localStorage` dengan kunci `bahasa`). Halaman Indonesia tetap di alamat utama, versi English di awalan `/en/`. Agar tidak ada kilatan bahasa saat halaman dibuka, pilihan bahasa diterapkan oleh skrip kecil di `<head>` (`src/components/BaseHead.astro`) dan peta alamatnya ada di `src/lib/i18n.ts`.
- **Mengubah warna/font:** buka `src/styles/global.css`, ubah nilai variabel di bagian paling atas (`--color-bg`, `--color-text`, `--font-display`, `--font-body`, dan seterusnya). Palet sengaja dibatasi hitam, putih, dan abu-abu.
- **Mengganti favicon:** ganti `public/favicon.svg`, `public/favicon-32.png`, dan `public/apple-touch-icon.png`.
- **Privasi:** jangan menambahkan alamat rumah, nomor telepon, tanggal lahir lengkap, atau NIS ke konten, foto, atau sertifikat. Halaman Kontak hanya menampilkan email dan media sosial yang kamu isi di **Identitas & Tampilan**.

---

## 9. Jika ada masalah

| Gejala | Penyebab & solusi |
| --- | --- |
| PowerShell: "running scripts is disabled" / `npm.ps1 cannot be loaded` | Gunakan `npm.cmd`, mis. `npm.cmd run dev`, atau pindah ke Command Prompt. |
| `npm install` atau `npm run build` gagal karena versi Node | Pasang Node.js 24, buka terminal baru, cek `node -v`. |
| Build gagal setelah mengubah konten | Pastikan kolom wajib terisi, tanggal memakai format `yyyy-MM-dd`, dan tidak ada kolom yang dikosongkan padahal wajib. Jalankan `npm run check` untuk melihat pesan lengkapnya. |
| Build gagal karena gambar | Gambar mungkin tidak ada di `src/assets/uploads/` atau melebihi 5 MB. Unggah ulang lewat kolom gambar di Pages CMS. |
| Perubahan di Pages CMS belum tampil di website | Tunggu 1–3 menit agar hosting selesai membangun ulang. Cek tab **Deploys** di Netlify atau **Deployments** di Vercel. Pastikan juga Pages CMS menyimpan ke repositori yang sama dengan yang terhubung ke hosting. |
| Tautan di WhatsApp/media sosial menampilkan alamat lama | Samakan kolom **Alamat website** di **Identitas & Tampilan** dengan alamat live website, lalu simpan. |
| Halaman Prestasi/Blog bilang "tidak ada hasil" | Itu fitur filter/pencarian. Tekan **Atur ulang** atau hapus kata pencarian. |
| Entri tidak muncul di website | Pastikan tombol **Draft** tidak aktif, lalu tunggu hosting selesai membangun ulang. Saat `npm run dev`, draft memang masih terlihat dengan label DRAFT. |
| Versi English masih menampilkan teks Indonesia | Isi kolom **Terjemahan English** pada entri (Prestasi/Sertifikat/Kursus/Proyek) atau tambahkan file pasangan di `src/content/blog-en/` dengan nama file yang sama. Teks halaman English diatur di menu **(English)** pada Halaman & Pengaturan. |
| Tombol bahasa terasa "kembali" ke English saat membuka tautan Indonesia | Itu disengaja: peramban mengingat pilihan terakhir (`localStorage` kunci `bahasa`). Klik `ID` di header untuk kembali ke versi Indonesia. |
| Ingin menguji hasil final di komputer | Jalankan `npm run build` lalu `npm run preview`, buka alamat yang tertera di terminal. |

---

## Perintah yang sering dipakai

```powershell
npm install          # sekali saja, mengunduh kebutuhan proyek
npm run dev          # pratinjau di http://localhost:4321
npm run check        # cek tipe & konten
npm run build        # bangun website final ke folder dist/
npm run preview      # jalankan hasil build
```

Setelah `npm run build` berhasil, folder `dist/` berisi semua file website yang siap diterbitkan dan boleh dihapus kapan saja (akan dibuat ulang saat build berikutnya).
