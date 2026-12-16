
const signupForm = document.getElementById("signupform");
const loginForm = document.getElementById("loginform");

// SIGN UP
if (signupForm) {

    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        // Check if passwords match
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Save account details
        const user = {
            username: username,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Account created successfully!");

        // Go to login page
        window.location.href = "index.html";
    });
}


// LOGIN
if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        // Get saved account
        const savedUser = JSON.parse(localStorage.getItem("user"));

        // Check username and password
        if (
            savedUser &&
            username === savedUser.username &&
            password === savedUser.password
        ) {

            alert("Login successful!");

            window.location.href = "service.html";

        } else {

            alert("Incorrect username or password!");
        }

    });
}