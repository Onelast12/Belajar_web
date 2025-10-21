for (let i = 0; i < 5; i++) {
  console.log(i);
}


console.log("---")
for(let x = 0; x < 6; x++) {
  console.log(x);
  if(x === 3) {
    console.log("berhenti di tiga");
    break
  }
}

console.log("-----");

for(let y = 0; y < 10; y++) {
  console.log(y);
  if(y === 3) {
    continue
  }
  console.log("ini dilewati ditiga")
}

console.log("------")
for(let u = 0; u < 10; u++){
  console.log((u % 2 == 0) ? "Genap" : "Ganjil");
}