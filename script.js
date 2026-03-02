/* ============================================
   MINDMOSAIC - Portfolio Interactivity
   Author: Rakshika Rana
   ============================================ */

(function () {
  'use strict';

  /* ---------- DOM References ---------- */
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobileNav');
  const mobileLinks = mobileNav.querySelectorAll('a');
  const navLinks    = document.querySelectorAll('.nav-links a');
  const reveals     = document.querySelectorAll('.reveal');
  const contactForm = document.getElementById('contactFormEl');
  const formSuccess = document.getElementById('formSuccess');

  /* ============================================
     1. NAVBAR — scroll styling & active link
     ============================================ */
  function handleScroll() {
    /* Sticky background */
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    /* Highlight active section link */
    const sections = document.querySelectorAll('section[id]');
    let currentId = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

  /* ============================================
     2. MOBILE MENU
     ============================================ */
  function toggleMobileMenu() {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleMobileMenu);

  /* Close mobile menu on link click */
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  /* Also support keyboard (Enter/Space) on hamburger */
  hamburger.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMobileMenu();
    }
  });

  /* ============================================
     3. REVEAL-ON-SCROLL ANIMATIONS
     ============================================ */
  function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.88;
    reveals.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < triggerBottom) {
        el.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll, { passive: true });
  window.addEventListener('load', revealOnScroll);

  /* ============================================
     4. SMOOTH SCROLL for anchor links
     ============================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const offset = 80; // account for fixed navbar
      const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ============================================
     5. CONTACT FORM VALIDATION
     ============================================ */
  function validateField(input, errorEl, validator) {
    const value = input.value.trim();
    const isValid = validator(value);
    input.parentElement.classList.toggle('error', !isValid);
    return isValid;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const nameInput    = document.getElementById('fullName');
    const emailInput   = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const nameValid    = validateField(nameInput,    null, val => val.length > 0);
    const emailValid   = validateField(emailInput,   null, val => emailRegex.test(val));
    const messageValid = validateField(messageInput, null, val => val.length > 0);

    if (nameValid && emailValid && messageValid) {
      /* Hide the form, show success */
      contactForm.querySelector('form').style.display = 'none';
      formSuccess.classList.add('show');

      /* Reset form after a delay (for demo) */
      setTimeout(() => {
        contactForm.querySelector('form').reset();
        contactForm.querySelector('form').querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
      }, 500);
    }
  });

  /* Clear field error on input */
  contactForm.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => {
      input.parentElement.classList.remove('error');
    });
  });

  /* ============================================
     6. SUBTLE PARALLAX on hero shapes
     ============================================ */
  const heroShapes = document.querySelectorAll('.hero-shape');

  window.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    heroShapes.forEach((shape, i) => {
      const factor = (i + 1) * 6;
      shape.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  }, { passive: true });

  /* ============================================
     7. YEAR AUTO-UPDATE (optional future-proof)
     ============================================ */
  // Footer already reads "© 2026" — static as requested.

})();
