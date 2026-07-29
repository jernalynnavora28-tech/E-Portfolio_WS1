/**
 * Executes automatically when the page completes loading (body onload).
 */
function handlePageLoad() {
    alert("Welcome to Jernalyn B. Navora's IT Portfolio!");
    applySavedTheme();
}

/**
 * Checks localStorage for user's theme choice and applies it.
 */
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

/**
 * Toggles between Light and Dark mode on button click.
 */
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) themeBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
}

/**
 * Changes the hero heading content using innerText.
 */
function changeHeadingText() {
    const heading = document.getElementById('hero-heading');
    if (!heading) return;

    const originalText = "Building practical tech and support solutions.";
    const updatedText = "Empowering IT Hardware & Full-Stack Solutions.";

    heading.innerText = (heading.innerText === originalText) ? updatedText : originalText;
}

/**
 * Modifies inline element styles when dropdown selection changes (onchange).
 * @param {HTMLSelectElement} selectElement - The select menu element passed using 'this'.
 */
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

/**
 * Displays personal details using window.alert().
 */
function displayPersonalInfo() {
    const info = "NAME: Jernalyn B. Navora\n" +
                 "COURSE: Bachelor of Science in Information Technology\n" +
                 "SPECIALIZATION: Technical Support & Hardware Repair\n" +
                 "LOCATION: Banga, South Cotabato\n" +
                 "EMAIL: jernalynnavora28@gmail.com\n" +
                 "CONTACT: 09105311390";

    alert(info);
}