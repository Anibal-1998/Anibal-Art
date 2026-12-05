const THEME_STORAGE_KEY = "site_theme";

function applyTheme(theme) {
  const checkbox = document.getElementById("theme-toggle");
  
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    if (checkbox) checkbox.checked = true;
  } else {
    document.documentElement.removeAttribute("data-theme");
    if (checkbox) checkbox.checked = false;
  }
  
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";
  applyTheme(savedTheme);

  const checkbox = document.getElementById("theme-toggle");
  if (checkbox) {
    checkbox.addEventListener("change", (e) => {
      applyTheme(e.target.checked ? "dark" : "light");
    });
  }
});