// let buah = ["Apel", "Mangga", "Jeruk"];
// // function
// function cetakBuah(item, index){
//     console.log(item);
//     console.log(index);
// }
// buah.forEach(cetakBuah)

// // anonim function
// buah.forEach(function(item, index, array){
//     console.log(`${index+1} => ${item}`);
//     console.log(`Array ${array}`)
// })

// console.log('----')
// // map,
// let angka = [1, 2, 3, 4, 5];
// let kali2 = angka.map(item => item * 2); // mengembalikan array
// // untuk pengecekan array
// console.log(kali2)

// // filter
// let even = angka.filter(item => item % 2 === 0);
// even = angka.filter(item => item > 2);
// console.log(even);

// // find memfilter angka terdekat atau index terdekatnya
// let odd = angka.find(item => item > 2);
// console.log(odd);


// let siswa = ['bob', 'pat', 'squi'];
// const isSiswa = siswa.filter(item => item.startsWith('b'));
// console.log(isSiswa);

// // metodechaning
// // [1, 2, 3, 4, 5];
// let gnp = angka.filter(item => item < 3).map(x => x * 2);
// gnp.forEach(x => console.log(x));
// console.log(gnp);
// // mengembalikan array itu bisa disimpan dalam variabel

// // function biasa dianonim
// function pangkatDua(item){
//     return item ** 2
// }
// console.log(angka.map(pangkatDua));

// // bandingkan keduanya
// let s = angka.map(function (item){
//     return item ** 2
// })

// console.log(s);




// angka = [2, 4, 6, 8, 10];
// function kaliTiga(item){
//     return item * 3;
// }
// console.log(angka.map(kaliTiga))

// // anonim function expresion
// let c = angka.map(function(item){
//     return item ** 3;
// })
// console.log(c);

// // anonim
// let d = angka.map((item) => item * 4);
// console.log(d);

// // function



// object
let mhs = [
    {Nama: "Bob", Umur:21},
    {Nama: "Pat", Umur:23},
    {Nama: "Squid", Umur:24},
    {Nama: "Plank", Umur:22},
]

// dataT = umur lebih dari 22
let dataT = [];
// dataK = umur dibawah 22
let dataK = [];

for(let i = 0; i < mhs.length ; i++){
    if(mhs[i].Umur > 22){
        dataT.push(mhs[i].Nama);
    }else {
        dataK.push(mhs[i].Nama);
    }
}

console.log(`Umur > 22: ${dataT}`);
console.log(`Umur <= 22: ${dataK}`);

// let ambilNma = mhs.filter(item => item.Umur > 23).map(item => item.Nama);
// console.log(ambilNma);

let duaTiga = mhs.filter(item => item.Umur > 22).map(item => item.Nama);
console.log(`umur dibawah 23: ${duaTiga}`);


// reduce
let { datT, datK } = mhs.reduce((acc, m) => {
    if (m.Umur > 22) acc.datT.push(m.Nama);
    else acc.datK.push(m.Nama);
    return acc;
}, { datT: [], datK: [] });

console.log(`Umur > 22: ${datT}`);
console.log(`Umur <= 22: ${datK}`);


console.log('------')
let nilaiMhs = [
    {Nama: "Kodok",
    Nilai: [80, 90, 93]
    },
    {Nama: "Kidik",
    Nilai: [85, 70, 93]
    },
    {Nama: "Kuduk",
    Nilai: [80, 75, 68]
    }
];

nilaiMhs.forEach(mhs => {
    // Hitung total
    let total = mhs.Nilai.reduce((sum, nilai) => sum + nilai, 0);

    // Hitung rata-rata
    let rata = total / mhs.Nilai.length;

    // Tampilkan hasil
    console.log(`${mhs.Nama} → Total: ${total}, Rata-rata: ${rata.toFixed(2)}`);

    // Cek pintar atau tidak
    let cT = (rata > 80) ? "Anda Pintar":"Kurang Pintar";
    console.log(cT)
});


// let angka = [1, 2, 4];
// let total = angka.reduce(function(acc, cV){
//     return acc + cV;
// })
// console.log(total);
