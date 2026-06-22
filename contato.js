// HEADER

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background = "rgba(12,12,12,.95)";
        header.style.boxShadow = "0 10px 40px rgba(0,0,0,.35)";

    }else{

        header.style.background = "rgba(12,12,12,.65)";
        header.style.boxShadow = "none";

    }

});


// FADE IN

const fadeElements = document.querySelectorAll(".fade");

const fadeIn = () => {

    fadeElements.forEach((element) => {

        const top = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if(top < windowHeight - 80){

            element.classList.add("show");

        }

    });

};

window.addEventListener("scroll", fadeIn);

fadeIn();


// PARALLAX

const bg1 = document.querySelector(".bg1");
const bg2 = document.querySelector(".bg2");

window.addEventListener("mousemove", (e) => {

    let x = e.clientX / window.innerWidth;
    let y = e.clientY / window.innerHeight;

    bg1.style.transform = `
        translate(
            ${x * -40}px,
            ${y * -40}px
        )
    `;

    bg2.style.transform = `
        translate(
            ${x * 40}px,
            ${y * 40}px
        )
    `;

});


// FLOATING CARDS

const cards = document.querySelectorAll(".hero-card, .info-card");

cards.forEach((card, index) => {

    card.animate([

        {
            transform:"translateY(0px)"
        },

        {
            transform:"translateY(-10px)"
        },

        {
            transform:"translateY(0px)"
        }

    ],{

        duration:3000 + (index * 300),
        iterations:Infinity

    });

});


// BUTTON EFFECT

const button = document.querySelector("button");

button.addEventListener("mousemove", (e) => {

    const rect = button.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    button.style.background = `
    radial-gradient(
        circle at ${x}px ${y}px,
        #a48bff,
        #7c5cff 40%
    )
    `;

});

button.addEventListener("mouseleave", () => {

    button.style.background = "#7c5cff";

});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            return;
        }

        const phone = "5511999999999";
        const text = `Olá, sou ${name}.%0AEmail: ${email}%0AAssunto: ${subject}%0A%0A${message}`;
        const whatsappUrl = `https://wa.me/${phone}?text=${text}`;

        window.open(whatsappUrl, "_blank");
    });
}

// PARTICLES

for(let i = 0; i < 30; i++){

    const particle = document.createElement("div");

    particle.classList.add("particle");

    document.body.appendChild(particle);

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = Math.random() * 100 + "vh";

    particle.style.width = Math.random() * 5 + 2 + "px";
    particle.style.height = particle.style.width;

    particle.style.animationDuration =
    (Math.random() * 10 + 6) + "s";

}

// Mobile back button handler (only on contato page)
const mobileBackBtn = document.getElementById('mobileBackBtn');
if (mobileBackBtn) {
    mobileBackBtn.addEventListener('click', () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = 'index.html';
        }
    });
}