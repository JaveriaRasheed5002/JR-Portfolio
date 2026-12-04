
// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("show");

});


// CLOSE MENU

document.querySelectorAll("#navLinks a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

    });

});


// CONTACT FORM

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    let nameError = document.getElementById("nameError");

    let emailError = document.getElementById("emailError");

    let messageError = document.getElementById("messageError");

    let status = document.getElementById("formStatus");


    nameError.innerHTML = "";
    emailError.innerHTML = "";
    messageError.innerHTML = "";
    status.innerHTML = "";

    document.querySelectorAll("#contactForm input, #contactForm textarea")
        .forEach(function(field) {
            field.classList.remove("invalid");
        });


    let valid = true;

    // NAME CHECK

    if (name === "") {

        nameError.innerHTML = "Please enter your name.";

        document.getElementById("name").classList.add("invalid");

        valid = false;

    }


    // EMAIL CHECK

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (email === "") {

        emailError.innerHTML = "Please enter your email.";

        document.getElementById("email").classList.add("invalid");

        valid = false;

    }

    else if (!emailPattern.test(email)) {

        emailError.innerHTML = "Please enter a valid email.";

        document.getElementById("email").classList.add("invalid");

        valid = false;

    }


    // MESSAGE CHECK

    if (message === "") {

        messageError.innerHTML = "Please write your message.";

        document.getElementById("message").classList.add("invalid");

        valid = false;

    }


    // RESULT

    if (valid === true) {

        status.innerHTML =
            "Your details are valid! Form successfully checked.";

        status.style.color = "green";

        form.reset();

    }

    else {

        status.innerHTML = "Please correct the errors above.";

        status.style.color = "red";

    }

});
