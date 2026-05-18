document.addEventListener('DOMContentLoaded', () => {

    // ================================================================
    // WORKS GRID — render cards from WORKS array
    // ================================================================
    const grid = document.querySelector('.works-grid');

    if (grid && typeof WORKS !== 'undefined') {
        const isMobile = window.innerWidth <= 600;

        const cardObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('in-view');
                    cardObs.unobserve(e.target);
                }
            });
        }, { threshold: isMobile ? 0.03 : 0.08 });

        WORKS.forEach((w, idx) => {
            const card = document.createElement('div');
            card.className = 'work-card reveal-up';
            card.style.transitionDelay = Math.min(idx * 0.055, 0.28) + 's';

            card.innerHTML = `
                <div class="work-img-wrap">
                    <img src="${w.cover}" alt="${w.cliente}" loading="lazy">
                </div>
                <div class="work-meta">
                    <span class="work-cliente">${w.cliente}</span>
                    <span class="work-categoria">${w.categoria}</span>
                </div>`;

            grid.appendChild(card);
            cardObs.observe(card);

            card.addEventListener('mouseenter', () => document.body.classList.add('cur-hover'));
            card.addEventListener('mouseleave', () => document.body.classList.remove('cur-hover'));
        });

        const counter = document.querySelector('.works-count');
        if (counter) counter.textContent = WORKS.length + ' projetos';
    }

    // ================================================================
    // HERO TITLE — scramble com pool PORTFOLIO
    // ================================================================
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const letters = heroTitle.querySelectorAll('.hl');
        const POOL = ['P','O','R','T','F','L','I'];
        const originals = Array.from(letters).map(l => l.dataset.char || l.textContent);
        let timers = [];
        let isHovering = false;

        function clearTimers() {
            timers.forEach(t => clearTimeout(t));
            timers = [];
        }

        function startSwap() {
            if (isHovering) return;
            isHovering = true;
            clearTimers();
            letters.forEach((letter, i) => {
                const orig = originals[i];
                const duration = 420 + i * 30;
                const start = performance.now();

                const tick = () => {
                    if (performance.now() - start >= duration) {
                        letter.textContent = orig;
                        return;
                    }
                    let next;
                    do { next = POOL[Math.floor(Math.random() * POOL.length)]; }
                    while (next === letter.textContent && POOL.length > 1);
                    letter.textContent = next;
                    timers.push(setTimeout(tick, 50));
                };
                timers.push(setTimeout(tick, i * 40));
            });
        }

        function resetLetters() {
            isHovering = false;
            clearTimers();
            letters.forEach((l, i) => l.textContent = originals[i]);
        }

        heroTitle.addEventListener('mouseenter', startSwap);
        heroTitle.addEventListener('mouseleave', resetLetters);
        heroTitle.addEventListener('touchstart', e => {
            e.preventDefault();
            startSwap();
            setTimeout(resetLetters, 700);
        }, { passive: false });
    }

});
