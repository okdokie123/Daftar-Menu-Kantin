import { useEffect, useState } from "react";

// mengembalikan nilai yang baru berubah setelah pengguna berhenti
// mengubahnya selama `jeda` milidetik
export function useDebounce(nilai, jeda = 300) {
  const [nilaiTunda, setNilaiTunda] = useState(nilai);

  useEffect(() => {
    const timer = setTimeout(() => setNilaiTunda(nilai), jeda);
    return () => clearTimeout(timer); // batalkan timer lama kalau nilai berubah lagi
  }, [nilai, jeda]);

  return nilaiTunda;
}