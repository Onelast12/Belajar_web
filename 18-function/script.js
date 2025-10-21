

// function
function namaSaya(){
    console.log(`Nama saya adalah`);
}
namaSaya();

// function parameter
function sapaSaya(teks){ // parameter
    console.log(teks);
}
sapaSaya("Selamat Datang!"); // argumen

// function parameter default
function ucapanSelamat(e = "Malam"){
    console.log(`Selamat ${e}`);
}
ucapanSelamat();
ucapanSelamat("Siang");
ucapanSelamat("Pagi");

// function


// Arrow Function
const nama = (e) => `Nama ${e}`;

console.log(nama("Balll"));


// for(let i = 0; i < 5; i++) {

// }


function cekBilangan(i = 5){
    if(typeof i === 'string'){
        return "Yang anda masukan tipe datanya String"
    }else if(typeof i === 'number') {
        if(i <= 10){
            return (i % 2 === 0) ? "Genap" : "Ganjil"
        } else{
            return "Tidak boleh lebih dari 10";
        }
    }
}

console.log(cekBilangan(10));

function namaKamu(){
    console.log("Selamat Malem");
}

namaKamu();


function tekan() {
    const list = document.getElementById("heading")
    list.classList.add("blue");
    // jika classnya ada maka dihapus jika class tidak ada maka dibuat
    console.log(list.textContent)
    console.log(list)
}


// function Expression
// didefinisikan dulu agar bisa dipanggil
let tampilkanPesan = function () {
    return 2 + 4
}
// alert(tampilkanPesan())
 
//rekursif
function faktorial(n){
    if(n === 1) {
        return 1;
    }
    return n * faktorial(n-1);
}
console.log(faktorial(5));

function an(){
    this.nama = 'bob';
    this.age = 23;
    return `Hai ${this.nama}`
}
console.log(an());

const user = {
    nama: "Budi",
    umur: 24,
    sapa: function() {
        console.log("Halo " + this.umur);
    }
};

user.sapa(); // Halo Budi