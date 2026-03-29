/* ═══════════════════════════════════════════════════════════
   BERMAN SOCIAL — script.js
═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const nav         = document.getElementById('nav');
  const hamburger   = document.getElementById('hamburger');
  const navLinksEl  = document.getElementById('nav-links');
  const navLinks    = document.querySelectorAll('.nav-link');
  const sections    = document.querySelectorAll('section[id]');
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  /* ─── 1. NAV SCROLL STATE ────────────────────────────── */
  function handleNavScroll() {
    nav.classList.toggle('nav-scrolled', window.scrollY > 60);
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();


  /* ─── 2. HAMBURGER MENU ──────────────────────────────── */
  if (hamburger && navLinksEl) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinksEl.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when any nav link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksEl.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }


  /* ─── 3. SMOOTH SCROLL ───────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = nav ? nav.getBoundingClientRect().height : 68;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });


  /* ─── 4. INTERSECTION OBSERVER — SCROLL ANIMATIONS ──── */
  const animateEls = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = parseInt(el.dataset.delay || '0', 10);
        setTimeout(() => el.classList.add('is-visible'), delay);
        observer.unobserve(el);
      }
    });
  }, {
    threshold:   0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  animateEls.forEach(el => observer.observe(el));

  // Immediately reveal elements already in viewport on load
  window.addEventListener('load', () => {
    animateEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const delay = parseInt(el.dataset.delay || '0', 10);
        setTimeout(() => el.classList.add('is-visible'), delay);
        observer.unobserve(el);
      }
    });
  });


  /* ─── 5. ACTIVE NAV LINK ON SCROLL ──────────────────── */
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    threshold:   0.4,
    rootMargin: `-${nav ? nav.offsetHeight : 68}px 0px 0px 0px`
  });

  sections.forEach(section => sectionObserver.observe(section));


  /* ─── 6. CONTACT FORM FALLBACK ───────────────────────── */
  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', function (e) {
      const action = this.getAttribute('action') || '';

      if (action.includes('YOUR_FORM_ID')) {
        e.preventDefault();
        this.hidden = true;
        formSuccess.hidden = false;
        this.reset();
      }
    });
  }

})();
