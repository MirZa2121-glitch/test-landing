import { $Header } from "./modules/header.js";
import { $Main } from "./modules/main.js";

const $App = document.getElementById('app');

function $startApp() {
    const $header = $Header();
    $App.appendChild($header);

    const $main = $Main();
    $App.appendChild($main);
}

$startApp();