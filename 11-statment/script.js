

// satu kondisi
let battery = 19;

if(battery <= 15) {
    // indentasi menggunakan kurawal
    console.log(`baterai lowbat ${battery}`)
}

// dua kondisi

let cekUmur = 1;

if(cekUmur > 17) {
    console.log("Dewasa");
} else {
    console.log("Belum Dewasa");
}

// lebih dari dua kondisi

let laluLintas = 'merah';
laluLintas = 'hijau'

if(laluLintas.toLowerCase() === "merah") {
    console.log("Berhenti");
} else if(laluLintas.toLowerCase() === "hijau") {
    console.log("Jalan");
} else if(laluLintas.toLowerCase() === "kuning") {
    console.log("Siap berhenti/jalan");
} else{
    console.log("Lampu lalu lintas terdiri dari warna merah, hijau, kuning")
}

// if itu menghasilkan bilangan true

let nama = 'Hau';

if(nama) {
    console.log("memiliki nama")
} else{
    console.log("nama kosong");
}

// if dengan dua kondisi sekaligus

let age = 23;
let gender = "male";

if(age > 21 && gender === "male") {
    console.log("Anda boleh melamar pekerjaan dikarenakan usia lebih dari 21 dan berjenis pria")
} else if(age <= 21 && gender === "male") {
    console.log("Anda tidak bisa melamar pekerjaan dikarenakan usia dibawah 21 walaupun gender pria")
} else if("female") {
    console.log("Lowongan pekerjaan ini untuk pria")
}

let fruits = ["apple", "banana", "avacado"];

for(i = 0; i < fruits.length ; i++) {
    if(fruits[i]){
        console.log("Kata Ada didalam Fruits");
    }else{
        console.log("tidak ada")
    }
}

let angka = 0;
console.log(typeof Boolean(0));


