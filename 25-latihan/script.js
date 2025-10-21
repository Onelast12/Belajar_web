




function test(){
    const kotak = document.querySelector("div.box");
    kotak.classList.toggle('size');
    setTimeout(() => {
        kotak.classList.toggle("red");
    }, 700);
}