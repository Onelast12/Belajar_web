// function salam(nama, lanjut) {
//     console.log("Halo " + nama);
//     lanjut(); // panggil fungsi callback
// }

// function selesai() {
//     console.log("Sudah selesai menyapa.");
// }

// salam("Budi", selesai);
// // anonim function == tidak punya nama function
// salam("ani", function(){
//     console.log("Ani juga menyapa ya!");
// })

// console.log("mulai");
// setTimeout(() => {
//     console.log("Tunggu jalan setelah 2 detik (callback)");
// }, 2000);

// console.log("selesai");


function jalankan(callback){
    console.log("Sebelum");
    callback();
    console.log("Setelah");
}

function halo(){
    console.log("Halo dunia!");
}
jalankan(halo);

/* kenapa callback penting
1. biar kode asynchronous tetap bisa jalan dengan benar.
2. menghindari blocking (program berhenti menunggu)
3. banyak dipakai dinode.js (misalnua baca file. query database, request HTTP)
*/


