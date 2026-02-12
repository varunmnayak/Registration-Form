const form = document.getElementById("registrationForm");
const successMsg = document.getElementById("successMsg");

const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const email = document.getElementById("email");
const contact = document.getElementById("contact");
const dob = document.getElementById("dob");
const genderRadios = document.getElementsByName("gender");

const fnameError = document.getElementById("fnameError");
const lnameError = document.getElementById("lnameError");
const emailError = document.getElementById("emailError");
const contactError = document.getElementById("contactError");
const genderError = document.getElementById("genderError");
const dobError = document.getElementById("dobError");

const today = new Date().toISOString().split("T")[0];
dob.setAttribute("max", today);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    fnameError.textContent = "";
    lnameError.textContent = "";
    emailError.textContent = "";
    contactError.textContent = "";
    genderError.textContent = "";
    dobError.textContent = "";
    successMsg.style.display = "none";

    let isValid = true;

    if (!fname.value.match(/^[A-Za-z]+$/)) {
        fnameError.textContent = "First name is required (letters only)";
        isValid = false;
    }

    if (!lname.value.match(/^[A-Za-z]+$/)) {
        lnameError.textContent = "Last name is required (letters only)";
        isValid = false;
    }

    if (!email.value || !email.checkValidity()) {
        emailError.textContent = "Enter a valid email address";
        isValid = false;
    }

    if (!contact.value.match(/^[0-9]{10}$/)) {
        contactError.textContent = "Enter a valid 10-digit contact number";
        isValid = false;
    }

    let genderSelected = false;
    genderRadios.forEach(r => {
        if (r.checked) genderSelected = true;
    });
    if (!genderSelected) {
        genderError.textContent = "Please select your gender";
        isValid = false;
    }

    if (!dob.value) {
        dobError.textContent = "Date of birth is required";
        isValid = false;
    }

    if (isValid) {
        successMsg.style.display = "block";
        form.reset();
    }
});