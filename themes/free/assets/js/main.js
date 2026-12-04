const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
  const root = document.documentElement;
  const storedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = storedTheme ?? (prefersDark ? "dark" : "light");

  const setTheme = (theme) => {
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
    themeToggle.querySelector("span").textContent = theme === "dark" ? "☀" : "☾";
  };

  setTheme(initialTheme);

  themeToggle.addEventListener("click", () => {
    const theme = root.classList.contains("dark") ? "light" : "dark";
    setTheme(theme);
    localStorage.setItem("theme", theme);
  });
}