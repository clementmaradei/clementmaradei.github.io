(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

  // Read the saved choice before the page is painted.
  try {
    const savedTheme = window.localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      root.dataset.theme = savedTheme;
    }
  } catch {
    // The system preference still applies when storage is unavailable.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    const isDark = () =>
      root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;
    const updateToggle = () => {
      toggle.setAttribute("aria-pressed", String(isDark()));
    };

    updateToggle();
    toggle.hidden = false;
    systemTheme.addEventListener("change", updateToggle);

    toggle.addEventListener("click", () => {
      const theme = isDark() ? "light" : "dark";
      root.dataset.theme = theme;
      updateToggle();

      try {
        window.localStorage.setItem("theme", theme);
      } catch {
        // The selected theme remains applied to the current page.
      }
    });
  });
})();
