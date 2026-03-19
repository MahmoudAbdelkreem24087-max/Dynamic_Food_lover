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




