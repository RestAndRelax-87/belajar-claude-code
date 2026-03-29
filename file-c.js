// file-c.js — Menghitung luas segitiga

// Fungsi untuk menghitung luas segitiga
// Parameter:
//   alas   — panjang sisi bawah segitiga
//   tinggi — jarak dari alas ke titik puncak tertinggi
function hitungLuasSegitiga(alas, tinggi) {
  // Rumus luas segitiga: (alas × tinggi) ÷ 2
  var luas = (alas * tinggi) / 2;
  return luas;
}

// Contoh pemakaian:
var hasilSegitiga = hitungLuasSegitiga(10, 6);
console.log("Luas segitiga dengan alas 10 dan tinggi 6 adalah: " + hasilSegitiga);
