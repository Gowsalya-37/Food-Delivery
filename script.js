
let cartCount = 0;

function addToCart() {

    cartCount++;

    document.getElementById("cart-count").innerText = cartCount;

    alert("🍔 Item added to cart successfully!");
}

const searchInput = document.getElementById("search");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let filter = this.value.toLowerCase();

        let cards = document.querySelectorAll(".food-card");

        cards.forEach(function(card){

            let title = card.querySelector("h3").innerText.toLowerCase();

            if(title.includes(filter)){

                card.style.display = "block";

            }
            else{

                card.style.display = "none";

            }

        });

    });

}

const orderBtn = document.querySelector(".btn");

if(orderBtn){

orderBtn.addEventListener("click",function(){

document.getElementById("menu").scrollIntoView({

behavior:"smooth"

});

});

}

document.querySelectorAll(".nav-links a").forEach(function(link){

link.addEventListener("click",function(e){

e.preventDefault();

let target=this.getAttribute("href");

document.querySelector(target).scrollIntoView({

behavior:"smooth"

});

});

});


const form=document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("✅ Thank you! Your message has been sent successfully.");

form.reset();

});

}


window.onload=function(){

setTimeout(function(){

alert("🍕 Welcome to FoodExpress!\nEnjoy Delicious Food.");

},600);

};

const buttons=document.querySelectorAll("button");

buttons.forEach(function(btn){

btn.addEventListener("mouseover",function(){

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseout",function(){

btn.style.transform="scale(1)";

});

});


window.addEventListener("scroll",function(){

const header=document.querySelector("header");

if(window.scrollY>80){

header.style.background="#e64a19";

}
else{

header.style.background="#ff5722";

}

});


const offers=document.querySelectorAll(".offer");

offers.forEach(function(card){

card.addEventListener("mouseenter",function(){

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",function(){

card.style.transform="translateY(0px)";

});

});


const foodCards=document.querySelectorAll(".food-card");

foodCards.forEach(function(card){

card.addEventListener("click",function(){

card.style.boxShadow="0 0 30px rgba(255,87,34,.5)";

setTimeout(function(){

card.style.boxShadow="0 10px 25px rgba(0,0,0,.1)";

},300);

});

});


const footer=document.querySelector("footer p:last-child");

if(footer){

footer.innerHTML="© "+new Date().getFullYear()+" FoodExpress. All Rights Reserved.";

}