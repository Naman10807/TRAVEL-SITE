/**
 * Travel Website — Main Script
 * (Contact form & non-navbar smooth scroll)
 */

document.addEventListener("DOMContentLoaded", () => {
  initSmoothScroll();
  initContactForm();
});

/**
 * Smooth scrolling for in-page anchor links
 * (excludes navbar links — handled by navbar.js)
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]:not([href="#"]):not(.navbar__link)').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));

      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");

  if (!form) return;

  const successMessage = document.getElementById("contact-success");

  const fields = [
    {
      input: document.getElementById("contact-name"),
      errorEl: document.getElementById("contact-name-error"),
      validate(value) {
        return value.trim() ? "" : "Name is required.";
      },
    },
    {
      input: document.getElementById("contact-email"),
      errorEl: document.getElementById("contact-email-error"),
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) return "Email is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
          return "Please enter a valid email address.";
        }
        return "";
      },
    },
    {
      input: document.getElementById("contact-message"),
      errorEl: document.getElementById("contact-message-error"),
      validate(value) {
        return value.trim() ? "" : "Message is required.";
      },
    },
  ];

  function showError(field, message) {
    field.errorEl.textContent = message;
    field.input.classList.add("contact__input--error");
    field.input.setAttribute("aria-invalid", "true");
  }

  function clearError(field) {
    field.errorEl.textContent = "";
    field.input.classList.remove("contact__input--error");
    field.input.removeAttribute("aria-invalid");
  }

  function validateField(field) {
    const message = field.validate(field.input.value);
    if (message) {
      showError(field, message);
      return false;
    }
    clearError(field);
    return true;
  }

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.errorEl.textContent) validateField(field);
      successMessage.hidden = true;
    });

    field.input.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.hidden = true;

    const isValid = fields.every(validateField);

    if (!isValid) {
      fields
        .find((field) => field.input.classList.contains("contact__input--error"))
        ?.input.focus();
      return;
    }

    form.reset();
    fields.forEach(clearError);
    successMessage.hidden = false;
  });
}
