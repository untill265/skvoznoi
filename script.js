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
    const isLoginCorrect = checkLogin(passwordInput, loginInput);
    if(isLoginCorrect) 
    {
        loginMessage.classList.remove("error-message");
        loginMessage.classList.add("success-message");
        loginMessage.textContent = "Вы успешно вошли в аккаунт";
        loginForm.hidden = true;
        logginTitle.hidden = true;
        loginForm.after(loginMessage);
    }
    else
    {
        loginMessage.classList.remove("success-message");
        loginMessage.classList.add("error-message");
        loginMessage.textContent = "Неверный логин или пароль";
        loginButton.after(loginMessage);
    }   
}
loginForm.addEventListener("submit", handleLoginSubmit);

const correctLogin = "Sobaka@yandex.ru"
const correctPassword = "55555555"

function checkLogin(passwordInput, loginInput) {

    return passwordInput.value === correctPassword && loginInput.value === correctLogin;
}

const loginMessage = document.getElementById("login-message");
const logginTitle = document.getElementById("loggin-title");
const loginButton = document.getElementById("login-button")

