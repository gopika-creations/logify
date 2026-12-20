const authForm = document.getElementById("authForm");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const switchMode = document.getElementById("switchMode");
const switchMessage = document.getElementById("switchMessage");

const loginBox = document.getElementById("loginBox");
const welcomeScreen = document.getElementById("welcomeScreen");

const forgotPassword = document.getElementById("forgotPassword");

let isLogin = true;

// Switch between Login and Signup

switchMode.addEventListener("click", function(event) {

    event.preventDefault();

    isLogin = !isLogin;

    if (isLogin) {
        formTitle.textContent = "Welcome Back!";
        submitBtn.textContent = "Login";
        switchMessage.textContent = "Don't have an account?";
        switchMode.textContent = "Sign Up";
    } else {
        formTitle.textContent = "Create Account";
        submitBtn.textContent = "Sign Up";
        switchMessage.textContent = "Already have an account?";
        switchMode.textContent = "Login";
    }

});

// Form submission

authForm.addEventListener("submit", function(event) {

    event.preventDefault();

    loginBox.style.display = "none";
    welcomeScreen.style.display = "block";

});

// Forgot password

forgotPassword.addEventListener("click", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;

    if (email === "") {
        alert("Please enter your email address first.");
    } else {
        alert("Password reset feature needs to be connected.");
    }

});

// Social login buttons

document.querySelectorAll(".social-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        alert(button.dataset.provider +
            " login needs authentication setup.");

    });

});

