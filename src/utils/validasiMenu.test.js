import { describe, it, expect } from "vitest";
import { validasiMenu } from "./validasiMenu";

describe("validasiMenu", () => {
  it("input lengkap dan benar dinyatakan valid (kasus normal)", () => {
    // Arrange
    const input = { nama: "Es teh manis", harga: "4000" };

    // Act
    const hasil = validasiMenu(input);

    // Assert
    expect(hasil).toEqual({ valid: true, pesan: "" });
  });

  it("nama kosong ditolak", () => {
    const hasil = validasiMenu({ nama: "", harga: 5000 });

    expect(hasil.valid).toBe(false);
    expect(hasil.pesan).toBe("Nama menu harus diisi.");
  });

  it("nama berisi spasi saja ditolak (kasus tepi)", () => {
    const hasil = validasiMenu({ nama: "   ", harga: 5000 });

    expect(hasil.valid).toBe(false);
  });

  it("harga 0 atau negatif ditolak (kasus tepi)", () => {
    const nol = validasiMenu({ nama: "Es teh", harga: 0 });
    const negatif = validasiMenu({ nama: "Es teh", harga: -500 });

    expect(nol.valid).toBe(false);
    expect(negatif.valid).toBe(false);
  });

  it("harga bukan angka ditolak (input tidak valid)", () => {
    const hasil = validasiMenu({ nama: "Es teh", harga: "abc" });

    expect(hasil.valid).toBe(false);
    expect(hasil.pesan).toBe("Harga harus bilangan bulat lebih dari 0.");
  });

  it("harga desimal ditolak karena harus bilangan bulat", () => {
    const hasil = validasiMenu({ nama: "Es teh", harga: 4000.5 });

    expect(hasil.valid).toBe(false);
  });
});