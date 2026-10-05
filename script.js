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
        showedLoggedIn(loginInput.value);
        rememberLogin();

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
const loginButton = document.getElementById("login-button");
const rememberCheckbox = document.getElementById("remember");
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
}
restoreLogin();

