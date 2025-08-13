document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault(); // prevent form submission

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");
    let successMsg = document.getElementById("successMsg");

    let nameError = name.nextElementSibling;
    let emailError = email.nextElementSibling;
    let messageError = message.nextElementSibling;

    let isValid = true;

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMsg.textContent = "";

    // Validate Name
    if (name.value.trim() === "") {
        nameError.textContent = "Name is required.";
        isValid = false;
    }

    // Validate Email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
        emailError.textContent = "Email is required.";
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Enter a valid email.";
        isValid = false;
    }

    // Validate Message
    if (message.value.trim() === "") {
        messageError.textContent = "Message cannot be empty.";
        isValid = false;
    }

    // If valid
    if (isValid) {
        successMsg.textContent = "Form submitted successfully!";
        name.value = "";
        email.value = "";
        message.value = "";
    }
});
