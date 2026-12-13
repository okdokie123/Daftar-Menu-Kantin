import KartuMenu from "./KartuMenu";

// Komponen 5: daftar semua menu (render list + conditional rendering)
function DaftarMenu({ daftarMenu, onHapus }) {
  if (daftarMenu.length === 0) {
    return (
      <p className="kosong">
        Belum ada data menu. Isi formulir di samping untuk menambah menu pertama.
      </p>
    );
  }

  return (
    <ul className="daftar">
      {daftarMenu.map((menu) => (
        <KartuMenu
          key={menu.id}
          id={menu.id} // tambahkan prop id agar KartuMenu tahu menu mana yang akan dihapus saat tombol hapus diklik
          nama={menu.nama}
          harga={menu.harga}
          kategori={menu.kategori}
          deskripsi={menu.deskripsi}
          onHapus={onHapus} // onHapus diteruskan ke KartuMenu agar tombol hapus bisa memanggil fungsi ini dengan id menu yang sesuai
        />
      ))}
    </ul>
  );
}

export default DaftarMenu;
