
let companies = [
    {nama: 'Company One',bidang: "kecantikan", start: 1990, end: 2000},
    {nama: 'Company Two',bidang: "otomotif", start: 2000, end: 2010},
    {nama: 'Company Three',bidang: "kecantikan", start: 1980, end: 2000},
    {nama: 'Company Four',bidang: "minuman", start: 1983, end: 2000},
    {nama: 'Company Five',bidang: "makanan", start: 1988, end: 2003},
    {nama: 'Company Six',bidang: "kecantikan", start: 1999, end: 2000},
    {nama: 'Company Seven',bidang: "kesehatan", start: 2000, end: 2005}
]

let age = [2, -3, 1, 4, -5, 5, 10];
// let filter

// let test = companies.filter(function(item){
//     return (item.start > 1995 && item.end <= 2005) ? item.nama : ""
// })

let bidang = companies.filter(item => item.bidang === "kecantikan" && item.start > 1990);
// find
let tahunMulai = companies.find(item => item.start > 1990);
let bidangFind = companies.find(item => item.bidang === "kecantikan");

// map
let cekAge = age.map(item => item * 2);
let pangkatTiga = age.map(item => item ** 3);
let kurangdua = pangkatTiga.map(item => item - 2)



// forEach
// for(let i = 0; i < age.length; i++){
//     console.log(age[i]);
// }

// age.forEach(element => {
//     console.log(element);
// });

// let gjl = [];
// // filter
// let ganjil = age.filter(function(item){
//     if(item > 3){
//         return gjl.push(item)
//     }
// })
// console.log(ganjil);


let gjl = [];

let ganjil = age.filter(function(item) {
    console.log("Memeriksa item:", item);

    if (item > 3) {
        let hasilPush = gjl.push(item);
        console.log("  -> Push ke gjl, hasil push:", hasilPush, " | gjl sekarang:", gjl);
        return hasilPush; // angka ini jadi 'true'
    }

    console.log("  -> Tidak masuk");
    return false;
});

console.log("\nHasil akhir:");
console.log("gjl:", gjl);
console.log("ganjil:", ganjil);


// let tiga = age.filter(item => item > 3)
// console.log(tiga);

//sort
// let urutan = [2, 3, 1, 5, 10, 7];
// let diurutkan = gjl.sort((a, b) => a - b);
// console.log(diurutkan);

// let mengurutkan = urutan.sort(function(a, b){
//     return a - b;
// });
// console.log(mengurutkan);