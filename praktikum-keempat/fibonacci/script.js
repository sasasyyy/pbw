// fibo: 0 1 1 2 3 5 8 13 ....

// Dua nilai awal untuk deret Fibonacci
let x = 0;
let y = 1;
let res;

function printFibo() {
  // Minta jumlah elemen deret kepada pengguna
  let n = prompt("Silakan input n: ");

  // Kita akan mencetak deret dari x sampai n kali
  let i = 1;
  while (i <= n) {
    console.log(x);
    // Hitung nilai Fibonacci berikutnya
    res = x + y;
    x = y;
    y = res;
    i++;
  }
}
