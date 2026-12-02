
/* =========================
   NAVIGATION MENU
========================= */

const navigationMenu = document.querySelector("#navigation-menu");

const navigationLinks = document.querySelectorAll(
    ".navigation-links .nav-link"
);

// Update active navigation link
navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {

        navigationLinks.forEach(function (item) {
            item.classList.remove("active");
            item.removeAttribute("aria-current");
        });

        this.classList.add("active");
        this.setAttribute("aria-current", "page");

        // Close mobile menu after clicking a link
        if (
            navigationMenu &&
            window.innerWidth < 992 &&
            navigationMenu.classList.contains("show")
        ) {
            const menu = bootstrap.Collapse.getOrCreateInstance(
                navigationMenu
            );

            menu.hide();
        }
    });
});


/* =========================
   CONTACT FORM
========================= */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        formMessage.textContent =
            "Your form is ready, but backend or email integration is needed to send your enquiry.";

        formMessage.style.color = "#078f83";

        contactForm.reset();
    });

}
