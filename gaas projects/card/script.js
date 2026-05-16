// 1. Grab the button and the <body> element once.
const toggleButton = document.getElementById("theme-toggle");
const body = document.body;

// 2. The key we use in localStorage.
const STORAGE_KEY = "preferred-theme";

// 3. When the button is clicked, flip the theme and update the label.
function handleToggleClick() {
    const isDarkNow = body.classList.toggle("dark");
    if (isDarkNow) {
        toggleButton.textContent = "☀ Light mode";
        localStorage.setItem(STORAGE_KEY, "dark");
    } else {
        toggleButton.textContent = "🌙 Dark mode"; // Fixed character
        localStorage.setItem(STORAGE_KEY, "light");
    }
}

// 4. Function to check the saved theme.
function loadSavedTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme === "dark") {
        body.classList.add("dark");
        toggleButton.textContent = "☀ Light mode";
    } else {
        toggleButton.textContent = "🌙 Dark mode"; // Fixed character
    }
}

// 5. Wire up the click event.
toggleButton.addEventListener("click", handleToggleClick);

// 6. CRITICAL: Actually run the function when the page loads!
loadSavedTheme();