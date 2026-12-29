// CraftWeb Mini Site — Lightweight JavaScript Interactions
// 1. Theme Toggle (with localStorage persistence)
// 2. Mobile Navigation Toggle
// 3. FAQ Accordion
// 4. Contact Form Confirmation Alert

(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = themeToggle.querySelector(".theme-label");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeLabel.textContent = isDark ? "Light" : "Dark";
  }

  const savedTheme = localStorage.getItem("craftweb-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  }

  themeToggle.addEventListener("click", function () {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("craftweb-theme", next);
  });

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");

  menuToggle.addEventListener("click", function () {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // FAQ Accordion
  const triggers = document.querySelectorAll(".accordion-trigger");
  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;

      // Close other items so only one answer is open at a time
      triggers.forEach(function (other) {
        if (other !== trigger) {
          other.setAttribute("aria-expanded", "false");
          other.nextElementSibling.hidden = true;
        }
      });

      trigger.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  // Contact Form Validation & Confirmation Alert
  const contactForm = document.getElementById("contact-form");
  const contactAlert = document.getElementById("contact-alert");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    contactAlert.hidden = false;

    if (!name || !email || !email.includes("@") || !message) {
      contactAlert.textContent = "Please fill in your name, a valid email address, and a message.";
      contactAlert.className = "form-alert is-error";
      return;
    }

    contactAlert.textContent =
      "Thank you, " + name + "! Your message has been received. I will get back to you soon.";
    contactAlert.className = "form-alert is-success";
    contactForm.reset();
  });
})();
