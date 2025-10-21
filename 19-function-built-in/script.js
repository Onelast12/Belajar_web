
let m = Math.random() * 5 * 1;
console.log(m)

// floor
console.log(Math.floor(2.9))// kelubatan kebawah
console.log(Math.round(3.4))// jika < .4 maka kebawah jika > .5 keatas
console.log(Math.ceil(5.3)) // kebulatan keatas

console.log(Math.pow(2, 4)); // perpangkatan
console.log(Math.ceil(Math.random() * 1 * 3))

// ceil kebulatan keatas, round kebulatan kebawah dan keatas, floor kebulatan kebawah.
// random angka accak
function angkaAcak(x, y){
    return Math.floor(Math.random() * x * y);
}

console.log(angkaAcak(6, 1));

const nA = (x, y) => Math.pow(x, y);
console.info(nA(2, 4));

function listRandom(){
    let fruits = ['apple', 'manggo', 'pineapple', 'avocado'];
    let num = Math.round(Math.random() * (fruits.length - 1) * 1)
    const span = document.getElementById("span");
    span.innerText = fruits[num];
}
listRandom()