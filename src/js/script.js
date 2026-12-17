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

function initStart() {
    const start = document.querySelector('.start');
    gameStarted = true;
    start.classList.add('hidden');
    requestAnimationFrame(gameLoop);
}

function gameStart() {
    const startBtn = document.querySelector('.start__btn');
    startBtn.addEventListener('click', () => initStart());

    document.addEventListener('keydown', (e) => {
        if (e.code === "Enter") {
            initStart();
        }
    });
};

initStarsBackground();
function initGame() {
        preload(images, () => {
        createGround();
        createGround();
        createPlatforms();
        createEnemy();
        gameStart();
        restartGame();
    });
};
initGame();
export { initGame };

function restartGame() {
    const btnRetry = document.querySelector('.faile__btn');
    btnRetry.addEventListener('click', () => {
        document.querySelector('.faile').classList.add('hidden');
        gameStart();
        console.log('I see you');
    });
};
