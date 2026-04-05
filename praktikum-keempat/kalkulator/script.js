// Objek operasi ini menyimpan fungsi hitung untuk setiap operator matematika
const operasi = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b,
  "%": (a, b) => a % b,
};

// Fungsi hitung yang akan memanggil operasi sesuai operator yang dimasukkan
const hitung = (operator, ...angka) => operasi[operator](...angka);

// Fungsi utama yang jalan saat tombol di halaman ditekan
const printKalkulator = () => {
  // Ambil angka pertama dari pengguna
  const a = Number(prompt("Masukkan Angka Pertama:"));
  // Ambil operator matematika yang diinginkan
  const operator = prompt("Masukkan Operator (+, -, *, /, %):");
  // Ambil angka kedua dari pengguna
  const b = Number(prompt("Masukkan Angka Kedua:"));

  // Cek apakah operator dan angka yang dimasukkan sudah benar
  if (!operasi[operator] || Number.isNaN(a) || Number.isNaN(b)) {
    alert(
      "Input tidak valid! Pastikan memasukkan angka dan operator yang benar.",
    );
    return; // Hentikan fungsi kalau input salah
  }

  // Hitung hasilnya dan tampilkan kepada pengguna
  const hasil = hitung(operator, a, b);
  alert(`Hasil dari ${a} ${operator} ${b} = ${hasil}`);
};
