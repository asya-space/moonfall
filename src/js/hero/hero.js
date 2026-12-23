const heroW = 60;
const heroH = heroW * (675 / 396);
 
function createHero() {
    return {
        x: 60,
        y: 365,
        w: heroW,
        h: heroH,
        hp: 100,
        maxHp: 100,
        speed: 5,
        velocityX: 0,
        velocityY: 0,
        alive: true,
        jumpPower: -15,
        onGround: false,
        direction: 1,
        isAttacking: false,
        cooldown: 0,
        attackDuration: 0,
        hitTimer: 0,
        color1: '#404bbc'
    };
}

const hero = createHero();
export { createHero, hero };