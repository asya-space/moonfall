import { heroProjectiles } from '../hero/heroAttack';
import { enemies } from '../enemies/createEnemies';
import { spawnParticles, spawnHeroDeath } from '../effects/particles';
import { removeItem, isColliding } from '../utils/functions';

import { boss } from '../boss/boss';

import { game, gameOver, gameWin } from '../game/state';
import { canvas } from '../utils/canvas';
import { cameraX } from './camera';

let killedMonsters = 0;

function registerKill() {
    killedMonsters++;
};

function resetKills() {
    killedMonsters = 0;
}

function enemiesTakeDamage() {
    const deadEnemies = [],
          ballsToRemove = [];
    const enemyIsVisible = (monster) => {
        return (monster.x + monster.w > cameraX &&
                monster.x < cameraX + canvas.width);
    }

    heroProjectiles.forEach(ball => {
        for (const enemy of enemies) {
            if (isColliding(ball, enemy)) {
                enemy.hp -= ball.damage - enemy.damage;
                enemy.hpBarTimer = 100;
                ballsToRemove.push(ball);
                
                if (enemy.hp <= 0) {
                    enemy.alive = false;
                    registerKill();
                    spawnParticles(
                        enemy.x + enemy.w / 2,
                        enemy.y + enemy.h / 2,
                        enemy.deathColor,
                        15,
                        2
                    );
                    deadEnemies.push(enemy);
                };

                break;
            };
        };

        if (enemyIsVisible(boss) && boss.hp > 0 && isColliding(ball, boss)) {
            boss.hp -= ball.damage * 0.2;
            ballsToRemove.push(ball);
            
            if (boss.hp <= 0 && !boss.isDead) {
                boss.die();
                gameWin();
            }
            deadEnemies.push(boss);
        }
    });

    removeItem(ballsToRemove, heroProjectiles); // delete used hero's balls
    removeItem(deadEnemies, enemies, boss);     // delete death enemies
};

// enemies attacking
function heroTakesDamage(projectiles, hero) {
    const attackToRemove = [];

    if (hero.y > canvas.height) {
        hero.hp = 0;
        hero.alive = false;
        game.state = 'gameOver';
        gameOver();
    }
    projectiles.forEach(attack => {
        if (isColliding(attack, hero)) {
                hero.hitTimer = 30;
                hero.hp -= attack.damage;
                if (hero.hp <= 0 && hero.alive) {
                    hero.alive = false;
                    spawnHeroDeath(hero);

                    game.state = 'gameOver';
                    gameOver();
                };
                attackToRemove.push(attack);
            };
    });
    removeItem(attackToRemove, projectiles);
};
export { enemiesTakeDamage, heroTakesDamage, killedMonsters, registerKill, resetKills };