let i = 1;

while (i <= 5) {
    console.log(`Perulangan ke: ${i}`);
    i++; // penting! kalau tidak, loop tak berakhir
}

let x = 0;
while(x < 20) {
    let cek = (x % 2 === 0) ? `${x} -> Genap` : `${x} -> Ganjil`;
    console.log(cek);
    x++
}

let v = 0;
let mak = 10;
// break memaksa program berhenti..
while(v < mak) {
    if(v === 3) {
        break; // paksa berhenti atau paksa false
    }
    console.log(v);
    v++
}

// continue melewati iterasi berlaku menggunakan statment
let z = 0;
while (z < 10) {
    z++;
    if (z % 2 === 0) {
        continue; // Lewati jika genap
    }
    console.log(`Bilangan ganjil: ${z}`);
}

// while else.


// nested while adalah while bersarang coy
let baris = 1;

while (baris <= 3) {
  let kolom = 1;
  let hasil = "";
  while (kolom <= 5) {
    hasil += "* ";
    kolom++;
  }
  console.log(hasil);
  baris++;
}
