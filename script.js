// Select the dark/light mode toggle button from the DOM
const themeToggleBtn = document.getElementById("theme-toggle");

// Apply the saved theme if the user previously selected dark mode
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggleBtn.textContent = "Light Mode";
  themeToggleBtn.setAttribute("aria-pressed", "true");
}

// Toggle dark mode when the button is clicked
themeToggleBtn.addEventListener("click", function () {
  const isDarkMode = document.body.classList.toggle("dark-mode");

  // Update button label, accessibility state, and saved preference
  if (isDarkMode) {
    themeToggleBtn.textContent = "Light Mode";
    themeToggleBtn.setAttribute("aria-pressed", "true");
    localStorage.setItem("theme", "dark");
  } else {
    themeToggleBtn.textContent = "Dark Mode";
    themeToggleBtn.setAttribute("aria-pressed", "false");
    localStorage.setItem("theme", "light");
  }
});
