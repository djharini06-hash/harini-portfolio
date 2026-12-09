document.addEventListener("DOMContentLoaded", () => {
  // Update the copyright year.
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // Responsive mobile navigation.
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navLinks.classList.toggle("open", !isOpen);
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Light / dark theme. Remember the visitor's choice in this browser.
  const themeButton = document.querySelector(".theme-toggle");
  const savedTheme = localStorage.getItem("harini-theme");
  const preferredDark = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (preferredDark ? "dark" : "light");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeButton) {
      const dark = theme === "dark";
      themeButton.textContent = dark ? "☀️ Theme" : "🌙 Theme";
      themeButton.setAttribute("aria-pressed", String(dark));
      themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }
  }
  applyTheme(initialTheme);
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("harini-theme", next);
      applyTheme(next);
    });
  }

  // Prepare an email from the contact form. Messages are not stored by this demo.
  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = data.get("name");
      const email = data.get("email");
      const message = data.get("message");
      const subject = encodeURIComponent("Portfolio contact from " + name);
      const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
      document.querySelector("#form-status").textContent =
        "Your email app should open with the message prepared. Add a recipient address before sending.";
      window.location.href = "mailto:?subject=" + subject + "&body=" + body;
    });
  }
});
