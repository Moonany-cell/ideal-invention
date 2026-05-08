const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", () => {
        const button = contactForm.querySelector("button");
        if (button) {
            button.textContent = "Sending...";
            button.disabled = true;
        }
    });
}