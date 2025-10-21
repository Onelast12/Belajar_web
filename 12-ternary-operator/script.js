
let s = 5;

if (s > 5) {
    console.log("lebih dari 5");
} else {
    console.log("Kurang dari 5");
}

// kondisi ? hasiljikatrue : hasiljikafalse
// ternary itu satu baris ini jauh direkomendasikan jika dua kondisi;
s = 10;
let x = (s > 5) ? "Lebih dari 5":"kurang dari 5";
console.log(x);

nama = "Nama";
let cek = (nama === "bob") ? "Hai bob":"Bukan bob";
console.log(cek)

// pertanyaan
// 1. apakah ternary itu layak digunakan jika hanya dua kondisi
// 2. jika iya jabarkanlah dan beri alasannya
// 3. apakah ternary operator itu hanya untuk dua kondisi saja


// ternary dengan beberapa kondisi tapi kurang disarankan karna sulit dibaca
// kondisi ? hasiljikatrue : kondisi ? hasiljikatrue :hasiljikafalse

let nilaiSaya = 65;

let cekjam = (nilaiSaya > 90) ? "Grade A" : 
(nilaiSaya > 80) ? "Grade B" : 
(nilaiSaya > 70) ? "Grade C" : "Grade D"
console.log(cekjam)

// ternary bisa digunakan untuk beberapa kondisi, dengan bentuk: kondisi ? hasiltrue : kondisi : hasiltrue: hasilfalse. Namun, penggunaan seperti ini kurang disarankan jika kondisi banyak, karena bisa membuat kode sulit dibaca
let a = 2;
console.log((a > 1) ? "lebih dari 1" : "kurang dari 1")

let angka = 4;
let cekBilangan = (angka % 2 === 0) ? "Genap" : "ganjil";
console.log(cekBilangan);

let umur = 16;
let cekUmur = (umur > 18) ? "Boleh Masuk" : "Dilarang Masuk";
console.log(cekUmur)

let inputPassword = "admin";
let cekPassword = (inputPassword === "admin") ? "Login Berhasil" : "Pasword Salah";
console.log(cekPassword);

let nilai = 80;

let cekNilai = (nilai >= 80) ? "Lulus dengan nilai baik" : (nilai >= 60) ? "Lulus" : "Tidak Lulus";

console.log(cekNilai);

let hpSaya = "samsung";

let cekHpSaya = (hpSaya === "samsung") ? "Ini merek hp Saya" : "Bukan merek hp saya";
console.log(cekHpSaya);

// jika operator aritmatika selain + , maka itu akan dicasting keNumber