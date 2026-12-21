import { hero, createHero } from '../hero/hero.js';
import { boss, resetBoss, bossProjectiles } from '../boss/boss.js';
import { enemies, createEnemy, monsterProjectiles } from '../enemies/createEnemies.js';
import { enemyProjectiles } from '../enemies/enemyData.js';
import { heroProjectiles } from '../hero/heroAttack.js';
import { resetCamera } from './camera.js';

const game = {
    state: 'playing'
}

function gameOver() {
    const failePopUp = document.querySelector('.faile');
    if (hero.hp <= 0) {
        failePopUp.classList.remove('hidden');
    };
}

function restartGame() {
    Object.assign(hero, createHero());
    resetBoss();

    enemies.length = 0;
    createEnemy();

    enemyProjectiles.length = 0;
    monsterProjectiles.length = 0;
    bossProjectiles.length = 0;
    heroProjectiles.length = 0;

    resetCamera();
    game.state = 'playing';
    document.querySelector('.faile').classList.add('hidden');
}

function gameWin() {
    const winPopUp = document.querySelector('.winner');
    winPopUp.classList.remove('hidden');
    game.state = 'win';
}

export { game, gameOver, restartGame, gameWin };