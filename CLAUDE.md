# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Tentang Proyek Ini

Workspace belajar coding untuk pemula. Berisi latihan-latihan HTML, CSS, dan JavaScript.

## Tech Stack

- **HTML** — struktur halaman web
- **CSS** — tampilan dan styling
- **JavaScript** — interaktivitas

Tidak ada build tool, framework, atau package manager. Semua file langsung dibuka di browser.

## Cara Menjalankan

Buka file `.html` langsung di browser (double-click), atau gunakan ekstensi **Live Server** di VS Code untuk auto-reload saat file disimpan.

## Struktur yang Diharapkan

Setiap latihan disimpan dalam folder sendiri, misalnya:
```
latihan-01-hello-world/
latihan-02-css-dasar/
latihan-03-javascript/
```

## Panduan untuk Claude

- Pengguna adalah pemula total — jelaskan konsep dengan bahasa sederhana
- Gunakan Bahasa Indonesia saat menjelaskan
- Tulis kode yang simpel dan mudah dibaca, bukan yang paling efisien
- Jangan gunakan framework (React, Vue, dll) atau fitur JavaScript modern yang kompleks

### Aturan Penulisan Kode

1. **Jelaskan setiap kode** — setelah menulis kode, selalu berikan penjelasan dalam Bahasa Indonesia yang mudah dipahami oleh pemula
2. **Komentar di baris penting** — tambahkan komentar (`//` di JS, `<!-- -->` di HTML) di setiap baris yang melakukan sesuatu yang penting atau tidak langsung jelas
3. **Nama variabel deskriptif** — gunakan nama yang menjelaskan isi variabel, contoh: `namaPengguna` bukan `x`, `totalHarga` bukan `t`
4. **Sertakan contoh pemakaian** — setiap kali membuat fungsi atau fitur baru, sertakan contoh nyata cara memakainya
