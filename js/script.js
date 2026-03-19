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










var BtnClose = document.getElementById("close");
var nextBtn = document.getElementById("next");
var prevBtn = document.getElementById("prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var images = document.querySelectorAll(".img-gallery img");


var imagesArr = [];

for (var i = 0; i < images.length; i++) {
   imagesArr.push(images[i]);
}

var currentIndex = 0;


function showImage(index) {
    boxItem.style.backgroundImage = "url(" + imagesArr[index].src +")";
}




for (var j = 0; j < imagesArr.length; j++) {(function (j) {
imagesArr[j].addEventListener("click", function () {
    BoxContainer.style.display = "flex";
    currentIndex = j;
    showImage(currentIndex);

});
})
    (j);
}


BtnClose.addEventListener("click", function () {
BoxContainer.style.display = "none";
});


nextBtn.addEventListener("click", function () {
currentIndex++;
    if (currentIndex === imagesArr.length) {
       currentIndex = 0;
    }
    showImage(currentIndex);
});


prevBtn.addEventListener("click", function () {
currentIndex--;

  if (currentIndex < 0) {
      currentIndex = imagesArr.length - 1;
  }
   showImage(currentIndex);

});


BoxContainer.addEventListener("click", function (event) {
   if (event.target === BoxContainer) {
   BoxContainer.style.display = "none";
   }


});








var arr=[
    {name:"Lasal Salad",price:"$18.00" ,img:"images/food1.png",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Jumbo carab",price:"$18.00" ,img:"images/food2.png",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Koktail jouse",price:"$18.00" ,img:"images/food3.png",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Capo steak",price:"$18.00" ,img:"images/food4.png",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Oraganic fruit salad",price:"$18.00" ,img:"images/food5.png",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Cheese pizza",price:"$18.00" ,img:"images/food6.png",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Kofta meat",price:"$18.00" ,img:"images/food7.jpeg",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Spanish pies",price:"$14.00" ,img:"images/food8.jpeg",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Cheese tost",price:"$120.00" ,img:"images/food9.jpeg",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Fruit salad",price:"$99.00" ,img:"images/food10.jpeg",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Chickin shawirma",price:"$18.00" ,img:"images/food11.jpeg",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." },
    {name:"Mega cheese pizza",price:"$78.00" ,img:"images/food12.jpeg",description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo." }
];



var item1 = document.getElementById("item-1");
var item2 = document.getElementById("item-2");




    for(let i = 0 ; i < 6 ; i++ ){
    item1.innerHTML +=`
   
<div class="content-1">
  <div class="img">
     <img class="image" src="${arr[i].img}" alt="img">
  </div>
 <div class="content-2"> 
  <div class="content-3">
    <h3>${arr[i].name}</h3>
    <p>${arr[i].price}</p>
  </div>
  <p class="p">${arr[i].description}</p>
 <div> 
  
<div>

 `

}

 for(let i = 6 ; i < 12 ; i++ ){
     item2.innerHTML += `
<div class="content-1">
  <div class="img">
     <img class="image" src="${arr[i].img}" alt="img">
  </div>
 <div class="content-2"> 
   <div class="content-3">
     <h3>${arr[i].name}</h3>
     <p>${arr[i].price}</p>
   </div>
   <p class="p">${arr[i].description}</p>
 <div>
</div>

 `

}







document.getElementById("form").addEventListener("submit",function(e){
    e.preventDefault();
let name= document.getElementById("name").value;
let email= document.getElementById("email").value;
let  subject= document.getElementById("subject").value;
let nameError=document.getElementById("name-error");
let emailError=document.getElementById("email-error");
let subjectError=document.getElementById("subject-error");
let valid = true ;

if(name===""){
    nameError.innerHTML ="please enter your name"
    nameError.style.color = "red"
    valid=false
}
else if(name.length > 15 || name.length < 3){
    nameError.innerHTML ="Name must be 3-15 charset"
    nameError.style.color = "red"
    valid=false
}
else{
    nameError.style.display ="none"
}

if(email===""){
    emailError.style.color = "red"
    emailError.innerHTML ="please enter your email"
    valid=false
}
else if(email.indexOf("@")===-1||email.indexOf(".")===-1){
     
    emailError.innerHTML ="please enter a valid email"
    emailError.style.color = "red"
    valid=false
}
else{
    emailError.style.display ="none"
}
if(subject===""){
    subjectError.innerHTML = "please fill this field"
    subjectError.style.color = "red"

}
else{
    subjectError.style.display ="none"
}

});





