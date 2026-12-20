# Daftar Menu Kantin — Frontend

Antarmuka web untuk aplikasi **Daftar Menu Kantin**, dibangun menggunakan React dan Vite serta terhubung ke backend NestJS di Render.

## URL Production

- **Aplikasi Live (Frontend):** https://daftar-menu-kantin-fe.onrender.com
- **API Backend:** https://daftar-menu-kantin-backend.onrender.com
- **Repository Backend:** https://github.com/okdokie123/Daftar-Menu-Kantin-Backend

## Fitur Utama

- Melihat daftar menu kantin beserta filter kategori dan pencarian (akses publik).
- Login & Logout pengelola menggunakan autentikasi JWT.
- Tambah, kelola, dan hapus menu yang tersimpan permanen di PostgreSQL (Neon).
- Pembuatan draf menu otomatis menggunakan integrasi AI (Groq).

## Konfigurasi Environment Variables

Salin `.env.example` menjadi `.env` untuk lokal, atau atur di **Render → Environment**:

| Variabel | Keterangan | Nilai Production |
| :--- | :--- | :--- |
| `VITE_API_URL` | Base URL backend API (tanpa `/` di akhir) | `https://daftar-menu-kantin-backend.onrender.com` |

## Menjalankan Secara Lokal

```bash
npm ci
npm run dev
```

## Konfigurasi Deploy (Render Static Site)

- **Build Command:** `npm ci && npm run build`
- **Publish Directory:** `dist`
