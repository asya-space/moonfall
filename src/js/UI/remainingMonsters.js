import { ctx, canvas } from "../utils/canvas";
import { enemies } from "../enemies/createEnemies";

function drawRemainingMonsters() {
    const aliveEnemies = enemies.filter(enemies => enemies.alive === true).length;
    const x = canvas.width - 150;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(x, 10, 140, 28);

    // icon
    ctx.fillStyle = '#C77DFF';
    ctx.font = '16px serif';
    ctx.textAlign = 'left';
    ctx.fillText('✦', x + 10, 29);

    ctx.fillStyle = '#A8A0B8';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('MONSTERS', x + 30, 28);

    // num
    ctx.fillStyle = '#F1E9FF';
    ctx.textAlign = 'right';
    ctx.fillText(aliveEnemies, x + 130, 28);
};

export { drawRemainingMonsters };