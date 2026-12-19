
// Display a welcome message in the browser console
console.log("Welcome to Prajeta's Portfolio!");

// Highlight the navigation link for the current section
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

// Smooth scrolling for navigation links
navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Update footer year automatically
const footerYear = new Date().getFullYear();
const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${footerYear} Prajeta S. All rights reserved.`;
}
