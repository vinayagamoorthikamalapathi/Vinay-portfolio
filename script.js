/* =========================================================
   NEXT-LEVEL PORTFOLIO JAVASCRIPT
========================================================= */


/* =========================================================
   MOBILE MENU
========================================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        // Change menu icon
        if (navLinks.classList.contains("active")) {
            menuBtn.textContent = "✕";
        } else {
            menuBtn.textContent = "☰";
        }
    });


    // Close menu when clicking a navigation link

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuBtn.textContent = "☰";

        });

    });

}


/* =========================================================
   CURRENT YEAR
========================================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================================
   TYPING EFFECT
========================================================= */

const typingElement = document.querySelector(".hero h2");

const typingText = [
    "BCA Generative AI Student",
    "AI & Machine Learning Enthusiast",
    "Web Developer",
    "Future AI Engineer"
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;


function typeEffect() {

    if (!typingElement) return;

    const currentText = typingText[textIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentText.length) {

            deleting = true;

            setTimeout(typeEffect, 1800);

            return;
        }

    } else {

        typingElement.textContent =
            currentText.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            textIndex++;

            if (textIndex >= typingText.length) {
                textIndex = 0;
            }

        }
    }

    setTimeout(
        typeEffect,
        deleting ? 45 : 90
    );
}


typeEffect();


/* =========================================================
   SCROLL REVEAL ANIMATION
========================================================= */

const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .about-container, .education-card, .contact-item"
);


revealElements.forEach(element => {

    element.classList.add("hidden");

});


const revealObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   STAGGER CARD ANIMATION
========================================================= */

const cardGroups = document.querySelectorAll(
    ".skills-container, .projects-container"
);


cardGroups.forEach(group => {

    const cards = group.children;

    Array.from(cards).forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 0.1}s`;

    });

});


/* =========================================================
   SCROLL PROGRESS BAR
========================================================= */

const progressBar = document.createElement("div");

progressBar.id = "scroll-progress";

document.body.appendChild(progressBar);


Object.assign(progressBar.style, {

    position: "fixed",

    top: "0",

    left: "0",

    width: "0%",

    height: "3px",

    background:
        "linear-gradient(90deg, #8b5cf6, #3b82f6, #06b6d4)",

    zIndex: "9999",

    transition: "width 0.1s linear",

    boxShadow:
        "0 0 15px rgba(139,92,246,0.8)"

});


window.addEventListener("scroll", () => {

    const scrollTop =
        window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const scrollPercent =
        (scrollTop / documentHeight) * 100;

    progressBar.style.width =
        `${scrollPercent}%`;

});


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navItems.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================================
   MOUSE GLOW EFFECT
========================================================= */

const mouseGlow = document.createElement("div");

mouseGlow.id = "mouse-glow";

document.body.appendChild(mouseGlow);


Object.assign(mouseGlow.style, {

    position: "fixed",

    width: "250px",

    height: "250px",

    borderRadius: "50%",

    pointerEvents: "none",

    background:
        "radial-gradient(circle, rgba(139,92,246,0.10), transparent 70%)",

    transform: "translate(-50%, -50%)",

    zIndex: "-1",

    transition:
        "left 0.15s ease, top 0.15s ease"

});


document.addEventListener("mousemove", event => {

    mouseGlow.style.left =
        `${event.clientX}px`;

    mouseGlow.style.top =
        `${event.clientY}px`;

});


/* =========================================================
   3D CARD TILT
========================================================= */

const tiltCards = document.querySelectorAll(
    ".project-card, .skill-card"
);


tiltCards.forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect =
            card.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            ((y - centerY) / centerY) * -4;

        const rotateY =
            ((x - centerX) / centerX) * 4;

        card.style.transform =
            `perspective(800px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(800px) rotateX(0) rotateY(0) translateY(0)";

    });

});


/* =========================================================
   ANIMATED NUMBER COUNTER
========================================================= */

const numberElements =
    document.querySelectorAll(".about-box strong");


function animateCounter(element) {

    const originalText =
        element.textContent.trim();

    // Only animate numbers
    if (!/^\d+$/.test(originalText)) {
        return;
    }

    const target =
        parseInt(originalText);

    let current = 0;

    const duration = 1000;

    const increment =
        target / (duration / 16);


    function updateCounter() {

        current += increment;

        if (current >= target) {

            element.textContent =
                target;

            return;

        }

        element.textContent =
            Math.floor(current);

        requestAnimationFrame(updateCounter);

    }

    updateCounter();

}


const counterObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounter(
                        entry.target
                    );

                    counterObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.8
        }

    );


numberElements.forEach(element => {

    counterObserver.observe(element);

});


/* =========================================================
   BACK TO TOP BUTTON
========================================================= */

const topButton =
    document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);


Object.assign(topButton.style, {

    position: "fixed",

    right: "25px",

    bottom: "25px",

    width: "45px",

    height: "45px",

    borderRadius: "50%",

    border: "1px solid rgba(139,92,246,0.4)",

    background: "rgba(15,15,25,0.8)",

    color: "white",

    fontSize: "20px",

    cursor: "pointer",

    opacity: "0",

    visibility: "hidden",

    transform: "translateY(20px)",

    transition: "0.3s",

    backdropFilter: "blur(10px)",

    zIndex: "999"

});


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topButton.style.opacity = "1";

        topButton.style.visibility =
            "visible";

        topButton.style.transform =
            "translateY(0)";

    } else {

        topButton.style.opacity = "0";

        topButton.style.visibility =
            "hidden";

        topButton.style.transform =
            "translateY(20px)";

    }

});


topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* =========================================================
   PAGE LOAD ANIMATION
========================================================= */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


/* =========================================================
   PREVENT EMPTY LINKS
========================================================= */

document.querySelectorAll('a[href="#"]').forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

    });

});


/* =========================================================
   CONSOLE MESSAGE
========================================================= */

console.log(
    "%c Welcome to Vinay's Portfolio 🚀 ",
    "background: #8b5cf6; color: white; padding: 10px; border-radius: 8px; font-weight: bold;"
);