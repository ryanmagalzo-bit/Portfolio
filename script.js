
// GET ALL NAVIGATION BUTTONS
const navLinks = document.querySelectorAll(".nav-link");

// GET ALL WEBSITE SECTIONS
const pages = document.querySelectorAll(".page");

// FUNCTION TO SHOW SELECTED PAGE
function showPage(pageName) {

    // Hide all sections
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Remove active style from all navigation buttons
    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    // Show selected section
    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Highlight selected navigation button
    const selectedLink = document.querySelector(
        `.nav-link[data-page="${pageName}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    // Return to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// NAVIGATION CLICK EVENTS
navLinks.forEach(link => {

    link.addEventListener("click", function() {

        const pageName = this.getAttribute("data-page");

        showPage(pageName);

    });

});

// HOME BUTTONS
const pageButtons = document.querySelectorAll("[data-go]");

pageButtons.forEach(button => {

    button.addEventListener("click", function() {

        const pageName = this.getAttribute("data-go");

        showPage(pageName);

    });

});

// CONTACT FORM DEMONSTRATION
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const formMessage = document.getElementById("formMessage");

    formMessage.textContent =
        "Thank you, " + name + "! Your message was received in this demo.";

    contactForm.reset();

});
