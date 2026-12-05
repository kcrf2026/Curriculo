(function () {
  "use strict";

  const nav = document.querySelector(".nav");
  const navLinks = document.querySelectorAll("[data-nav]");
  const backTop = document.getElementById("backTop");
  const typewriterEl = document.querySelector(".typewriter");
  const particlesContainer = document.getElementById("particles");

  function initParticles() {
    if (!particlesContainer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const count = 28;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDuration = `${8 + Math.random() * 12}s`;
      p.style.animationDelay = `${Math.random() * 8}s`;
      p.style.width = p.style.height = `${2 + Math.random() * 3}px`;
      particlesContainer.appendChild(p);
    }
  }

  function initTypewriter() {
    if (!typewriterEl) return;
    const fullText = typewriterEl.getAttribute("data-text") || "";
    let index = 0;
    typewriterEl.textContent = "";

    function type() {
      if (index < fullText.length) {
        typewriterEl.textContent += fullText.charAt(index);
        index += 1;
        setTimeout(type, 45 + Math.random() * 35);
      } else {
        typewriterEl.classList.add("typing-done");
      }
    }

    setTimeout(type, 600);
  }

  function initReveal() {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
  }

  function initNavHighlight() {
    const sections = ["hero", "experiencia", "formacao", "conhecimentos"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function initScrollUI() {
    function onScroll() {
      const y = window.scrollY;
      nav?.classList.toggle("scrolled", y > 24);
      backTop?.classList.toggle("visible", y > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backTop?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initTilt() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = document.querySelectorAll(".tilt-card");

    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function initContactDropdown() {
    const toggle = document.getElementById("contactToggle");
    const panel = document.getElementById("contactPanel");
    const wrap = toggle?.closest(".contact-dropdown");
    if (!toggle || !panel || !wrap) return;

    function setOpen(open) {
      wrap.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
    }

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(panel.hidden);
    });

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  initParticles();
  initTypewriter();
  initReveal();
  initNavHighlight();
  initScrollUI();
  initTilt();
  initContactDropdown();
})();