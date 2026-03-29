// file-b.js — Menghitung luas persegi

// Fungsi untuk menghitung luas persegi
// Parameter: sisi — panjang salah satu sisi persegi (semua sisi sama panjang)
function hitungLuasPersegi(sisi) {
  // Rumus luas persegi: sisi × sisi
  var luas = sisi * sisi;
  return luas;
}

// Contoh pemakaian:
var hasilPersegi = hitungLuasPersegi(5);
console.log("Luas persegi dengan sisi 5 adalah: " + hasilPersegi);
