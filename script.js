// Sticky Navbar

window.addEventListener("scroll", () => {

const header = document.querySelector("header");

if(window.scrollY > 80){

header.style.background = "#000";
header.style.boxShadow = "0 5px 20px rgba(0,0,0,.5)";

}

else{

header.style.background = "transparent";
header.style.boxShadow = "none";

}

});


// Smooth Scroll

document.querySelectorAll("nav a").forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


// Button Animation

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

});


// Fade Animation

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll(".card,.product,.review-card").forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(50px)";

item.style.transition="1s";

observer.observe(item);

});


// Add To Cart Demo

document.querySelectorAll(".product button").forEach(btn=>{

btn.addEventListener("click",()=>{

alert("✅ Product Added To Cart");

});

});


// Search Icon

const search=document.querySelector(".fa-magnifying-glass");

if(search){

search.addEventListener("click",()=>{

alert("Search feature coming soon...");

});

}


// Wishlist Icon

const heart=document.querySelector(".fa-heart");

if(heart){

heart.addEventListener("click",()=>{

alert("Wishlist Opened ❤️");

});

}


// User Icon

const user=document.querySelector(".fa-user");

if(user){

user.addEventListener("click",()=>{

window.location.href="login.html";

});

}


// Cart Icon

const cart=document.querySelector(".fa-cart-shopping");

if(cart){

cart.addEventListener("click",()=>{

window.location.href="cart.html";

});

}
// ===============================
// TOYVERSE JAVASCRIPT
// ===============================

// Navbar Active Link
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});

// Card Hover Effect
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px) scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });

});

// Scroll Animation
const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(".card").forEach(card => {
    observer.observe(card);
});

// Contact Form
const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function(e){

        e.preventDefault();

        alert("Thank you! Your message has been sent.");

        form.reset();

    });

}

// Collection Button
document.querySelectorAll(".card button").forEach(button=>{

    button.addEventListener("click",()=>{

        alert("Opening Product Details...");

    });

});

// Scroll To Top
const topBtn = document.createElement("button");

topBtn.innerHTML="↑";

topBtn.style.position="fixed";
topBtn.style.bottom="20px";
topBtn.style.right="20px";
topBtn.style.padding="12px 16px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#ff5722";
topBtn.style.color="#fff";
topBtn.style.cursor="pointer";
topBtn.style.display="none";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});