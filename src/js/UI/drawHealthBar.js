import { ctx } from "../utils/canvas";
import { hero } from "../hero/hero";
import { canvas } from "../utils/canvas";
import { boss } from "../boss/boss";

// hero hp
export function drawHeroHpBar() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(10, 10, 204, 28);

    const hpRatio = Math.max(0, hero.hp / hero.maxHp);
    const hpColor = hpRatio > 0.5 ? 'rgba(86, 207, 225, 0.70)'
                    : hpRatio > 0.25 ? 'rgba(230, 174, 75, 0.70)' : 'rgba(210, 65, 95, 0.70)';

    ctx.fillStyle = hpColor;
    ctx.fillRect(12, 12, 200 * hpRatio, 24);

    // HP text
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`HP: ${Math.max(0, Math.ceil(hero.hp))} / ${hero.maxHp}`, 122, 28);

    // Character name
    ctx.fillStyle = '#F1E9FF';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('AMINO', 14, 55);

    // icon
    ctx.fillStyle = '#A8DADC';
    ctx.font = '18px serif';
    ctx.textAlign = 'left';
    ctx.fillText('✦', 20, 30);
};

// boss hp
export function drawBossHpBar() {
    ctx.fillStyle = 'rgba(20, 8, 30, 0.70)';
    ctx.fillRect(canvas.width/2 - 100, 10, 200, 28);

    const bossHpRatio = Math.max(0, boss.hp / boss.maxHp);
    ctx.fillStyle = 'rgba(157, 78, 221, 0.70)';
    ctx.fillRect(canvas.width/2 - 98, 12, 196 * bossHpRatio, 24);

    ctx.fillStyle = '#F1E9FF';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Nerellia: ${Math.max(0, boss.hp)} / ${boss.maxHp}`, canvas.width/2, 28);
};