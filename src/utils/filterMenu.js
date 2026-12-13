// menyaring daftar menu berdasarkan kategori dan kata kunci pada nama
// kategori "Semua" berarti tanpa filter kategori
export function filterMenu(daftarMenu, kategori = "Semua", kataKunci = "") {
  const kunci = kataKunci.trim().toLowerCase();

  return daftarMenu.filter((menu) => {
    const cocokKategori = kategori === "Semua" || menu.kategori === kategori;
    const cocokNama = kunci === "" || menu.nama.toLowerCase().includes(kunci);
    return cocokKategori && cocokNama;
  });
}