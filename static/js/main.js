/**
 * Portfolio - Main JavaScript
 * Handles: scroll animations, typing effect, navbar, project filtering, contact form, cursor glow
 */

document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  initCursorGlow();
  initNavbar();
  initScrollReveal();
  initTypingEffect();
  initProjectFilter();
  initSmoothScroll();
});

/* ===== CURSOR GLOW ===== */
function initCursorGlow() {
  const glow = document.getElementById("cursorGlow");
  if (!glow || window.innerWidth < 768) return;
  document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}

/* ===== NAVBAR ===== */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section, .hero");

  // Scroll effect
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
    // Active link tracking
    let current = "";
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 200) {
        current = s.getAttribute("id");
      }
    });
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-section") === current);
    });
  });

  // Mobile menu
  if (toggle) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("active");
      links.classList.toggle("open");
    });
    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        toggle.classList.remove("active");
        links.classList.remove("open");
      });
    });
  }
}

/* ===== SCROLL REVEAL ===== */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ===== TYPING EFFECT ===== */
function initTypingEffect() {
  const el = document.getElementById("typingText");
  if (!el) return;
  const roles = [
    "Senior Software Engineer",
    "Technical Lead",
    "AI Enthusiast",
    "Machine Learning"
  ];
  let roleIndex = 0, charIndex = 0, deleting = false;

  function type() {
    const current = roles[roleIndex];
    el.textContent = current.substring(0, charIndex);

    if (!deleting) {
      charIndex++;
      if (charIndex > current.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(type, deleting ? 40 : 80);
  }
  type();
}

/* ===== PROJECT FILTER ===== */
function initProjectFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.classList.remove("hidden");
          card.style.opacity = "0";
          card.style.transform = "translateY(20px)";
          requestAnimationFrame(() => {
            card.style.transition = "opacity 0.4s, transform 0.4s";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          });
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}



/* ===== SMOOTH SCROLL ===== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}
