let form = document.querySelector("#register-form");
let username = document.querySelector("#firstname");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let passwordConfirm = document.querySelector("#confirm-password");
let terms = document.querySelector("#terms");
let result = document.querySelector("#result");

function showError(input, errorId, message) {
    input.classList.add("invalid");
    input.classList.remove("valid");
    input.setAttribute("aria-invalid", "true");
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove("invalid");
    input.classList.add("valid");
    input.setAttribute("aria-invalid", "false");
    document.querySelector(errorId).textContent = '';
    return true;
}

function validateName() {
    if (username.value.trim().length < 2) {
        return showError(username, '#username-error', "Enter min 2");
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    if (email.value.trim() === "") {
        return showError(email, '#email-error', "Enter email");
    }
    return showSuccess(email, '#email-error');
}

function validatePassword() {
    if (password.value.trim().length < 8) {
        return showError(password, '#password-error', "Enter min 8");
    }
    return showSuccess(password, '#password-error');
}

function validateConfirmPassword() {
    if (passwordConfirm.value.trim() === "" || passwordConfirm.value !== password.value) {
        return showError(passwordConfirm, '#confirm-error', "Not the same");
    }
    return showSuccess(passwordConfirm, '#confirm-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'You should agree.');
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    result.textContent = "";

    let nameOK = validateName();
    let emailOK = validateEmail();
    let passwordOK = validatePassword();
    let confirmPasswordOK = validateConfirmPassword();
    let termsOK = validateTerms();


    if (nameOK && emailOK && passwordOK && confirmPasswordOK && termsOK) {
        result.textContent = `Вітаємо, ${username.value.trim()}! Forma done`;
    } else {
        form.querySelector(".invalid").focus();
    }
});

username.addEventListener("input", function () {
    result.textContent = "";
    validateName();
});

email.addEventListener("input", function () {
    result.textContent = "";
    validateEmail();
});

password.addEventListener("input", function () {
    result.textContent = "";
    validatePassword();
    if (passwordConfirm.value !== "") validateConfirmPassword();
});

passwordConfirm.addEventListener("input", function () {
    result.textContent = "";
    validateConfirmPassword();
});

terms.addEventListener("change", function () {
    result.textContent = "";
    validateTerms();
});

let togglePassword = document.querySelector("#toggle-password");
togglePassword.addEventListener("click", function () {
    if (password.type === 'password') {
        password.type = "text";
        togglePassword.textContent = "hide";
    } else {
        password.type = 'password';
        togglePassword.textContent = "show";
    }
});
