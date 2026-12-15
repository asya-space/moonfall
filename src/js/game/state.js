import { hero } from '../hero/hero.js';
import { boss } from '../boss/boss.js';
import { gameLoop } from './loop.js';

const game = {
    state: 'playing'
}

function gameOver() {
    const failePopUp = document.querySelector('.faile');
    const retryBtn = document.querySelector('faile__btn');
    if (hero.hp <= 0) {
        failePopUp.classList.remove('hidden');
    }
}

function gameWin() {
    const winPopUp = document.querySelector('.winner');
    if (boss.hp <= 0) {
        winPopUp.classList.remove('.hidden');
    }
}

export { game, gameOver };