// ubah angka jadi tulisan rupiah, contoh: 15000 -> "Rp 15.000"
// kalau input bukan angka yang valid, hasilnya "Rp 0"
export function formatRupiah(angka) {
  const nilai = Number(angka);
  if (!Number.isFinite(nilai)) return "Rp 0";
  return "Rp " + nilai.toLocaleString("id-ID");
}