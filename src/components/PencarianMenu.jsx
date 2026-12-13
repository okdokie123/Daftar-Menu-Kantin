// kotak pencarian menu berdasarkan nama
function PencarianMenu({ nilai, onUbah }) {
  return (
    <div className="pencarian">
      <label htmlFor="cari">Cari menu</label>
      <input
        id="cari"
        type="search"
        value={nilai}
        onChange={(e) => onUbah(e.target.value)}
        placeholder="Ketik nama menu..."
      />
    </div>
  );
}

export default PencarianMenu;