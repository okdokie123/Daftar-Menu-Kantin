import { useState } from "react";
import { validasiMenu } from "../utils/validasiMenu"; // import fungsi validasiMenu dari file validasiMenu.js

const DAFTAR_KATEGORI = ["Makanan berat", "Camilan", "Minuman"];

// Komponen 3: form tambah menu (controlled component)
function FormTambahMenu({ onTambah, onBuatDraf }) {
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [kategori, setKategori] = useState(DAFTAR_KATEGORI[0]);
  const [deskripsi, setDeskripsi] = useState("");
  const [teksAI, setTeksAI] = useState("");
  const [perluDicek, setPerluDicek] = useState([]);
  const [pesanError, setPesanError] = useState("");
  const [sedangMemintaAI, setSedangMemintaAI] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    const hasil = validasiMenu({ nama, harga });
    if (!hasil.valid) {
      setPesanError(hasil.pesan);
      return;
    }

    try {
      await onTambah({
        nama: nama.trim(),
        harga: Number(harga),
        kategori,
        deskripsi: deskripsi.trim(),
      });
      setNama("");
      setHarga("");
      setKategori(DAFTAR_KATEGORI[0]);
      setDeskripsi("");
      setTeksAI("");
      setPerluDicek([]);
      setPesanError("");
    } catch (error) {
      setPesanError(error.message);
    }
  }

  async function handleBuatDraf() {
    setPesanError("");
    setSedangMemintaAI(true);
    try {
      const hasil = await onBuatDraf(teksAI);
      setNama(hasil.draft.nama);
      setHarga(hasil.draft.harga ?? "");
      setKategori(hasil.draft.kategori);
      setDeskripsi(hasil.draft.deskripsi);
      setPerluDicek(hasil.perluDicek);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setSedangMemintaAI(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Tambah menu</h2>

      <label htmlFor="teks-ai">Deskripsikan menu untuk AI</label>
      <textarea
        id="teks-ai"
        value={teksAI}
        onChange={(e) => setTeksAI(e.target.value)}
        maxLength={200}
        placeholder="Contoh: Es jeruk segar, enam ribu rupiah"
      />
      <button
        type="button"
        onClick={handleBuatDraf}
        disabled={sedangMemintaAI || !teksAI.trim()}
      >
        {sedangMemintaAI ? "Membuat draf..." : "Isi dengan AI"}
      </button>
      {perluDicek.length > 0 && (
        <p className="draft-note" role="status">
          Periksa dan lengkapi: {perluDicek.join(", ")}.
        </p>
      )}

      <label htmlFor="nama">Nama menu</label>
      <input
        id="nama"
        type="text"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        placeholder="Contoh: Gado-gado"
      />

      <label htmlFor="harga">Harga (Rp)</label>
      <input
        id="harga"
        type="number"
        min="0"
        value={harga}
        onChange={(e) => setHarga(e.target.value)}
        placeholder="12000"
      />

      <label htmlFor="kategori">Kategori</label>
      <select
        id="kategori"
        value={kategori}
        onChange={(e) => setKategori(e.target.value)}
      >
        {DAFTAR_KATEGORI.map((k) => (
          <option key={k} value={k}>
            {k}
          </option>
        ))}
      </select>

      <label htmlFor="deskripsi">Deskripsi singkat</label>
      <input
        id="deskripsi"
        type="text"
        value={deskripsi}
        onChange={(e) => setDeskripsi(e.target.value)}
        placeholder="Sayur rebus dengan bumbu kacang"
      />

      {pesanError && (
        <p className="form-error" role="alert">
          {pesanError}
        </p>
      )}

      <button type="submit">Simpan menu</button>
    </form>
  );
}

export default FormTambahMenu;
