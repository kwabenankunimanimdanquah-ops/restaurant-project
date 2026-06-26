// ===============================
// Flavor Haven Restaurant
// script.js
// ===============================

// Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("nav ul");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});

// ===============================
// Menu Filter
// ===============================

const filterButtons = document.querySelectorAll(".filter");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        menuItems.forEach(item => {

            if(filter === "all"){

                item.style.display = "block";

            }else{

                if(item.classList.contains(filter)){
                    item.style.display = "block";
                }else{
                    item.style.display = "none";
                }

            }

        });

    });

});

// ===============================
// Navbar Scroll Effect
// ===============================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        navbar.style.background = "rgba(255,87,34,.95)";
        navbar.style.padding = "14px 8%";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.2)";

    }else{

        navbar.style.background = "rgba(255,255,255,.15)";
        navbar.style.padding = "18px 8%";
        navbar.style.boxShadow = "none";

    }

});

// ===============================
// Back To Top
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

// ===============================
// Scroll Reveal Animation
// ===============================

const reveals = document.querySelectorAll(
".about,.featured,.menu-section,.contact,.card,.menu-item"
);

function reveal(){

    reveals.forEach(element=>{

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

reveals.forEach(item=>{

    item.style.opacity = "0";
    item.style.transform = "translateY(60px)";
    item.style.transition = ".8s";

});

window.addEventListener("scroll", reveal);
reveal();

// ===============================
// Hero Button Animation
// ===============================

const buttons = document.querySelectorAll(".btn,.btn2");

buttons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform = "translateY(-6px) scale(1.05)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform = "translateY(0) scale(1)";

    });

});

// ===============================
// Floating Cards Effect
// ===============================

const cards = document.querySelectorAll(".card,.menu-item");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.transform =
        `rotateX(${-(y-150)/30}deg)
         rotateY(${(x-150)/30}deg)
         scale(1.04)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = "rotateX(0) rotateY(0) scale(1)";

    });

});

// ===============================
// Active Navigation Link
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const top = section.offsetTop - 150;

        if(scrollY >= top){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});