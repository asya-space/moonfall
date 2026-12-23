import { hero, createHero } from '../hero/hero.js';
import { resetBoss, bossProjectiles } from '../boss/boss.js';
import { enemies, createEnemy, monsterProjectiles } from '../enemies/createEnemies.js';
import { enemyProjectiles } from '../enemies/enemyData.js';
import { heroProjectiles } from '../hero/heroAttack.js';
import { resetCamera } from './camera.js';
import { killedMonsters, resetKills } from './combat.js';

const game = {
    state: 'playing'
};

const gameTime = {
    startTime: 0,
    elapsedTime: 0,
    startTimer() {
        this.startTime = performance.now();
        this.elapsedTime = 0;
    },
    stopTimer() {
        this.elapsedTime = Math.floor((performance.now() - this.startTime) / 1000);
    },
    resetTimer() {
        this.startTime = 0;
        this.elapsedTime = 0;
    }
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

    resetKills();
    resetCamera();
    gameTime.startTimer();

    game.state = 'playing';

    const popUp = document.querySelectorAll('.popup');
    popUp.forEach(pop => {
        if (!pop.classList.contains('hidden')) {
            pop.classList.add('hidden');
        }
    })
}

function gameWin() {
    gameTime.stopTimer();
    const min = Math.floor(gameTime.elapsedTime / 60);
    const sec = gameTime.elapsedTime % 60;

    document.querySelector('#finalTime').textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    document.querySelector('#finalKills').textContent = `${killedMonsters}`;


    const winPopUp = document.querySelector('.winner');
    const parent = document.querySelector('.container');
    winPopUp.classList.remove('hidden');
    game.state = 'win';

    const credits = document.createElement('div');
    credits.innerHTML = `<div class="credits">
                            <div class="credits__content">
                                <h2 class="credits__second">MOONFALL</h2>
                                <p class="credits__subtitle">A Journey Through Darkness</p>

                                <h3 class="credits__third">Created by</h3>
                                <p class="credits__name">Asya Lebedeva</p>

                                <h3 class="credits__third">Game Design</h3>
                                <p class="credits__name">Asya Lebedeva</p>

                                <h3 class="credits__third">Development</h3>
                                <p class="credits__name">Asya Lebedeva</p>

                                <h3 class="credits__third">Music & Sound</h3>
                                <p class="credits__name">Asya Lebedeva</p>

                                <h3 class="credits__third">Special Thanks</h3>
                                <p class="credits__descr">To everyone who believes in magic ✨</p>

                                <h2 class="credits__main">THE END</h2>
                                <p class="credits__up">Thank you for playing 🌙</p>
                            </div>
                        </div>`
    parent.appendChild(credits);
}

export { game, gameTime, gameOver, restartGame, gameWin };