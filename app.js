/* ----- MENU ----- */
let menu = document.querySelector("#menu");
let nav = document.querySelector(".nav");

menu.onclick = () => {
    nav.classList.toggle("active");
};

/* ----- TYPED JS ----- */
var typed = new Typed(".multiple", {
    strings: ["développeur web", "développeur mobile", "secretaire bureautique"],
    typeSpeed: 70,
    backSpeed: 70,
    loop: true
});

/* ----- SCROLLREVEAL ----- */
ScrollReveal().reveal('.home .contenu', { delay: 200, origin: 'left', distance: '50px' });
ScrollReveal().reveal('.home .image', { delay: 400, origin: 'right', distance: '50px' });

ScrollReveal().reveal('.service-box', { interval: 200 });
ScrollReveal().reveal('.portfolio-box', { interval: 200 });
ScrollReveal().reveal('.propos-content', { origin: 'right', distance: '40px' });
ScrollReveal().reveal('.propos-image', { origin: 'left', distance: '40px' });
