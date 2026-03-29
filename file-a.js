// file-a.js — Menghitung luas lingkaran

// PI adalah nilai tetap yang dipakai dalam rumus lingkaran (sekitar 3.14159)
var PI = 3.14159;

// Fungsi untuk menghitung luas lingkaran
// Parameter: jariJari — jarak dari titik tengah ke tepi lingkaran
function hitungLuasLingkaran(jariJari) {
  // Rumus luas lingkaran: PI × r²
  var luas = PI * jariJari * jariJari;
  return luas;
}

// Fungsi untuk menghitung keliling lingkaran
// Parameter: jariJari — jarak dari titik tengah ke tepi lingkaran
function hitungKelilingLingkaran(jariJari) {
  // Rumus keliling lingkaran: 2 × PI × r
  var keliling = 2 * PI * jariJari;
  return keliling;
}

// Contoh pemakaian:
var hasilLingkaran = hitungLuasLingkaran(7);
console.log("Luas lingkaran dengan jari-jari 7 adalah: " + hasilLingkaran);

var hasilKeliling = hitungKelilingLingkaran(7);
console.log("Keliling lingkaran dengan jari-jari 7 adalah: " + hasilKeliling);
