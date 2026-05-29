function showCategory(category){

let cards = document.querySelectorAll(".card");

cards.forEach(card => {

if(category == "all"){
card.style.display = "block";
}

else if(card.classList.contains(category)){
card.style.display = "block";
}

else{
card.style.display = "none";
}

});

}

let cartCount = 0;

const buttons = document.querySelectorAll(".card button");

buttons.forEach(button => {

let added = false;

button.addEventListener("click", () => {

if(!added){

cartCount++;

document.getElementById("cart-count").innerText = cartCount;

button.innerText = "Remove";

button.style.background = "red";

added = true;

}

else{

cartCount--;

document.getElementById("cart-count").innerText = cartCount;

button.innerText = "Add";

button.style.background = "#a855f7";

added = false;

}

});

});