// ToDo

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask(){

let input=document.getElementById("taskInput");

if(input.value==="") return;

tasks.push(input.value);

localStorage.setItem("tasks",JSON.stringify(tasks));

input.value="";

showTasks();

}

function showTasks(){

let list=document.getElementById("taskList");

list.innerHTML="";

tasks.forEach((task,index)=>{

list.innerHTML+=`
<li>
${task}
<button onclick="deleteTask(${index})">Delete</button>
</li>
`;

});

}

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem("tasks",JSON.stringify(tasks));

showTasks();

}

showTasks();


// Products

const products=[
{name:"Cricket",category:"Sports",price:7000,rating:4.8},
{name:"Hockey",category:"Sports",price:8000,rating:4.6},
{name:"Shoes",category:"Fashion",price:3000,rating:4.2},
{name:"T-Shirt",category:"Fashion",price:800,rating:4.0}
];

function displayProducts(){

let filter=document.getElementById("filter").value;

let sort=document.getElementById("sort").value;

let data=[...products];

if(filter!="All"){
data=data.filter(p=>p.category===filter);
}

if(sort=="price"){
data.sort((a,b)=>a.price-b.price);
}

if(sort=="rating"){
data.sort((a,b)=>b.rating-a.rating);
}

let output="";

data.forEach(p=>{

output+=`
<div>
<h3>${p.name}</h3>
<p>Category: ${p.category}</p>
<p>Price: ₹${p.price}</p>
<p>Rating: ⭐${p.rating}</p>
</div>
`;

});

document.getElementById("productList").innerHTML=output;

}

displayProducts();