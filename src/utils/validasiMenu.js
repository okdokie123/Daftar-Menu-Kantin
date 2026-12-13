// memeriksa input form menu, mengembalikan { valid, pesan }
export function validasiMenu({ nama, harga }) {
  if (!nama || nama.trim() === "") {
    return { valid: false, pesan: "Nama menu harus diisi." };
  }

  const angka = Number(harga);
  if (!Number.isInteger(angka) || angka <= 0) {
    return { valid: false, pesan: "Harga harus bilangan bulat lebih dari 0." };
  }

  return { valid: true, pesan: "" };
}