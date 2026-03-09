/* ============================================================
   JAIPAL REDDY KARRI — PORTFOLIO SCRIPTS
   Features: Smooth scroll, sticky nav, mobile menu,
             scroll reveal, skill bar animation
   ============================================================ */

(function () {
  'use strict';

  // ── DOM REFS ────────────────────────────────────────────────
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');
  const mobLinks    = document.querySelectorAll('.mob-link');
  const skillBars   = document.querySelectorAll('.skill-bar');
  const revealEls   = document.querySelectorAll('.reveal');

  // ── STICKY NAV SHADOW ───────────────────────────────────────
  function onScroll () {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // ── HAMBURGER / MOBILE MENU ──────────────────────────────────
  hamburger.addEventListener('click', function () {
    const isOpen = hamburger.classList.toggle('open');
    if (isOpen) {
      mobileMenu.classList.add('open');
      document.body.style.overflow = 'hidden'; // prevent scroll when menu open
    } else {
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Close mobile menu when a link is clicked
  mobLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target) && mobileMenu.classList.contains('open')) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // ── INTERSECTION OBSERVER — SCROLL REVEAL ───────────────────
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // fire only once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  // ── SKILL BAR ANIMATION ──────────────────────────────────────
  // Animate bars when the skills section enters the viewport
  const skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          skillBars.forEach(function (bar) {
            bar.classList.add('animate');
          });
          skillObserver.disconnect();
        }
      });
    },
    { threshold: 0.2 }
  );

  const skillsSection = document.getElementById('skills');
  if (skillsSection) skillObserver.observe(skillsSection);

  // ── ADD REVEAL CLASSES TO SECTIONS ──────────────────────────
  // Apply reveal on key elements programmatically for cleaner HTML
  function applyReveal (selector, delayClass) {
    document.querySelectorAll(selector).forEach(function (el, i) {
      el.classList.add('reveal');
      if (delayClass) {
        // Stagger delay for grid children
        const delays = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];
        el.classList.add(delays[i % 4] || '');
      }
      revealObserver.observe(el);
    });
  }

  applyReveal('.project-card', true);
  applyReveal('.skill-group', true);
  applyReveal('.achieve-item', false);
  applyReveal('.edu-card', false);
  applyReveal('.about-grid', false);

  // ── ACTIVE NAV LINK HIGHLIGHT ────────────────────────────────
  const sections    = document.querySelectorAll('section[id]');
  const navAnchors  = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(function (a) {
            if (a.getAttribute('href') === '#' + id) {
              a.style.color = 'var(--ink)';
            } else {
              a.style.color = '';
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(function (s) { sectionObserver.observe(s); });

  // ── INITIAL CALL ─────────────────────────────────────────────
  onScroll();

})();
