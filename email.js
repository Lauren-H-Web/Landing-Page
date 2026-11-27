/*External JS for Landing Page*/

emailjs.init({
    publicKey: "mlgjY8KbxZ2_Om62M"
});

const contactForm = document.getElementById("email");
const thankYouMessage = document.getElementById("thanks");
const refreshButton = thankYouMessage.querySelector("button");

refreshButton.addEventListener("click", function() {
    contactForm.reset();
    contactForm.style.display = "";
    thankYouMessage.classList.add("hidden");
});

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm(
        "service_o9b7m64",
        "template_qs8kutl",
        contactForm
    )
    .then(function(response) {
        console.log("SUCCESS!", response.status, response.text);

        alert("Your message has been sent successfully!");

        contactForm.reset();
        contactForm.style.display = "none";
        thankYouMessage.classList.remove("hidden");
    })
    .catch(function(error) {
        console.error("FAILED...", error);

        alert("Sorry, your message could not be sent. Please try again.");
    });
});
