let products=[


{
name:"Laptop",
price:50000,
img:"https://m.media-amazon.com/images/I/71TPda7cwUL._SL1500_.jpg"
},


{
name:"Mobile",
price:15000,
img:"https://m.media-amazon.com/images/I/71dEY4Neo3L._SL1500_.jpg"
},


{
name:"Earphone",
price:1200,
img:"https://m.media-amazon.com/images/I/51K4qKj6fBL._SL1500_.jpg"
},


{
name:"Bluetooth Speaker",
price:2500,
img:"https://m.media-amazon.com/images/I/81D4H2y0rGL._SL1500_.jpg"
},


{
name:"Headphone",
price:3000,
img:"https://m.media-amazon.com/images/I/61CGHv6kmWL._SL1500_.jpg"
},


{
name:"Tablet",
price:20000,
img:"https://m.media-amazon.com/images/I/71LqY8nQ7RL._SL1500_.jpg"
},


{
name:"Charger",
price:800,
img:"https://m.media-amazon.com/images/I/61m4XG3yZDL._SL1500_.jpg"
}


];



let cart=[];
let orders=[];



function login(){


let name=username.value;
let role=document.getElementById("role").value;


if(name==""){
alert("Enter username");
return;
}


loginBox.style.display="none";

app.style.display="block";


user.innerHTML=name;


showProducts();


if(role=="Admin"){

adminPanel.style.display="block";

}


}



function showProducts(){


productsDiv=document.getElementById("products");

productsDiv.innerHTML="";


products.forEach((p,i)=>{


productsDiv.innerHTML+=`

<div class="card">

<img src="${p.img}">

<h3>${p.name}</h3>

<p>₹${p.price}</p>


<button onclick="addCart(${i})">
Add Cart
</button>


</div>


`;

});


}



function addCart(i){

cart.push(products[i]);

showCart();

}



function showCart(){

cartBox=document.getElementById("cart");

cartBox.innerHTML="";


cart.forEach(x=>{

cartBox.innerHTML+=`

<p>${x.name} - ₹${x.price}</p>

`;

});


}



function checkout(){


if(cart.length==0){

alert("Cart Empty");
return;

}


orders.push("Order Placed Successfully");


cart=[];

showCart();

showOrders();


}



function showOrders(){


ordersBox=document.getElementById("orders");

ordersBox.innerHTML="";


orders.forEach(o=>{


ordersBox.innerHTML+=`

<div class="card">

${o}

</div>

`;

});


}



function addProduct(){


products.push({

name:pname.value,

price:pprice.value,

img:"https://via.placeholder.com/150"

});


showProducts();


}