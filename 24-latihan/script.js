
// latihan

const data = [
    {alamat: "One", start: 2016, end: 2022},
    {alamat: "Two", start: 2018, end: 2020},
    {alamat: "Three", start: 2020, end: 2025},
];

let mulai = data.filter(item => item.end - item.start >= 6);
// console.log(mulai);
const nilai = [23, 25, 40, 41, 22, 33];
let mencari = nilai.map(item => item);
// console.log(mencari);

let lebih = nilai.filter(item => item > 25);
console.log(lebih);

const angka = [1, 2, 3, 10, 4, 5];
let kaliDua = angka.reduce((accu, curent) => accu + curent);

console.log(Math.max(...angka));
console.log(Math.random(angka));
console.log(Math.min(...angka));