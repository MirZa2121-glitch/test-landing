import { Text } from "../components/text.js";
import { $Nav } from "./nav.js";

export function $Header() {
    const $header = document.createElement('header');
    $header.classList.add('header');

    const $container = document.createElement('div');
    $container.classList.add('container');
    $header.appendChild($container);

    const $text = Text();

    $container.innerHTML = `
        <div class="header__wrapper">
            <div class="header__inner">
                <div class="header__logo">
                    <a href="#home" class="logo"><img src="./assets/Logo.png" alt="logo"></a>
                </div>
                ${$Nav()}
            </div>
        </div>
    `

    return $header;
}