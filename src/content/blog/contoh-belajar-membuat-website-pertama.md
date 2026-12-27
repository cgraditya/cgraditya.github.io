---
title: "CONTOH — Belajar Membuat Website Pertama dengan Astro"
description: "CONTOH — Catatan contoh tentang langkah awal membangun website statis: menyiapkan proyek, menulis halaman, lalu menerbitkannya."
pubDate: 2026-11-02
category: "Catatan Belajar"
tags: ["astro", "web", "pemula"]
cover: "../../assets/uploads/contoh-blog-1.jpg"
coverAlt: "Ilustrasi laptop dan cangkir kopi berwarna oranye (CONTOH)"
featured: true
draft: false
---

> **Catatan:** Artikel ini adalah **CONTOH** untuk memperlihatkan cara kerja blog. Ganti isinya dengan tulisanmu sendiri atau hapus lewat Pages CMS.

## Kenapa mulai dari website statis?

Website statis adalah situs yang halamannya sudah jadi saat dibangun, lalu tinggal dikirim ke pengunjung. Tidak ada database yang harus dijaga, tidak ada server yang harus menyala terus, dan biayanya bisa nol.

Bagi pemula seperti saya, pendekatan ini terasa masuk akal karena saya bisa fokus pada tiga hal:

1. Menulis konten dengan rapi.
2. Memahami struktur halaman dan tautan.
3. Belajar menerbitkan karya ke internet.

## Tiga langkah pertama

**Pertama, siapkan proyek.** Setelah Node.js terpasang, saya membuat folder proyek, memasang Astro, lalu menjalankan server pengembangan. Perintahnya kurang lebih seperti ini:

```bash
npm install
npm run dev
```

**Kedua, kenali folder penting.** Halaman ada di `src/pages`, komponen di `src/components`, dan konten di `src/content`. Setelah tahu ke mana harus menaruh sesuatu, semuanya terasa lebih ringan.

**Ketiga, jangan menunggu sempurna.** Versi pertama website ini jauh dari rapi. Tapi justru dari versi sederhana itu saya belajar apa yang perlu diperbaiki.

## Pelajaran yang saya catat

- Mulai dari satu halaman, bukan sepuluh halaman sekaligus.
- Tulis konten di file konten, bukan di dalam komponen.
- Simpan gambar di tempat yang benar agar otomatis dioptimasi.

> Progres kecil yang dikerjakan rutin lebih berguna daripada rencana besar yang baru dikerjakan saat sempat.

Ke depannya, saya ingin menambahkan lebih banyak proyek nyata dan menulis catatan yang lebih jujur tentang proses belajarnya. Artikel ini sendiri adalah pengingat: langkah pertama tidak harus sempurna.
