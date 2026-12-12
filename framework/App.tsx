import { LoginForm } from "./LoginForm";
import signInIcon from "./logo/sign-in.svg";

export function App() {
    return (
        <>
            <header>
                <img className="brand-icon" src={signInIcon} alt="" />
                <span className="brand-name">Авторизация</span>
            </header>

            <main>
                <LoginForm />
            </main>

            <footer>
                <div>
                    <h2>О нас</h2>
                    <p>Учебный проект</p>
                </div>
                <div>
                    <h2>Контакты</h2>
                    <p>
                        Почта:{" "}
                        <a href="mailto:arargorbunov@edu.hse.ru">
                            arargorbunov@edu.hse.ru
                        </a>
                    </p>
                </div>
            </footer>
        </>
    );
}
