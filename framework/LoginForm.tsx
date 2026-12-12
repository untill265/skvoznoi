import { useState, type FormEvent } from "react";
import { SocialButtons } from "./SocialButtons";
import { checkLogin } from "./login";
import eyeIcon from "./passwordshowphoto/eye.svg";
import eyeOffIcon from "./passwordshowphoto/eye-off.svg";

const sessionKey = "framework.email";

export function LoginForm() {
    const [email, setEmail] = useState(() =>
        localStorage.getItem(sessionKey) ?? sessionStorage.getItem(sessionKey),
    );
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const data = new FormData(event.currentTarget);
        const login = String(data.get("login") ?? "");
        const password = String(data.get("password") ?? "");

        if (!checkLogin({ login, password })) {
            setError("Неверный логин или пароль");
            return;
        }

        const remember = data.has("remember");
        const storage = remember ? localStorage : sessionStorage;
        const otherStorage = remember ? sessionStorage : localStorage;
        storage.setItem(sessionKey, login);
        otherStorage.removeItem(sessionKey);
        setError("");
        setShowPassword(false);
        setEmail(login);
    }

    function logout() {
        localStorage.removeItem(sessionKey);
        sessionStorage.removeItem(sessionKey);
        setEmail(null);
    }

    if (email) {
        return (
            <>
                <p className="success-message" role="status">Вы вошли как {email}</p>
                <button type="button" onClick={logout}>Выйти</button>
            </>
        );
    }

    return (
        <>
            <h1 id="login-title">Вход в аккаунт</h1>
            <form
                id="login-form"
                aria-labelledby="login-title"
                method="post"
                onSubmit={handleSubmit}
            >
                <label htmlFor="login" className="form-field">
                    Электронная почта
                    <input
                        type="email"
                        id="login"
                        name="login"
                        autoComplete="username"
                        spellCheck={false}
                        onChange={() => setError("")}
                        required
                    />
                </label>

                <div className="form-field">
                    <label htmlFor="password">Пароль</label>
                    <div className="password-control">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            autoComplete="current-password"
                            minLength={8}
                            onChange={() => setError("")}
                            required
                        />
                        <button
                            id="toggle-password"
                            type="button"
                            aria-label="Показать пароль"
                            aria-pressed={showPassword}
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            <img src={showPassword ? eyeOffIcon : eyeIcon} alt="" />
                        </button>
                    </div>
                </div>

                <label htmlFor="remember">
                    <input type="checkbox" id="remember" name="remember" />
                    {" "}Запомнить меня
                </label>

                <button type="submit" className="loggin-button" id="login-button">
                    Войти
                </button>
                {error && <p className="error-message" role="alert">{error}</p>}
                <SocialButtons />
            </form>
        </>
    );
}
