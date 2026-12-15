import '../scss/main.scss'
import { images } from '../assets/images.js';
import { preload } from './utils/preload.js';
import { createGround } from './world/ground.js';
import { createPlatforms } from './world/platforms.js';
import { createEnemy } from './enemies/createEnemies.js';
import { initStarsBackground } from './starsBackground.js';
import { gameLoop } from './game/loop.js';
import './game/input.js';

let gameStarted = false;

function gameStart() {
    const startPopUp = document.querySelector('.start');
    const startBtn = document.querySelector('.start__btn');

    startBtn.addEventListener('click', () => {
        gameStarted = true;
        startPopUp.classList.add('hidden');
        requestAnimationFrame(gameLoop);
    });
}

initStarsBackground();
function initGame() {
        preload(images, () => {
        createGround();
        createGround();
        createPlatforms();
        createEnemy();
        gameStart();
    });
};
initGame();
