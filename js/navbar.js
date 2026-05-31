/**
 * Navbar Module
 * ---------------
 * Handles all navbar behaviour:
 *  - Sticky scroll styling (transparent → solid background)
 *  - Mobile hamburger menu open / close
 *  - Active link highlighting based on scroll position
 *  - Smooth scrolling for navigation links
 */

(function () {
  "use strict";

  /* Configuration */
  const SCROLL_THRESHOLD = 50;
  const MOBILE_BREAKPOINT = 768;
  const SCROLL_OFFSET = 100;

  document.addEventListener("DOMContentLoaded", initNavbar);

  function initNavbar() {
    const navbar = document.getElementById("navbar");
    const nav = document.getElementById("navbar-nav");
    const toggle = document.getElementById("navbar-toggle");
    const links = document.querySelectorAll(".navbar__link");
    const sections = document.querySelectorAll("section[id]");

    if (!navbar || !nav || !toggle) return;

    /* ---- Scroll background toggle ---- */

    function handleScrollBackground() {
      navbar.classList.toggle("navbar--scrolled", window.scrollY > SCROLL_THRESHOLD);
    }

    /* ---- Mobile menu ---- */

    function closeMobileMenu() {
      nav.classList.remove("navbar__nav--open");
      toggle.classList.remove("navbar__toggle--open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
      document.body.style.overflow = "";
    }

    function openMobileMenu() {
      nav.classList.add("navbar__nav--open");
      toggle.classList.add("navbar__toggle--open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close navigation menu");
      document.body.style.overflow = "hidden";
    }

    toggle.addEventListener("click", () => {
      if (nav.classList.contains("navbar__nav--open")) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    /* Close menu on Escape key */
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("navbar__nav--open")) {
        closeMobileMenu();
      }
    });

    /* Close menu when viewport expands to desktop */
    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth >= MOBILE_BREAKPOINT) {
          closeMobileMenu();
        }
      },
      { passive: true }
    );

    /* ---- Active link highlighting ---- */

    function updateActiveLink() {
      const scrollPos = window.scrollY + SCROLL_OFFSET;
      let currentSection = "";

      sections.forEach((section) => {
        const { offsetTop, offsetHeight } = section;

        if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
          currentSection = section.id;
        }
      });

      links.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${currentSection}`;
        link.classList.toggle("navbar__link--active", isActive);

        if (isActive) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    /* ---- Smooth scrolling for nav links ---- */

    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();
        closeMobileMenu();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    /* ---- Scroll listener ---- */

    window.addEventListener(
      "scroll",
      () => {
        handleScrollBackground();
        updateActiveLink();
      },
      { passive: true }
    );

    /* Initial state on page load */
    handleScrollBackground();
    updateActiveLink();
  }
})();
