import { hero } from '../hero/hero.js';
import { boss } from '../boss/boss.js';

const game = {
    state: 'playing'
}

function gameOver() {
    const failePopUp = document.querySelector('.faile');
    if (hero.hp <= 0) {
        failePopUp.classList.remove('hidden');
    };
}

function gameWin() {
    const winPopUp = document.querySelector('.winner');
    if (boss.hp <= 0) {
        winPopUp.classList.remove('.hidden');
    }
}

export { game, gameOver };