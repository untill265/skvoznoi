type LoginData = {
    login: string;
    password: string;
};

const correctLogin: LoginData = {
    login: "Sobaka@yandex.ru",
    password: "55555555",
};

export const checkLogin = (data: LoginData) =>
    data.password === correctLogin.password &&
    data.login === correctLogin.login;
