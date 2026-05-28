/* main.js — Global Logic | גיל סיטון — מטפלת רגשית */
'use strict';

/* ========================
   Theme Toggle
   ======================== */
(function initTheme() {
  const saved = localStorage.getItem('theme');
  const theme = saved || 'light';
  document.documentElement.setAttribute('data-theme', theme);
})();

document.addEventListener('DOMContentLoaded', function () {

  /* ========================
     Theme Toggle Button — Fix 2: Dynamic aria-label
     ======================== */
  function updateThemeToggleLabels() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const label = isDark ? 'עבור למצב בהיר' : 'עבור למצב כהה';
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      btn.setAttribute('aria-label', label);
    });
  }

  /* Set correct label on page load (theme may already be dark from localStorage) */
  updateThemeToggleLabels();

  document.querySelectorAll('.theme-toggle').forEach(function (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeToggleLabels();
    });
  });

  /* ========================
     Mobile Navigation
     ======================== */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.classList.toggle('is-open', !isOpen);
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ========================
     Active Nav Link
     ======================== */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ========================
     Scroll Reveal Animation
     ======================== */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: show all
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ========================
     FAQ Accordion
     ======================== */
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');

      // Close all
      document.querySelectorAll('.faq-item.is-open').forEach(function (open) {
        open.classList.remove('is-open');
        open.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Open this one
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ========================
     Smooth Scroll Anchors
     ======================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ========================
     Nav Shadow on Scroll
     ======================== */
  const siteNav = document.querySelector('.site-nav');
  if (siteNav) {
    window.addEventListener('scroll', function () {
      siteNav.classList.toggle('is-scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* ========================
     Click Tracking (WhatsApp & Phone)
     ======================== */
  document.addEventListener('click', function (e) {
    const anchor = e.target.closest('a');
    if (!anchor) return;

    const href = anchor.getAttribute('href') || '';

    // WhatsApp Tracking
    if (href.includes('wa.me') || href.includes('whatsapp.com') || href.startsWith('whatsapp:')) {
      try {
        if (typeof gtag === 'function') {
          gtag('event', 'whatsapp_click', {
            'event_category': 'engagement',
            'event_label': href
          });
        }
      } catch (err) {
        console.warn('GA4 WhatsApp tracking failed:', err);
      }
      try {
        if (typeof fbq === 'function') {
          fbq('track', 'Contact', {
            'content_name': 'whatsapp',
            'content_category': 'cta'
          });
        }
      } catch (err) {
        console.warn('Meta Pixel WhatsApp tracking failed:', err);
      }
    }

    // Phone Tracking
    if (href.startsWith('tel:')) {
      try {
        if (typeof gtag === 'function') {
          gtag('event', 'phone_click', {
            'event_category': 'engagement',
            'event_label': href
          });
        }
      } catch (err) {
        console.warn('GA4 Phone tracking failed:', err);
      }
      try {
        if (typeof fbq === 'function') {
          fbq('track', 'Contact', {
            'content_name': 'phone',
            'content_category': 'cta'
          });
        }
      } catch (err) {
        console.warn('Meta Pixel Phone tracking failed:', err);
      }
    }
  });

});
