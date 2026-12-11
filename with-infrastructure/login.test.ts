import { expect, it } from "vitest";
import { checkLogin } from "./login";

it("принимает верный логин и пароль", () => {
    expect(
        checkLogin({ login: "Sobaka@yandex.ru", password: "55555555" }),
    ).toBe(true);
});

it("отклоняет неверный логин", () => {
    expect(
        checkLogin({ login: "other@example.com", password: "55555555" }),
    ).toBe(false);
});

it("отклоняет неверный пароль", () => {
    expect(
        checkLogin({ login: "Sobaka@yandex.ru", password: "00000000" }),
    ).toBe(false);
});
