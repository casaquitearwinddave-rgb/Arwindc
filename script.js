document.addEventListener("DOMContentLoaded", () => {
    const learnBtn = document.getElementById("learnMoreBtn");
    if (learnBtn) {
        learnBtn.addEventListener("click", () => {
            window.location.href = "about.html";
        });
    }

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const message = document.getElementById("message").value;

            if(name && email && message){
                document.getElementById("responseMessage").textContent = Thank you, ${name}! Your message has been sent.;
                contactForm.reset();
            } else {
                document.getElementById("responseMessage").textContent = "Please fill in all fields!";
            }
        });
    }
});