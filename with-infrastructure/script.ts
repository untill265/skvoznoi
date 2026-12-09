type LoginData = {
    login: string;
    password: string;
};

function getElement(id: string) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error("Элемент формы не найден: " + id);
    }
    return element;
}

function getInput(id: string) {
    const input = getElement(id);
    if (!(input instanceof HTMLInputElement)) {
        throw new Error("Ожидалось поле ввода: " + id);
    }
    return input;
}

const passwordInput = getInput("password");
const togglePasswordButton = getElement("toggle-password");
const icon = getElement("password-icon");
if (!(icon instanceof HTMLImageElement)) {
    throw new Error("Иконка пароля должна быть изображением");
}
const passwordIcon = icon;
const eyeIcon = new URL("./passwordshowphoto/eye.svg", import.meta.url).href;
const eyeOffIcon = new URL("./passwordshowphoto/eye-off.svg", import.meta.url).href;

function togglePassword(){
    if(passwordInput.type === "password")
    {
        passwordInput.type = "text";
        passwordIcon.src = eyeOffIcon;
        togglePasswordButton.setAttribute("aria-label", "Скрыть пароль");
    }
    else
    {
        passwordInput.type = "password";
        passwordIcon.src = eyeIcon;
        togglePasswordButton.setAttribute("aria-label", "Показать пароль");
    }
}
togglePasswordButton.addEventListener("click", togglePassword);

const loginForm = getElement("login-form");
const loginInput = getInput("login");

function handleLoginSubmit(event: SubmitEvent) {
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

const correctLogin: LoginData = { login: "Sobaka@yandex.ru", password: "55555555" };

const checkLogin = (passwordInput: HTMLInputElement, loginInput: HTMLInputElement) =>
    passwordInput.value === correctLogin.password && loginInput.value === correctLogin.login;

const loginMessage = getElement("login-message");
const logginTitle = getElement("loggin-title");
const loginButton = getElement("login-button");
const rememberCheckbox = getInput("remember");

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

function showError(message: string) {
    if (loginButton.nextElementSibling !== loginMessage) {
        loginButton.after(loginMessage);
    }
    loginMessage.classList.remove("success-message");
    loginMessage.classList.add("error-message");
    loginMessage.textContent = message;
}

function showFieldError(field: HTMLInputElement, message: string) {
    showError(message);
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", "login-message");
    field.focus();
}

function clearFieldError(field: HTMLInputElement) {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
}

function handleFieldInput(event: Event) {
    const field = event.target;
    if (field instanceof HTMLInputElement && field.hasAttribute("aria-invalid")) {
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
function showedLoggedIn(email: string)
{
    loginMessage.classList.remove("error-message");
    loginMessage.classList.add("success-message");
    loginMessage.textContent = "Вы вошли как " + email;
    loginForm.after(loginMessage);
    loginForm.hidden = true;
    logginTitle.hidden = true;
    logoutButton.hidden = false;
}
const logoutButton = getElement("logout-button");

function logout()
{
    localStorage.removeItem("Email");
    sessionStorage.removeItem("Email");
    loginForm.hidden = false;
    logginTitle.hidden = false;
    passwordInput.value = "";
    passwordInput.type = "password";
    passwordIcon.src = eyeIcon;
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
