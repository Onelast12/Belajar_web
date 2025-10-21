// timing function adalah alat di javascript untuk menunda atau mengatur kapan suatu kode dijalankan.

/*
setTimeout menjalankan kode sekali setelah jeda tertentu.
setTimeout(fungsi, waktu_dalam_ms) 1000ms = 1detik

setInterval menjalankan kode berulang-ulang setiap jeda tertentu.
setInterval(fungsi, waktu_dalam_ms) 1000ms = 1detik

*/

// setTimeout
// setTimeout(() => {
//     console.log("Selamat belajar timing ini akan muncul 3 detik")
// }, 3000);

// setInterval(() => {
//     console.log("muncul setiap 1 detik")
// }, 1000);

// let timer = setInterval(function(){
//     console.log("Tiap 1 detik");
// }, 1000);


// // clearTimeout(id) batalkan sebelum waktunya
// // clearInterval(id) hentikan setInterval

// setTimeout(() => {
//     clearInterval(timer);
//     console.log("Berhenti setelah 5 detik")
// }, 5000);


// console.log("Mulai");

// setTimeout(() => {
//     console.log("Halo setelah 2 detik");
// }, 2000);

// console.log("Selesai");


let span = document.querySelector("span");


let sekarang = new Date();

let jam = sekarang.getHours();     // jam (0 - 23)
let menit = sekarang.getMinutes(); // menit (0 - 59)



let target = new Date("2025-08-16 09:35:00"); // waktu target


let timerId = setInterval(() => {
    let sekarang = new Date();
    let selisih = target - sekarang; // hasil dalam milidetik

    if (selisih <= 0) {
        clearInterval(timerId);
        span.textContent = "Waktu Habis!";
        return;
    }

    let hari = Math.floor(selisih / (1000 * 60 * 60 * 24));
    let jam = Math.floor((selisih % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let menit = Math.floor((selisih % (1000 * 60 * 60)) / (1000 * 60));
    let detik = Math.floor((selisih % (1000 * 60)) / 1000);

    span.textContent = `${hari} Hari ${jam} Jam ${menit} Menit ${detik} Detik`;
}, 1000);




// console.log(`Jam: ${jam}, Menit: ${menit}, Detik: ${detik}`);
