import { describe, it, expect } from "vitest";
import { filterMenu } from "./filterMenu";

const data = [
  { id: 1, nama: "Nasi goreng kampung", kategori: "Makanan berat" },
  { id: 2, nama: "Es teh manis", kategori: "Minuman" },
  { id: 3, nama: "Es jeruk peras", kategori: "Minuman" },
];

describe("filterMenu", () => {
  it("memfilter berdasarkan kategori (kasus normal)", () => {
    // Arrange
    const kategori = "Minuman";

    // Act
    const hasil = filterMenu(data, kategori);

    // Assert
    expect(hasil).toHaveLength(2);
    expect(hasil.every((m) => m.kategori === "Minuman")).toBe(true);
  });

  it("kategori Semua dan tanpa kata kunci mengembalikan semua menu", () => {
    const hasil = filterMenu(data, "Semua", "");

    expect(hasil).toHaveLength(3);
  });

  it("pencarian nama tidak peka huruf besar/kecil dan mengabaikan spasi tepi", () => {
    const hasil = filterMenu(data, "Semua", "  NASI ");

    expect(hasil).toHaveLength(1);
    expect(hasil[0].nama).toBe("Nasi goreng kampung");
  });

  it("kategori dan kata kunci digabung dengan logika AND", () => {
    const hasil = filterMenu(data, "Minuman", "jeruk");

    expect(hasil).toHaveLength(1);
    expect(hasil[0].id).toBe(3);
  });

  it("kata kunci yang tidak cocok menghasilkan array kosong (kasus tepi)", () => {
    const hasil = filterMenu(data, "Semua", "sate");

    expect(hasil).toEqual([]);
  });

  it("daftar kosong menghasilkan array kosong dan data asli tidak berubah", () => {
    const hasilKosong = filterMenu([], "Minuman", "es");
    filterMenu(data, "Minuman");

    expect(hasilKosong).toEqual([]);
    expect(data).toHaveLength(3);
  });
});