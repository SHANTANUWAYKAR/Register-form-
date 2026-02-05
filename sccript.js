const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const registerBtn = document.getElementById("registerBtn");
const msg = document.getElementById("msg");

registerBtn.addEventListener("click", function () {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const age = ageInput.value.trim();

    // Check empty fields
    if (name === "" || email === "" || age === "") {
        msg.style.color = "red";
        msg.innerText = "All fields are required";
        return;
    }

    // Check valid age
    if (age < 1) {
        msg.style.color = "red";
        msg.innerText = "Age must be valid";
        return;
    }

    // Success message
    msg.style.color = "green";
    msg.innerText = "Register successful";

    // Optional: clear inputs after success
    nameInput.value = "";
    emailInput.value = "";
    ageInput.value = "";
});
