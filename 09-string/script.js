// string adalah kumpulan karakter yang diapit tanda kutip tunggal maupun ganda atau backtick(untuk tempate string)

let nama = "Hau";
let pesan = "Selamat Datang";
let info = `Halo, ${nama}`


// index dimulai dari 0
// metode
console.log(nama[0])
console.log(nama[nama.length - 1]) // mencari kata terakhir
console.log(nama.length) // menghitung panjang string
console.log(nama.toUpperCase()) // merubah semua huruf kapital
console.log(nama.toLowerCase()) // merubah semua huruf menjadi huruf kecil
console.log(nama.includes("teks")) // mengecek apakah ada didalam string
console.log(nama.replace("H", "D")); // mengganti karakter atau angka
console.log(nama.slice(1, 3)) // mengambil potongan

// latihan
let kata = "belajar";
console.log(kata.toUpperCase());
console.log(kata.slice(0, 3));
console.log(kata.includes("la"));
console.log(kata.replace("jar", "coding"));
// disini saya sengaja tidak simpan kedalam variabel.

// latihan 
let namaLengkap = "Hau ramadhan";
console.log(`Panjang String: ${namaLengkap.length}`);
console.log(`Huruf Besar: ${namaLengkap.toUpperCase()}`);
console.log(`Huruf pertama: ${namaLengkap[0]} dan ${namaLengkap[4]}`);
console.log(`Setelah diganti: ${namaLengkap.replace("ramadhan", "putra")}`);

// latihan
let email = "hau.ramadhan@gmail.com";
console.log(email.length);
console.log(email.toUpperCase());
console.log(email.includes("@"));
console.log(email.replace("gmail.com", "outlook.com"));

let namaTempat = "Bogor";
let cekHurufPertama = (namaTempat[0] === "B");


// trim menghapus spasi diawal dan diakhir
// split untuk memecah string bagian
// startwith dan endswith mengecek apakah string diawali atau diakhiri oleh teks tertentu.

let teksOne = "   Belajar JavaScript   ";
console.log(teksOne.trim());
let teksTwo = "saya belajar javascript";
console.log(teksTwo.split(" "));
// chartAt mengambil karakter diposisi tertentu

let bio = " Nama saya adalah Hau Ramadhan";
console.log(bio.trim());
console.log(bio.startsWith("Nama"));
console.log(bio.endsWith("Ramadhan"));
console.log(bio.split(" "));

console.log(teksTwo.indexOf("a"));
console.log(teksTwo.lastIndexOf("a"));

console.log(teksTwo.charAt(0)) // mengambil satu karakter di posisi tertentu

let teks = "Belajar Javascript hari ini";
console.log(teks.substring(0, 7));
console.log(teks.charAt(3));
console.log(teks.indexOf("a"));
console.log(teks.lastIndexOf("a"));
