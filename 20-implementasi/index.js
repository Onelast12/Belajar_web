
const namaFunction = (nama) => `nama saya adalah ${nama}`

console.log(namaFunction('bob'));

let fruits = ['apple', 'banana', 'avocado'];

fruits.forEach(item => console.log(item));
fruits.map(item => console.log(item));
let x = fruits.map(item => item);

// let angka = [1, 2, 3, 4, 5, 6];
// let kali2 = angka.filter(item => item % 2 === 0).map(item => item * 2);
// console.log(kali2)

let angka =  [1, 2, 3, 4, 5];
for(let i =0; i < angka.length; i++){
  if(angka[i] > 2){
    console.log(angka[i]);
  }
}

angka.filter(item => item > 2).forEach(item => console.log(item))
// console.log(angka);
console.log("----")
angka.forEach(function(e){
  // console.log(e * 2);
})
// tidak menghasil array baru


let add = function(a, b){
  return a + b
}
console.log(add(2, 3))

let dataSatu = [1, 2, 3, 4];
let dataDua = [];

// for(let i = 0; i < dataSatu.length; i++){
//   console.log(dataDua.push(i))
// }

let tes = dataSatu.map(function(e){
  return dataDua.push(e * 2)
});
console.log(dataDua);
console.log(dataSatu);

let data = ["satu", "dua", "tiga", 'empat'];

// for(let i = 0; i < data.length; i++){
//   console.log(data[i])
// }

// data.forEach(item => console.log(item));


let odd = [];
let even = [];

for(let i =0; i <= 10; i++){
  if(i % 2 === 0){
    odd.push(i)
  }else{
    even.push(i)
  }
}

console.log(odd)
console.log(even)

let total = [1, 3, 5];
let angk = total.reduce(function(acc, e){
  return acc + e
})

console.log(angk)

let datas = [
  {nama: 'bob', nilai:80},
  {nama: 'pat', nilai:90}
]


let nilaiSiapa = datas.filter(d => d.nilai > 80).map(d => d.nama);
console.log(nilaiSiapa);


let sNi = datas.map(d => ({nama: d.nama, nilai: d.nilai})).filter(d => d.nilai > 80).map(d => d.nama);

console.log(sNi);