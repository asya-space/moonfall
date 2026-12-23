import '../scss/main.scss'
import { createStars } from './UI/stars.js';
import { images } from '../assets/images.js';
import { preload } from './utils/preload.js';
import { createGround } from './world/ground.js';
import { createPlatforms } from './world/platforms.js';
import { createEnemy } from './enemies/createEnemies.js';
import { gameLoop } from './game/loop.js';
import './game/input.js';
import { restartGame, gameTime } from './game/state.js';

let gameStarted = false;

function initStart() {
    if (gameStarted) return;
    const start = document.querySelector('.start');
    gameStarted = true;
    start.classList.add('hidden');
    gameTime.startTimer();
    requestAnimationFrame(gameLoop);
};

function startGame(selector, func) {
    const playBtn = document.querySelector(selector);
    playBtn.addEventListener('click', () => func());

    document.addEventListener('keydown', (e) => {
        if (e.code === "Enter") {
            func();
        }
    });
}

function initGame() {
        preload(images, () => {
        createGround();
        createGround();
        createPlatforms();
        createEnemy();
        startGame('.start__btn', initStart);
        startGame('.faile__btn', restartGame);
        startGame('.winner__btn', restartGame);
    });
};

createStars(150);
initGame();
