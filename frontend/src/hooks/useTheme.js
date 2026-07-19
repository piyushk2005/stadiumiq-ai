// "Hook" = a small reusable stateful-logic module (observer pattern),
// the vanilla equivalent of a React hook.
export function initTheme() {
  const stored = localStorage.getItem("theme");
  const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
  applyDark(stored === "dark" || (!stored && prefersDark));
}

export function toggleTheme() {
  const isDark = document.documentElement.getAttribute("data-bs-theme") !== "light";
  applyDark(!isDark);
}

function applyDark(isDark) {
  document.documentElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

export function bindThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.addEventListener("click", toggleTheme);
}
