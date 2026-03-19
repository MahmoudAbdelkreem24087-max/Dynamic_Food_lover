// offer section js
let items = document.querySelector(".items");
let prev = document.querySelector(".prev");
let next = document.querySelector(".next");
let index = 0;
function slide(to){
    let total = items.children.length;
    index = ( index + to + total )%total;
    items.style.transform=`translateX(-${index*100}%)` ;
}
next.onclick = () => slide(1);
prev.onclick = () => slide(-1);
setInterval(()=> slide(1),5000);





