import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs';
import { Text } from "../components/text.js";

export function $Main() {
    const $main = document.createElement('main');
    $main.classList.add('main');

    const $section1 = document.createElement('section');
    $section1.classList.add('intro');
    $main.appendChild($section1);

    const $container = document.createElement('div');
    $container.classList.add('container');
    $section1.appendChild($container);

    const $text = Text();

    $container.innerHTML = `
        <div class="intro__wrapper">
            <div class="intro__inner">
                <div class="swiper">
                    <div class="swiper-wrapper">
                        <div class="swiper-slide slide">
                            <div class="intro__text">
                                <h1 class="intro__title">${$text[0].text}<abbr class="color-green">${$text[0].abbr}</abbr></h1>
                                <p class="intro__description">${$text[1].description}</p>
                                <a href="#btn" class="btn">${$text[2].text}</a>
                            </div>
                            <img src="./assets/Illustration.png" alt="hero.">
                        </div>
                        <div class="swiper-slide slide">
                            <div class="intro__text">
                                <h1 class="intro__title">${$text[0].text}<abbr class="color-green">${$text[0].abbr}</abbr></h1>
                                <p class="intro__description">${$text[1].description}</p>
                                <a href="#btn" class="btn">${$text[2].text}</a>
                            </div>
                            <img src="./assets/Illustration.png" alt="hero.">
                        </div>
                        <div class="swiper-slide slide">
                            <div class="intro__text">
                                <h1 class="intro__title">${$text[0].text}<abbr class="color-green">${$text[0].abbr}</abbr></h1>
                                <p class="intro__description">${$text[1].description}</p>
                                <a href="#btn" class="btn">${$text[2].text}</a>
                            </div>
                            <img src="./assets/Illustration.png" alt="hero.">
                        </div>
                    </div>
                    <div class="swiper-pagination"></div>
                </div>
            </div>
        </div>
    `;

    setTimeout(() => {
        new Swiper('.swiper', {
            loop: true,
            autoplay: { delay: 2500 },
            pagination: { el: '.swiper-pagination' },
            scrollbar: { el: '.swiper-scrollbar' },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });
    });

    return $main;
}

export function Section2() {
    const $main = $Main();
    const $text = Text();

    return `
        <section class="clients">
            <div class="container">
                <div class="clients__wrapper">
                    <div class="client__inner">
                        <div class="clients__text">
                            <h2 class="clients__title">${$text[3].text}</h2>
                            <p class="clients__description"></p>
                        </div>

                        <div class="box-logotips">
                            <img src="" alt="" class="logo">
                            <img src="" alt="" class="logo">
                            <img src="" alt="" class="logo">
                            <img src="" alt="" class="logo">
                            <img src="" alt="" class="logo">
                            <img src="" alt="" class="logo">
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `
}