let teks = `baris pertama
baris kedua
baris ketiga dibuat menggunakan backstick tanpa \\n"`

console.log(teks)

let umur = 20;
let tidakBackStick = "Umur saya adalah " + umur + " tahun";
let menggunakanBackStick = `Umur saya adalah ${umur} tahun`
console.log(tidakBackStick);
console.log(menggunakanBackStick);


let harga = 2000000;
console.log(harga.toLocaleString("id-ID"));