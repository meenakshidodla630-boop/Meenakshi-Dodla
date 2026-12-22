/* =====================================
   THEME TOGGLE
===================================== */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const root = document.documentElement;


// Load saved theme or use system preference

function getInitialTheme() {

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme) {

        return savedTheme;

    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

}


// Apply theme

function applyTheme(theme) {

    root.setAttribute("data-theme", theme);

    themeIcon.textContent = theme === "dark" ? "☀" : "◐";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
    );

    document
        .querySelector('meta[name="theme-color"]')
        .setAttribute(
            "content",
            theme === "dark" ? "#121815" : "#F6F1E7"
        );

}


// Initial theme

let currentTheme = getInitialTheme();

applyTheme(currentTheme);


// Toggle theme

themeToggle.addEventListener("click", () => {

    currentTheme = currentTheme === "light" ? "dark" : "light";

    applyTheme(currentTheme);

    localStorage.setItem("portfolio-theme", currentTheme);

});



/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close mobile menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


// Close menu when a navigation link is clicked

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close menu with Escape

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.focus();

    }

});



/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// Show all elements immediately if reduced motion is enabled

if (prefersReducedMotion.matches) {

    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

} else {

    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach((element) => {

        observer.observe(element);

    });

}



/* =====================================
   SMOOTH SCROLL
===================================== */

const allAnchorLinks = document.querySelectorAll(
    'a[href^="#"]'
);


allAnchorLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (targetId === "#") {

            return;

        }

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({

                behavior: prefersReducedMotion.matches
                    ? "auto"
                    : "smooth",

                block: "start"

            });

        }

    });

});



/* =====================================
   YEAR / FOOTER READY
===================================== */

// Keep the website ready for future enhancements.

console.log("Dodla Meenakshi Portfolio Loaded Successfully.");