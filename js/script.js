// --- 1. FAKE LOADER ---
document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById('loader');
    const counter = document.getElementById('counter');
    let count = 0;
    
    const interval = setInterval(() => {
        count += Math.floor(Math.random() * 10) + 1;
        if(count > 100) count = 100;
        counter.innerText = count + "%";
        
        if(count === 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.style.transform = "translateY(-100%)";
            }, 500);
        }
    }, 50);
});

// --- 2. CUSTOM CURSOR ---
const cursor = document.getElementById('cursor');
const cursorTargets = document.querySelectorAll('.cursor-none-target');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Hover effects for cursor
cursorTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
        cursor.style.mixBlendMode = 'difference';
    });
    target.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.mixBlendMode = 'difference';
    });
});

// --- 3. SCROLL REVEAL (INTERSECTION OBSERVER) ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});
