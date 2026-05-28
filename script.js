// =========================
// REVEAL ON SCROLL
// =========================

const reveals = document.querySelectorAll(".reveal");

function revealSections() {
    reveals.forEach(section => {

        const windowHeight = window.innerHeight;
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < windowHeight - 100) {
            section.classList.add("active");
        }

    });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

// =========================
// NAVBAR SHADOW ON SCROLL
// =========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 10px 30px rgba(15,23,42,0.08)";

    } else {

        navbar.style.boxShadow = "none";

    }

});

// =========================
// MOBILE MENU
// =========================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    if (navLinks.style.display === "flex") {

        navLinks.style.display = "none";

    } else {

        navLinks.style.display = "flex";
        navLinks.style.flexDirection = "column";
        navLinks.style.position = "absolute";
        navLinks.style.top = "80px";
        navLinks.style.right = "20px";
        navLinks.style.background = "white";
        navLinks.style.padding = "20px";
        navLinks.style.borderRadius = "16px";
        navLinks.style.boxShadow =
            "0 15px 40px rgba(0,0,0,0.08)";

    }

});

// =========================
// TYPING EFFECT
// =========================

const title = document.querySelector(".hero h1");

const text =
    "Building meaningful digital experiences through code and creativity.";

let index = 0;

function typeEffect() {

    if (index < text.length) {

        title.textContent += text.charAt(index);

        index++;

        setTimeout(typeEffect, 35);

    }

}

// Uncomment if you want typing animation
// title.textContent = "";
// typeEffect();

// =========================
// FLOATING BUTTON EFFECT
// =========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("mousemove", e => {

        const rect = btn.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        btn.style.transform =
            `translateY(-4px) rotateX(${(y - 25) / 20}deg)
             rotateY(${(x - 50) / 20}deg)`;

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translateY(0)";

    });

});

// =========================
// SMOOTH SCROLL ACTIVE LINK
// =========================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});

// =========================
// HERO IMAGE PARALLAX
// =========================

const heroImage =
    document.querySelector(".hero-image img");

document.addEventListener("mousemove", e => {

    const x =
        (window.innerWidth / 2 - e.pageX) / 50;

    const y =
        (window.innerHeight / 2 - e.pageY) / 50;

    heroImage.style.transform =
        `translate(${x}px, ${y}px)`;

});
tsParticles.load("particles-js", {

    background:{
        color:"transparent"
    },

    particles:{

        number:{
            value:45
        },

        color:{
            value:"#4F9CF9"
        },

        links:{
            enable:true,
            color:"#4F9CF9",
            opacity:0.15
        },

        move:{
            enable:true,
            speed:1
        },

        opacity:{
            value:0.3
        },

        size:{
            value:2
        }

    }

});
window.addEventListener("load", () => {

    const loader =
    document.querySelector(".loader");

    loader.classList.add("hidden");

});