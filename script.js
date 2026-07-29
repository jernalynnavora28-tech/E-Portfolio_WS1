/**
 * Reusable Helper Function: Outputs debug messages to the browser console.
 * @param {string} message - Message text describing the action.
 * @param {any} [data=null] - Optional additional debug data.
 */
function logDebug(message, data = null) {
    const time = new Date().toLocaleTimeString();
    if (data !== null) {
        console.log(`[DEBUG - ${time}] ${message}:`, data);
    } else {
        console.log(`[DEBUG - ${time}] ${message}`);
    }
}

/**
 * Event Handler: Executed on page load (`onload` event on <body>).
 * Shows a welcome window alert and logs startup tasks.
 */
function handlePageLoad() {
    logDebug("Page loaded successfully via onload event");
    
    // Requirement: Display a welcome message using window.alert()
    window.alert("Welcome to Jernalyn B. Navora's Personal Website!");
    
    applyStoredTheme();
}

/**
 * Reusable Function: Reads saved theme from localStorage and applies it.
 */
function applyStoredTheme() {
    const savedTheme = localStorage.getItem('simple-portfolio-theme');
    const button = document.getElementById('theme-toggle-btn');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (button) button.textContent = '☀️ Switch to Light Mode';
        logDebug("Applied saved theme", "dark");
    } else {
        document.body.classList.remove('dark-mode');
        if (button) button.textContent = '🌙 Switch to Dark Mode';
        logDebug("Applied saved theme", "light");
    }
}

/**
 * Reusable Function: Toggles Light/Dark mode on button click.
 */
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    const button = document.getElementById('theme-toggle-btn');

    localStorage.setItem('simple-portfolio-theme', isDark ? 'dark' : 'light');
    
    if (button) {
        button.textContent = isDark ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode';
    }

    logDebug("Theme toggled by user", isDark ? "dark" : "light");
}

/**
 * Reusable Function: Changes heading text content using innerText.
 */
function changeHeadingText() {
    const heading = document.getElementById('hero-heading');
    if (!heading) return;

    const originalText = "Building practical tech and support solutions.";
    const updatedText = "Welcome! I am an IT Student & Hardware Specialist.";

    // Requirement: Change text content using innerText
    if (heading.innerText === originalText) {
        heading.innerText = updatedText;
    } else {
        heading.innerText = originalText;
    }

    logDebug("Heading text updated via innerText", heading.innerText);
}

/**
 * Event Handler (onchange): Modifies DOM inline element styles based on drop-down choice.
 * @param {HTMLSelectElement} selectElement - Dropdown element passed via `this`.
 */
function modifyHeadingStyle(selectElement) {
    const heading = document.getElementById('hero-heading');
    if (!heading || !selectElement) return;

    const selectedValue = selectElement.value;

    // Requirement: Modify style of an element (color / background)
    if (selectedValue === 'red') {
        heading.style.color = '#cc0000';
        heading.style.backgroundColor = 'transparent';
    } else if (selectedValue === 'blue') {
        heading.style.color = '#0000cc';
        heading.style.backgroundColor = 'transparent';
    } else if (selectedValue === 'highlight') {
        heading.style.color = '#000000';
        heading.style.backgroundColor = '#ffff00';
    } else {
        heading.style.color = '';
        heading.style.backgroundColor = '';
    }

    logDebug("Heading style modified dynamically", selectedValue);
}

/**
 * Reusable Function: Displays personal info in a popup window alert.
 */
function displayPersonalInfo() {
    logDebug("Personal info requested via window.alert()");

    const info = "NAME: Jernalyn B. Navora\n" +
                 "COURSE: BS in Information Technology\n" +
                 "SPECIALIZATION: Hardware Repair & Tech Support\n" +
                 "LOCATION: Bario Cinco, Banga, South Cotabato\n" +
                 "EMAIL: jernalynnavora28@gmail.com\n" +
                 "CONTACT: 09105311390";

    // Requirement: Show personal info on a window.alert()
    window.alert(info);
}
