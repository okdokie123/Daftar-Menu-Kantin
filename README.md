# Daftar Menu Kantin (Frontend)

Aplikasi web untuk mengelola daftar menu makanan dan minuman sebuah kantin.
Dibuat dengan React dan Vite.

Backend proyek ini: https://github.com/okdokie123/Daftar-Menu-Kantin-Backend

## Fitur

- Menampilkan daftar menu (nama, harga, kategori, deskripsi)
- Menambah menu lewat formulir, dengan validasi input
- Menghapus menu
- Filter menu berdasarkan kategori lewat sidebar
- Pencarian menu berdasarkan nama
- Ringkasan jumlah menu dan menu termurah
- Mencetak daftar menu (sidebar, formulir, dan tombol hapus tidak ikut tercetak)
- Tampilan kosong ("Belum ada data menu") dan tampilan saat pencarian tidak cocok

## Cara menjalankan

```bash
npm install
npm run dev      # mode pengembangan, http://localhost:5173
npm run test     # menjalankan unit test
npm run build    # build produksi
npm run preview  # menjalankan hasil build, http://localhost:4173
```

## Struktur folder

```
src/
├── components/   Header, RingkasanMenu, FormTambahMenu, DaftarMenu,
│                 KartuMenu, Sidebar, PencarianMenu
├── hooks/        useDebounce.js
├── utils/        formatRupiah, filterMenu, validasiMenu (beserta file .test.js)
├── App.jsx       state utama dan penyusunan halaman
└── App.css       gaya halaman dan tampilan cetak
```

## Riwayat pembaruan

### Bab 6: React dasar
- Menyusun aplikasi dari 5 component terpisah: `Header`, `RingkasanMenu`, `FormTambahMenu`, `DaftarMenu`, `KartuMenu`.
- Daftar menu disimpan sebagai state array di `App.jsx` dan ditampilkan dengan `.map()` dan `key` unik.
- Formulir tambah menu sebagai controlled component.
- Conditional rendering untuk kondisi daftar kosong.

### Tambahan: sidebar dan cetak menu
- Menambah component `Sidebar` berisi filter kategori dan tombol **Cetak menu**.
- Menambah gaya khusus cetak (`@media print`) agar hasil cetak hanya berisi judul dan daftar menu.

### Bab 12: testing dan optimisasi performa

**Refaktor ke fungsi murni** di `src/utils/`:

| Fungsi | Kontrak |
|---|---|
| `formatRupiah(angka)` | `15000` menjadi `"Rp 15.000"`. Input bukan angka menghasilkan `"Rp 0"`, bukan `"Rp NaN"` atau error. |
| `filterMenu(daftar, kategori, kataKunci)` | Menyaring menurut kategori dan kata kunci nama sekaligus (AND). Kata kunci tidak peka huruf besar/kecil dan spasi tepi diabaikan. Array asli tidak berubah. Tidak ada yang cocok menghasilkan `[]`. |
| `validasiMenu({ nama, harga })` | Mengembalikan `{ valid, pesan }`. Valid kalau nama tidak kosong dan harga bilangan bulat lebih dari 0. |

`FormTambahMenu` sekarang memakai `validasiMenu`, dan `App.jsx` memakai `filterMenu`.

**Unit test (Vitest)**, 16 test di 3 file dengan pola Arrange-Act-Assert. Tiap fungsi punya kasus normal, kasus tepi, dan input tidak valid:

| File | Jumlah test |
|---|---|
| `formatRupiah.test.js` | 4 |
| `filterMenu.test.js` | 6 |
| `validasiMenu.test.js` | 6 |

**Optimisasi:**
- **Debouncing pada pencarian.** Hook `useDebounce` membuat hasil pencarian baru dihitung 300 ms setelah pengguna berhenti mengetik. Mengetik "nasi goreng" (11 huruf) memicu penyaringan 1 kali, bukan 11 kali.
- **Mengurangi render ulang.** `useMemo` pada hasil `filterMenu`, `React.memo` pada `KartuMenu`, dan `useCallback` pada `tambahMenu` dan `hapusMenu`. Kartu yang datanya tidak berubah tidak dirender ulang saat pengguna mengetik di kotak pencarian.

Hasil audit Lighthouse sebelum dan sesudah optimisasi ada di laporan terpisah.