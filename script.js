function handlePageLoad() {
    alert("Welcome to Jernalyn B. Navora's IT Portfolio!");
    applySavedTheme();
}

function applySavedTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    const themeBtn = document.getElementById('theme-btn');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeBtn) themeBtn.textContent = '☀️ Light Mode';
    } else {
        document.body.classList.remove('dark-mode');
        if (themeBtn) themeBtn.textContent = '🌙 Dark Mode';
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) themeBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
}

function changeHeadingText() {
    const heading = document.getElementById('hero-heading');
    if (!heading) return;

    const originalText = "Building practical tech and support solutions.";
    const updatedText = "Empowering IT Hardware & Full-Stack Solutions.";

    heading.innerText = (heading.innerText === originalText) ? updatedText : originalText;
}

function modifyHeadingStyle(selectElement) {
    const heading = document.getElementById('hero-heading');
    if (!heading || !selectElement) return;

    const val = selectElement.value;

    if (val === 'red') {
        heading.style.color = '#dc2626';
        heading.style.backgroundColor = 'transparent';
    } else if (val === 'blue') {
        heading.style.color = '#2563eb';
        heading.style.backgroundColor = 'transparent';
    } else if (val === 'highlight') {
        heading.style.color = '#0f172a';
        heading.style.backgroundColor = '#fde047';
    } else {
        heading.style.color = '';
        heading.style.backgroundColor = '';
    }
}

function displayPersonalInfo() {
    const info = "NAME: Jernalyn B. Navora\n" +
                 "COURSE: Bachelor of Science in Information Technology\n" +
                 "SPECIALIZATION: Technical Support & Hardware Repair\n" +
                 "LOCATION: Banga, South Cotabato\n" +
                 "EMAIL: jernalynnavora28@gmail.com\n" +
                 "CONTACT: 09105311390";

    alert(info);
}
