import googleIcon from "./logo/google.svg";
import telegramIcon from "./logo/telegram.svg";
import vkIcon from "./logo/vk.svg";
import yandexIcon from "./logo/yandex.svg";

const networks = [
    { name: "VK", icon: vkIcon },
    { name: "Google", icon: googleIcon },
    { name: "Яндекс", icon: yandexIcon },
    { name: "Telegram", icon: telegramIcon },
];

export function SocialButtons() {
    return (
        <div>
            <p>Войти через социальные сети</p>
            <div className="socialbuttons">
                {networks.map(({ name, icon }) => (
                    <button
                        key={name}
                        type="button"
                        className="socialmedia-button"
                        aria-label={`Войти через ${name}`}
                    >
                        <img src={icon} alt="" />
                    </button>
                ))}
            </div>
        </div>
    );
}
