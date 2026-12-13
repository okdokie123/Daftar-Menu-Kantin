import { describe, it, expect } from "vitest";
import { formatRupiah } from "./formatRupiah";

describe("formatRupiah", () => {
  it("memformat angka ribuan dengan titik (kasus normal)", () => {
    // Arrange
    const harga = 15000;

    // Act
    const hasil = formatRupiah(harga);

    // Assert
    expect(hasil).toBe("Rp 15.000");
  });

  it("memformat angka jutaan dengan dua titik", () => {
    const harga = 1250000;

    const hasil = formatRupiah(harga);

    expect(hasil).toBe("Rp 1.250.000");
  });

  it("angka 0 menjadi Rp 0 (kasus tepi)", () => {
    const harga = 0;

    const hasil = formatRupiah(harga);

    expect(hasil).toBe("Rp 0");
  });

  it("input bukan angka menjadi Rp 0 (input tidak valid)", () => {
    const harga = "abc";

    const hasil = formatRupiah(harga);

    expect(hasil).toBe("Rp 0");
  });
});