import { useCallback, useMemo, useState } from "react"; // useCallback dan useMemo untuk mengoptimalkan performa
import Header from "./components/Header";
import RingkasanMenu from "./components/RingkasanMenu";
import FormTambahMenu from "./components/FormTambahMenu";
import DaftarMenu from "./components/DaftarMenu";
import Sidebar from "./components/Sidebar";
import PencarianMenu from "./components/PencarianMenu";
import { useDebounce } from "./hooks/useDebounce";
import { filterMenu } from "./utils/filterMenu";
import "./App.css";


// data awal, nanti pada Pekan 11 diganti dengan data dari backend/API
const menuAwal = [
  { id: 1, nama: "Nasi goreng kampung", harga: 15000, kategori: "Makanan berat", deskripsi: "Nasi goreng dengan telur ceplok dan kerupuk." },
  { id: 2, nama: "Mie ayam bakso", harga: 14000, kategori: "Makanan berat", deskripsi: "Mie ayam dengan dua bakso dan pangsit goreng." },
  { id: 3, nama: "Soto ayam Lamongan", harga: 16000, kategori: "Makanan berat", deskripsi: "Kuah kuning bening, koya, dan sambal terpisah." },
  { id: 4, nama: "Pisang goreng keju", harga: 8000, kategori: "Camilan", deskripsi: "Lima potong, ditaburi keju parut dan susu kental manis." },
  { id: 5, nama: "Es teh manis", harga: 4000, kategori: "Minuman", deskripsi: "Teh tubruk dengan gula cair dan es batu." },
  { id: 6, nama: "Es jeruk peras", harga: 6000, kategori: "Minuman", deskripsi: "Jeruk peras segar tanpa pemanis tambahan." },
];

function App() { // updated function App() {
  const [daftarMenu, setDaftarMenu] = useState(menuAwal);
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [kataKunci, setKataKunci] = useState("");

  // baru berubah 300 ms setelah pengguna berhenti mengetik
  const kataKunciTunda = useDebounce(kataKunci, 300);

  // dihitung ulang hanya kalau salah satu masukannya berubah
  const menuTampil = useMemo(
    () => filterMenu(daftarMenu, kategoriAktif, kataKunciTunda),
    [daftarMenu, kategoriAktif, kataKunciTunda],
  );

  // useCallback menjaga fungsi tetap sama antar render,
  // supaya KartuMenu (memo) tidak ikut dirender ulang
  const tambahMenu = useCallback((menuBaru) => {
    setDaftarMenu((lama) => [...lama, { id: Date.now(), ...menuBaru }]);
  }, []);

  const hapusMenu = useCallback((id) => {
    setDaftarMenu((lama) => lama.filter((menu) => menu.id !== id));
  }, []);

  function cetakMenu() {
    window.print();
  }

  const tidakCocok = daftarMenu.length > 0 && menuTampil.length === 0;

  return (
    <div className="halaman">
      <Header
        judul="Daftar menu kantin"
        subjudul="Kelola makanan dan minuman yang dijual hari ini."
      />
      <main className="isi">
        <RingkasanMenu daftarMenu={daftarMenu} />
        <div className="kolom">
          <Sidebar
            kategoriAktif={kategoriAktif}
            onPilihKategori={setKategoriAktif}
            onCetak={cetakMenu}
          />
          <section aria-label="Daftar menu">
            <PencarianMenu nilai={kataKunci} onUbah={setKataKunci} />
            {tidakCocok ? (
              <p className="kosong">Tidak ada menu yang cocok dengan pencarianmu.</p>
            ) : (
              <DaftarMenu daftarMenu={menuTampil} onHapus={hapusMenu} />
            )}
          </section>
          <FormTambahMenu onTambah={tambahMenu} />
        </div>
      </main>
    </div>
  );
}

export default App;
