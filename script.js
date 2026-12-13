
/* =========================================
   AN NISSA ACADEMY
   JavaScript Functionality
========================================= */

// 1. MOBILE MENU TOGGLE

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        navigation.classList.toggle("active");

        // Change menu icon
        if (navigation.classList.contains("active")) {
            menuToggle.innerHTML = "✕";
            menuToggle.setAttribute("aria-expanded", "true");
        } else {
            menuToggle.innerHTML = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });

}

// 2. CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation?.classList.remove("active");

        if (menuToggle) {
            menuToggle.innerHTML = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });

});

// 3. WHATSAPP COURSE ENQUIRY

const whatsappNumber = "917028185852";

const enquiryButtons = document.querySelectorAll(".enquire-btn");

enquiryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Get course name from HTML
        const courseName = button.getAttribute("data-course");

        // Create WhatsApp message
        const message =
            "Assalamualaikum! Hame " +
            courseName +
            " course karna hai.\n\n" +

            "Kya hum 3-day free demo join kar sakte hain?\n\n" +

            "Barah-e-karam course ki duration, fees, class timing aur admission process bata dijiye.\n\n" +

            "JazakAllah Khair.";

        // Convert message into URL format
        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(message);

        // Open WhatsApp
        window.open(whatsappURL, "_blank");

    });

});

// 4. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

} else {

    // Fallback for older browsers
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}

// 5. SMOOTH SCROLL FOR INTERNAL LINKS

const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetID = link.getAttribute("href");

        if (!targetID || targetID === "#") return;

        const targetElement = document.querySelector(targetID);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

// 6. CURRENT YEAR IN FOOTER

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// 7. WEBSITE LOADED MESSAGE

window.addEventListener("load", function () {

    document.body.classList.add("website-loaded");

    console.log("An Nissa Academy website loaded successfully.");

});