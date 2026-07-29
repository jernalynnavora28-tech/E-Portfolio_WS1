function setThemeButtonLabel() {
    const button = document.getElementById('theme-toggle-btn');
    if (!button) return;

    const isDark = document.body.classList.contains('dark-mode');
    button.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
}

function applyStoredTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
    setThemeButtonLabel();
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    setThemeButtonLabel();
}

function initNavigationScroll() {
    const navLinks = document.querySelectorAll('#navbar a[href^="#"]');
    const navbar = document.getElementById('navbar');

    navLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            event.preventDefault();
            const navbarHeight = navbar ? navbar.offsetHeight : 0;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

window.addEventListener('DOMContentLoaded', () => {
    applyStoredTheme();
    initNavigationScroll();
});