// array adalah struktur data di javascript untuk menyimpan banyak nilai dalam satu variabel. bisa menyimpan angka, string, boolean ,dan campuran.

let buah = ["apel", "pisang", "mangga"]; // string
let angka = [10, 20, 30, 40]; // number
let campuran = ["halo", 99, true]; // campuran

// method array-> length, push, pop, unshift, shift, includes, indexOf, 

buah.push("pisang", "ayam", "ja");
console.log(buah);

// console.log(buah.push("alpukat"));

// splice menambahkan elemen diindex tertentu

buah.splice(2, 0, "ditambahkan");
console.log(buah);
buah.splice(1, 1, "kodok", "ghoib");
console.log(buah);

let data = [1, 2, 3, 4, 5];
data.pop() // menghapus elemen terakhir
console.log(data);

data.shift(); // menghapus elemen pertama
console.log(data);

data.unshift(2, 6, "hai", true); // menambah elemen diawal berapapun
console.log(data);

hai = data.includes(6);
console.log(hai);

test = data.indexOf(2);
console.log(test);

test2 = data.lastIndexOf(2);
console.log(test2);


let pelajaran = ["bob", "pat"];
let karakter = "bob";
let namapelajaran = (pelajaran.includes(karakter)) ? "hai" : "ben";
console.log(namapelajaran);

let namaKamu = "nama";
let ku = []
if(namaKamu) {
    ku.unshift(namaKamu);
    console.log(ku);
} else {
    console.log("weehh")
}

let datas = [];
console.log(datas);
let ternaryPercobaan = (namaKamu) ? datas.unshift("nama") : "data kosong apa yang mau ditambahin";
console.log(datas);


// push, shift, unshift, indexof, lastindexof, includes, pop, splice = 8

// splice array.splice(index, deleteCount, item1, item2, ...);
// deleteCount elemen yang akan dihapus itu setelahnya
let matkul = ["apple", "avocado", "banana"];
matkul.splice(1, 0, "cherry", "pineapple");
console.log(matkul);
console.log(matkul.reverse());

datesa = []
for(i=0; i < matkul.length ; i++) {
    console.log(datesa.push(matkul[i].toUpperCase()));
}
console.log(datesa);

// reverse membalik urutan
// mengurutkan sort ascending dan descanding
let angkaw = [5, 2, 8, 1, 9];
angkaw.sort((a, b) => a - b); // Ascending
console.log(angkaw); // [1, 2, 5, 8, 9]

// angka.sort((a, b) => b - a); // Descending

let buahase = ["jeruk", "apel", "mangga"];
buahase.sort(); // Secara default alfabet
console.log(buahase); // ['apel', 'jeruk', 'mangga']



