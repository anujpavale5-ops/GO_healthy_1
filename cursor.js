document.addEventListener('DOMContentLoaded', () => {
    // Create cursor elements if they don't exist
    if (!document.querySelector('.cursor-dot')) {
        const cursorDot = document.createElement('div');
        cursorDot.className = 'cursor-dot';
        document.body.appendChild(cursorDot);

        const cursorOutline = document.createElement('div');
        cursorOutline.className = 'cursor-outline';
        document.body.appendChild(cursorOutline);
    }

    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    // Mouse movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Dot follows instantly
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });

    // Smooth trail for outline
    const animateCursor = () => {
        const speed = 0.2;

        outlineX += (mouseX - outlineX) * speed;
        outlineY += (mouseY - outlineY) * speed;

        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;

        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Interactive Elements Hover Effect
    const interactiveSelectors = 'a, button, input, textarea, .glass-card, .tab-btn, .theme-toggle';
    const interactiveElements = document.querySelectorAll(interactiveSelectors);

    const addHoverListeners = (els) => {
        els.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
        });
    };

    addHoverListeners(interactiveElements);

    // Observe for new elements (like recipes loading via AJAX)
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.addedNodes.length) {
                const newInteractives = document.querySelectorAll(interactiveSelectors);
                addHoverListeners(newInteractives);
            }
        });
    });

    observer.observe(document.body, { childList: true, subtree: true });
});
