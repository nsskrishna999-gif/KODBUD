function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    // Clear old messages
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("phoneError").innerHTML = "";
    document.getElementById("messageError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    // Name
    if (name === "") {
        document.getElementById("nameError").innerHTML = "Name is required";
        valid = false;
    }

    // Email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        document.getElementById("emailError").innerHTML = "Email is required";
        valid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Enter valid email";
        valid = false;
    }

    // Phone
    if (phone === "") {
        document.getElementById("phoneError").innerHTML = "Phone is required";
        valid = false;
    } else if (phone.length !== 10 || isNaN(phone)) {
        document.getElementById("phoneError").innerHTML = "Enter 10-digit number";
        valid = false;
    }

    // Message
    if (message === "") {
        document.getElementById("messageError").innerHTML = "Message required";
        valid = false;
    }

    if (valid) {
        document.getElementById("successMessage").innerHTML =
            "✅ Application submitted successfully!";
    }

    return false; // prevent page refresh
}

/* Dark mode */
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
