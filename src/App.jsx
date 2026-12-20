import { useCallback, useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import RingkasanMenu from "./components/RingkasanMenu";
import FormTambahMenu from "./components/FormTambahMenu";
import DaftarMenu from "./components/DaftarMenu";
import Sidebar from "./components/Sidebar";
import PencarianMenu from "./components/PencarianMenu";
import { useDebounce } from "./hooks/useDebounce";
import { filterMenu } from "./utils/filterMenu";
import { apiRequest } from "./utils/api";
import "./App.css";

function App() {
  const [daftarMenu, setDaftarMenu] = useState([]);
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [kataKunci, setKataKunci] = useState("");
  const [token, setToken] = useState(() => sessionStorage.getItem("token") ?? "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [pesanError, setPesanError] = useState("");
  const [sedangMemuat, setSedangMemuat] = useState(true);

  const kataKunciTunda = useDebounce(kataKunci, 300);
  const menuTampil = useMemo(
    () => filterMenu(daftarMenu, kategoriAktif, kataKunciTunda),
    [daftarMenu, kategoriAktif, kataKunciTunda],
  );

  useEffect(() => {
    let masihTerpasang = true;
    async function muatMenu() {
      try {
        const menu = await apiRequest("/menu");
        if (masihTerpasang) {
          setDaftarMenu(menu);
          setPesanError("");
        }
      } catch (error) {
        if (masihTerpasang) setPesanError(error.message);
      } finally {
        if (masihTerpasang) setSedangMemuat(false);
      }
    }
    void muatMenu();
    return () => {
      masihTerpasang = false;
    };
  }, []);

  async function handleLogin(event) {
    event.preventDefault();
    setPesanError("");
    try {
      const result = await apiRequest("/auth/login", {
        method: "POST",
        body: { username, password },
      });
      sessionStorage.setItem("token", result.access_token);
      setToken(result.access_token);
      setPassword("");
    } catch (error) {
      setPesanError(error.message);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem("token");
    setToken("");
    setPassword("");
  }

  const tambahMenu = useCallback(async (menuBaru) => {
    const menuTersimpan = await apiRequest("/menu", {
      method: "POST",
      token,
      body: menuBaru,
    });
    setDaftarMenu((lama) => [...lama, menuTersimpan]);
  }, [token]);

  const hapusMenu = useCallback(async (id) => {
    try {
      await apiRequest(`/menu/${id}`, { method: "DELETE", token });
      setDaftarMenu((lama) => lama.filter((menu) => menu.id !== id));
      setPesanError("");
    } catch (error) {
      setPesanError(error.message);
    }
  }, [token]);

  async function buatDrafMenu(teks) {
    return apiRequest("/ai/menu-draft", {
      method: "POST",
      token,
      body: { teks },
    });
  }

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
        <div className="status-bar">
          {token ? (
            <>
              <span>Mode pengelola aktif</span>
              <button type="button" onClick={handleLogout}>Keluar</button>
            </>
          ) : (
            <span>Login untuk mengelola menu dan menggunakan AI.</span>
          )}
        </div>
        {pesanError && <p className="form-error" role="alert">{pesanError}</p>}
        <div className="kolom">
          <Sidebar
            kategoriAktif={kategoriAktif}
            onPilihKategori={setKategoriAktif}
            onCetak={cetakMenu}
          />
          <section aria-label="Daftar menu">
            <PencarianMenu nilai={kataKunci} onUbah={setKataKunci} />
            {sedangMemuat ? (
              <p className="kosong" role="status">Memuat daftar menu...</p>
            ) : tidakCocok ? (
              <p className="kosong">Tidak ada menu yang cocok dengan pencarianmu.</p>
            ) : (
              <DaftarMenu daftarMenu={menuTampil} onHapus={token ? hapusMenu : undefined} />
            )}
          </section>
          {token ? (
            <FormTambahMenu onTambah={tambahMenu} onBuatDraf={buatDrafMenu} />
          ) : (
            <form className="form" onSubmit={handleLogin}>
              <h2>Login pengelola</h2>
              <label htmlFor="username">Username</label>
              <input
                id="username"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button type="submit">Masuk</button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
