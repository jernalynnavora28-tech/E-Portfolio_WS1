/**
 * Reusable Helper Function: Output a formatted debug message to the browser console.
 * @param {string} action - Description of the action occurring.
 * @param {any} [data=null] - Optional additional debug data.
 */
function logDebug(action, data = null) {
    const timestamp = new Date().toLocaleTimeString();
    if (data !== null) {
        console.log(`[DEBUG - ${timestamp}] ${action}:`, data);
    } else {
        console.log(`[DEBUG - ${timestamp}] ${action}`);
    }
}

/**
 * Event Handler: Executed on page load (`onload` event on <body>).
 * Triggers a welcome window alert and initializes console logging.
 */
function handlePageLoad() {
    logDebug("Page load event triggered (onload)");
    
    // Requirement: Display a welcome message using window.alert()
    window.alert("Welcome to Jernalyn B. Navora's IT & Web Portfolio!");
    
    applyStoredTheme();
    initNavigationScroll();
    logDebug("Portfolio initialized successfully");
}

/**
 * Helper Function: Updates the theme toggle button text.
 */
function setThemeButtonLabel() {
    const button = document.getElementById('theme-toggle-btn');
    if (!button) return;

    const isDark = document.body.classList.contains('dark-mode');
    button.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    logDebug("Theme toggle button label updated", button.textContent);
}

/**
 * Reusable Function: Reads saved theme from localStorage and applies it.
 */
function applyStoredTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        logDebug("Applied saved theme", "dark");
    } else {
        document.body.classList.remove('dark-mode');
        logDebug("Applied saved theme", "light");
    }
    setThemeButtonLabel();
}

/**
 * Reusable Function: Toggles the Light/Dark mode state on button click.
 */
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    
    logDebug("Theme toggled by user", isDark ? "dark" : "light");
    setThemeButtonLabel();
}

/**
 * Reusable Function: Changes heading text content using innerText.
 */
function changeHeadingText() {
    const heroHeading = document.getElementById('hero-heading');
    if (!heroHeading) return;

    const originalText = "Building practical tech and support solutions.";
    const updatedText = "Empowering IT Hardware & Full-Stack Solutions.";

    // Requirement: Change text content using innerText
    if (heroHeading.innerText === originalText) {
        heroHeading.innerText = updatedText;
    } else {
        heroHeading.innerText = originalText;
    }

    logDebug("Heading text updated via innerText", heroHeading.innerText);
}

/**
 * Event Handler (onchange): Modifies inline DOM element styles based on select option.
 * @param {HTMLSelectElement} selectElement - The dropdown element passed via `this`.
 */
function modifyHeadingStyle(selectElement) {
    const heroHeading = document.getElementById('hero-heading');
    if (!heroHeading || !selectElement) return;

    const selectedValue = selectElement.value;

    // Requirement: Modify the style of an element (color/background)
    if (selectedValue === 'red') {
        heroHeading.style.color = '#fca5a5';
        heroHeading.style.backgroundColor = 'transparent';
    } else if (selectedValue === 'blue') {
        heroHeading.style.color = '#93c5fd';
        heroHeading.style.backgroundColor = 'transparent';
    } else if (selectedValue === 'highlight') {
        heroHeading.style.color = '#0f172a';
        heroHeading.style.backgroundColor = '#fde047';
        heroHeading.style.borderRadius = '8px';
        heroHeading.style.padding = '0.2rem 0.5rem';
    } else {
        heroHeading.style.color = '';
        heroHeading.style.backgroundColor = '';
        heroHeading.style.padding = '';
    }

    logDebug("Heading style modified dynamically", selectedValue);
}

/**
 * Reusable Function: Displays personal information directly in a window alert.
 */
function displayPersonalInfo() {
    logDebug("Display personal info triggered via window.alert()");

    const infoText = "NAME: Jernalyn B. Navora\n" +
                     "COURSE: Bachelor of Science in Information Technology\n" +
                     "SPECIALIZATION: Technical Support & Hardware Repair\n" +
                     "STATUS: Active IT Student\n" +
                     "LOCATION: Bario Cinco, Banga, South Cotabato\n" +
                     "EMAIL: jernalynnavora28@gmail.com\n" +
                     "CONTACT: 09105311390";

    // Requirement: Show personal information on a window.alert()
    window.alert(infoText);
}

/**
 * Reusable Function: Handles smooth internal navbar scrolling.
 */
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

            logDebug("Navigated smoothly to section", targetId);
        });
    });
}