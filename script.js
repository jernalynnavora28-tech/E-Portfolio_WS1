// ==========================================
// 1. Reusable Functions & Event Triggers
// ==========================================

function logDebug(message) {
    console.log("[Debug Log]: " + message);
}

function displayWelcome() {
    logDebug("Displaying welcome message.");
    window.alert("Welcome to Jernalyn B. Navora's Web Portfolio! Feel free to explore my projects and skills.");
}

function changeHeroHeading() {
    logDebug("Attempting to change hero heading text.");
    const mainHeading = document.getElementById("hero-heading");
    if (mainHeading) {
        mainHeading.innerText = "Empowering Tech & Hardware Solutions";
        mainHeading.style.color = "#114a74"; 
        logDebug("Hero heading text and color updated successfully.");
    }
}

function toggleTheme() {
    logDebug("Toggling page theme (Light/Dark Mode).");
    const body = document.body;
    body.classList.toggle("dark-mode");
    
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (body.classList.contains("dark-mode")) {
        themeBtn.innerText = "Switch to Light Mode";
        logDebug("Theme switched to Dark Mode.");
    } else {
        themeBtn.innerText = "Switch to Dark Mode";
        logDebug("Theme switched to Light Mode.");
    }
}

function togglePersonalInfo() {
    logDebug("Toggling personal information display.");
    const infoDiv = document.getElementById("personal-info-details");
    const infoBtn = document.getElementById("personal-info-btn");
    
    if (infoDiv.style.display === "none" || infoDiv.style.display === "") {
        infoDiv.style.display = "block";
        infoBtn.innerText = "Hide Personal Info";
        logDebug("Personal information details are now visible.");
    } else {
        infoDiv.style.display = "none";
        infoBtn.innerText = "Show Personal Info";
        logDebug("Personal information details are now hidden.");
    }
}

function initNavigationScroll() {
    logDebug("Initializing navigation scroll behavior.");
    const navLinks = document.querySelectorAll("#navbar a[href^='#']");
    const navbar = document.getElementById("navbar");

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            event.preventDefault();

            const navbarHeight = navbar ? navbar.offsetHeight : 0;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 12;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });
        });
    });
}

// ==========================================
// 2. Window Event Listeners
// ==========================================

window.onload = function() {
    logDebug("Portfolio page loaded successfully.");
    
    displayWelcome();
    
    setTimeout(changeHeroHeading, 4000);
    initNavigationScroll();
};