const passwordInput = document.getElementById("password");
const togglePasswordButton = document.getElementById("toggle-password");
const passwordIcon = document.getElementById("password-icon");

function togglePassword(){
    if(passwordInput.type === "password")
    {
        passwordInput.type = "text";
        passwordIcon.src = "passwordshowphoto/eye-off.svg";
        togglePasswordButton.setAttribute("aria-label", "Скрыть пароль");
    }
    else
    {
        passwordInput.type = "password";
        passwordIcon.src = "passwordshowphoto/eye.svg";
        togglePasswordButton.setAttribute("aria-label", "Показать пароль");
    }
}
togglePasswordButton.addEventListener("click", togglePassword);

const loginForm = document.getElementById("login-form");
const loginInput = document.getElementById("login");

function handleLoginSubmit(event) {
    event.preventDefault();

    if (!validateFields()) {
        return;
    }

    if (checkLogin(passwordInput, loginInput)) {
        showedLoggedIn(loginInput.value);
        rememberLogin();
        logoutButton.focus();
    } else {
        showError("Неверный логин или пароль");
    }
}
loginForm.addEventListener("submit", handleLoginSubmit);
loginForm.addEventListener("input", handleFieldInput);

const correctLogin = "Sobaka@yandex.ru";
const correctPassword = "55555555";

const checkLogin = (passwordInput, loginInput) =>
    passwordInput.value === correctPassword && loginInput.value === correctLogin;

const loginMessage = document.getElementById("login-message");
const logginTitle = document.getElementById("loggin-title");
const loginButton = document.getElementById("login-button");
const rememberCheckbox = document.getElementById("remember");

function validateFields() {
    clearFieldError(loginInput);
    clearFieldError(passwordInput);

    if (loginInput.validity.valueMissing) {
        showFieldError(loginInput, "Введите электронную почту");
        return false;
    }

    if (loginInput.validity.typeMismatch) {
        showFieldError(loginInput, "Введите корректный адрес электронной почты");
        return false;
    }

    if (passwordInput.value.length < passwordInput.minLength) {
        showFieldError(passwordInput, "Введите пароль длиной не менее " + passwordInput.minLength + " символов");
        return false;
    }

    return true;
}

function showError(message) {
    if (loginButton.nextElementSibling !== loginMessage) {
        loginButton.after(loginMessage);
    }
    loginMessage.classList.remove("success-message");
    loginMessage.classList.add("error-message");
    loginMessage.textContent = message;
}

function showFieldError(field, message) {
    showError(message);
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", "login-message");
    field.focus();
}

function clearFieldError(field) {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
}

function handleFieldInput(event) {
    const field = event.target;
    if (field.hasAttribute("aria-invalid")) {
        clearFieldError(field);
        loginMessage.textContent = "";
    }
}

function rememberLogin()
{
    if(rememberCheckbox.checked)
    {
        localStorage.setItem("Email",loginInput.value);
        sessionStorage.removeItem("Email")

    }
    else{
        sessionStorage.setItem("Email" , loginInput.value);
        localStorage.removeItem("Email");
    }
}
function restoreLogin(){
    const localEmail = localStorage.getItem("Email");
    const sessionEmail = sessionStorage.getItem("Email");

    if(localEmail !== null)
    {
        showedLoggedIn(localEmail);
    }
    else if(sessionEmail !== null)
    {
        showedLoggedIn(sessionEmail);
    }
}
function showedLoggedIn(email)
{
    loginMessage.classList.remove("error-message");
    loginMessage.classList.add("success-message");
    loginMessage.textContent = "Вы вошли как " + email;
    loginForm.after(loginMessage);
    loginForm.hidden = true;
    logginTitle.hidden = true;
    logoutButton.hidden = false;
}
const logoutButton = document.getElementById("logout-button");

function logout()
{
    localStorage.removeItem("Email");
    sessionStorage.removeItem("Email");
    loginForm.hidden = false;
    logginTitle.hidden = false;
    passwordInput.value = "";
    passwordInput.type = "password";
    passwordIcon.src = "passwordshowphoto/eye.svg";
    togglePasswordButton.setAttribute("aria-label", "Показать пароль");
    rememberCheckbox.checked = false;
    loginInput.value = "";
    loginMessage.textContent = "";
    loginMessage.classList.remove("success-message");
    logoutButton.hidden = true;
    loginInput.focus();
}
logoutButton.addEventListener("click", logout);
restoreLogin();


