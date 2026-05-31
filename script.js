/* =============================================================================
   rahulgaibamd.com — script.js
   Scroll reveals + mobile nav. Progressive enhancement: content is visible
   without JS (opacity:1 / transform:none in CSS). JS layer adds animation.
============================================================================= */
(function () {
  'use strict';

  // Mark JS active — CSS uses `.js` prefix to opt-in to reveal animations
  document.documentElement.classList.add('js');

  // ── Mobile nav ────────────────────────────────────────────────────────────
  var toggle   = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on any nav link click (smooth scroll targets, hash links)
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click / Escape
    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── Scroll reveal ─────────────────────────────────────────────────────────
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced && 'IntersectionObserver' in window) {
    var revealOpts = { threshold: 0.08, rootMargin: '0px 0px -36px 0px' };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, revealOpts);

    document.querySelectorAll('.reveal, .reveal-stagger').forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: everything visible immediately
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ── Active nav link ───────────────────────────────────────────────────────
  var path = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav-links a[href]').forEach(function (a) {
    var href = a.getAttribute('href').split('#')[0]; // ignore hash for matching
    if (href && href !== '/' && path.startsWith(href)) {
      a.setAttribute('aria-current', 'page');
    }
  });

})();
