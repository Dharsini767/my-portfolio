

const themeButton = document.getElementById("theme-toggle");

// Get previously saved theme
let currentTheme = localStorage.getItem("theme") || "light";

// Apply saved theme
document.documentElement.setAttribute("data-theme", currentTheme);

// Update button text
function updateButton() {
    if (themeButton) {
        themeButton.textContent =
            currentTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
    }
}

updateButton();

// Change theme when button is clicked
if (themeButton) {
    themeButton.addEventListener("click", function () {

        currentTheme = currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", currentTheme);

        // Save selected theme
        localStorage.setItem("theme", currentTheme);

        updateButton();
    });
}
