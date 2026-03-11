// script.js

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => preloader.style.display = 'none', 500);
});

// Theme Toggle
const themeToggleBtn = document.getElementById('theme-toggle-btn');
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    document.body.classList.toggle('dark-theme');
    themeToggleBtn.textContent = document.body.classList.contains('dark-theme') ? '🌙' : '☀️';
});

// Sticky Header with Blur
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// Scroll Progress
window.addEventListener('scroll', () => {
    const progress = document.getElementById('scroll-progress');
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (scrollTop / scrollHeight) * 100;
    progress.style.width = scrolled + '%';
});

// Animated Numbers
const animateNumbers = () => {
    const numbers = document.querySelectorAll('.number');
    numbers.forEach(number => {
        const target = parseInt(number.dataset.target);
        let count = 0;
        const increment = target / 100; // Speed
        const update = () => {
            count += increment;
            if (count < target) {
                number.textContent = Math.ceil(count);
                requestAnimationFrame(update);
            } else {
                number.textContent = target;
            }
        };
        update();
    });
};

// Intersection Observer for Reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.querySelector('.number')) animateNumbers();
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(sec => {
    sec.setAttribute('data-reveal', '');
    observer.observe(sec);
});

// Calculator
const calcForm = document.getElementById('loss-calculator');
const calcResult = document.getElementById('calc-result');
calcForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const hours = parseInt(document.getElementById('procrast-hours').value);
    const income = parseInt(document.getElementById('hourly-income').value);
    const energy = parseInt(document.getElementById('energy-level').value);
    
    const lostMoney = hours * 20 * income; // Assuming 20 working days/month
    const lostTime = hours * 30; // Days in month
    const motivation = `Ты теряешь ${lostMoney} ₽ в месяц на прокрастинации. Время: ${lostTime} часов. С энергией ${energy}/10 — пора менять!`;

    calcResult.innerHTML = `<p>${motivation}</p>`;
});

// Audit Form
const auditForm = document.getElementById('audit-form');
auditForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate send
    alert('Заявка отправлена! Мы свяжемся с вами в Telegram.');
    auditForm.reset();
    // Success animation (simple)
    auditForm.style.animation = 'success-glow 1s';
});

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
        const item = q.parentElement;
        item.classList.toggle('active');
    });
});

// Optional Cursor Trail (light)
document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = `${e.pageX}px`;
    trail.style.top = `${e.pageY}px`;
    document.body.appendChild(trail);
    setTimeout(() => trail.remove(), 500);
});