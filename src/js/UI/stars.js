export function createStars(count = 100) {
    const container = document.querySelector('.stars');

    for (let i = 0; i < count; i++) {
        const star = document.createElement('span');
        star.classList.add('star');

        const size = Math.random() * 3 + 1;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        star.style.animationDuration = `${3 + Math.random() * 5}s`;
        star.style.animationDelay = `${Math.random() * -8}s`;

        container.appendChild(star);
    };
}
