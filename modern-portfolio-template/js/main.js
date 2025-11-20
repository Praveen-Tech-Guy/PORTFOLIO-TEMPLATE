// 1. INITIALIZE LIBRARIES
AOS.init({
    duration: 1000,
    easing: 'ease-out-quart',
    once: true
});

// Typed.js Effect for Hero
const typed = new Typed('#typewriter', {
    strings: ['Mastery.', 'Creativity.', 'Experiences.', 'Solutions.'],
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 2000,
    loop: true
});

// 2. CUSTOM CURSOR LOGIC
const cursor = document.getElementById('cursor');
const cursorBlur = document.getElementById('cursor-blur');

// Move the cursor elements
document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    
    // Dot follows instantly
    cursor.style.transform = `translate(${clientX - 8}px, ${clientY - 8}px)`;
    
    // Blur follows with lag for liquid feel
    setTimeout(() => {
        cursorBlur.style.left = `${clientX - 128}px`;
        cursorBlur.style.top = `${clientY - 128}px`;
    }, 50); // Slight delay
});

// Hover Effects for Links (Expands the cursor)
const hoverables = document.querySelectorAll('a, button, .magnetic-btn');

hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('scale-[4]'); // Grows the dot
        cursor.classList.add('bg-white');
        cursor.classList.add('mix-blend-difference'); // Cool inverse color effect
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('scale-[4]');
        cursor.classList.remove('bg-white');
        cursor.classList.remove('mix-blend-difference');
    });
});

// 3. DARK MODE TOGGLE
const themeBtn = document.getElementById('theme-toggle');
const html = document.documentElement;

themeBtn.addEventListener('click', () => {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Check saved theme
if (localStorage.getItem('theme') === 'dark' || 
   (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
}

// 4. MAGNETIC BUTTONS
// Makes buttons pull towards the mouse cursor slightly
const magneticBtns = document.querySelectorAll('.magnetic-btn');

magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const position = btn.getBoundingClientRect();
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;
        
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`; // Move button
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)'; // Reset
    });
});