const container = document.getElementById('scroll-container');

let isDown = false;
let startX;
let scrollStart;
let isDragging = false;

// Función común para calcular movimiento
const getEventX = (e) => e.touches ? e.touches[0].pageX : e.pageX;

// Mouse & Touch Start
const startDrag = (e) => {
    isDown = true;
    isDragging = false;
    container.classList.add('dragging');
    startX = getEventX(e) - container.offsetLeft;
    scrollStart = container.scrollLeft;
};

// Mouse & Touch Move
const moveDrag = (e) => {
    if (!isDown) return;
    const x = getEventX(e) - container.offsetLeft;
    const walk = (x - startX) * 1.5;
    if (Math.abs(walk) > 5) isDragging = true;
    container.scrollLeft = scrollStart - walk;
    e.preventDefault();
};

// Mouse & Touch End
const endDrag = () => {
    isDown = false;
    setTimeout(() => {
        isDragging = false;
    }, 50);
    container.classList.remove('dragging');
};

// Cancel click if dragging
container.addEventListener('click', (e) => {
    if (isDragging) {
        e.preventDefault();
        e.stopImmediatePropagation();
    }
}, true); // useCapture to intercept before link click

// Eventos Mouse
container.addEventListener('mousedown', startDrag);
container.addEventListener('mousemove', moveDrag);
container.addEventListener('mouseup', endDrag);
container.addEventListener('mouseleave', endDrag);

// Eventos Touch
container.addEventListener('touchstart', startDrag);
container.addEventListener('touchmove', moveDrag, { passive: false });
container.addEventListener('touchend', endDrag);