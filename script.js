/* ==========================================================
   JOSE BARBER SHOP — DEMO script.js
   Same functionality as the production version, plus a
   demo-mode message on form submit so nobody mistakes this
   for a live, connected booking form.
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Sticky nav shadow + back-to-top visibility */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
    backToTop.classList.toggle('visible', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* 2. Mobile menu toggle */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    mainNav.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('open');
    });
  });

  /* 3. Active nav link on scroll */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach((section) => sectionObserver.observe(section));

  /* 4. Scroll reveal animations */
  const revealTargets = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));

  /* 5. Gallery lightbox */
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryItems = document.querySelectorAll('.gallery-item:not(.gallery-item-more)');

  const openLightbox = (item) => {
    const caption = item.dataset.caption || '';
    const bgClass = Array.from(item.classList).find((c) => /^g\d$/.test(c));
    lightboxImage.className = 'lightbox-image ' + (bgClass || '');
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    lightboxClose.focus();
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => item.addEventListener('click', () => openLightbox(item)));
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });

  /* 6. Contact form — DEMO MODE
     Validates fields, but clearly tells the user this is a
     preview and nothing was actually sent. Replace this whole
     handler with a real fetch() to a booking/email service
     when building the live site. */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  const validators = {
    name: (v) => v.trim().length >= 2 || 'Please enter your full name.',
    phone: (v) => /^[\d\s()+-]{7,}$/.test(v.trim()) || 'Please enter a valid phone number.'
  };

  const showError = (field, message) => {
    const errEl = document.getElementById(`err-${field}`);
    if (errEl) errEl.textContent = message;
  };
  const clearErrors = () => {
    document.querySelectorAll('.form-error').forEach((el) => (el.textContent = ''));
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    successMsg.hidden = true;

    let isValid = true;
    Object.entries(validators).forEach(([field, validate]) => {
      const input = form.elements[field];
      const result = validate(input.value);
      if (result !== true) {
        showError(field, result);
        isValid = false;
      }
    });

    if (!isValid) {
      const firstErrorField = form.querySelector('.form-error:not(:empty)');
      if (firstErrorField) firstErrorField.closest('.form-group').querySelector('input, textarea').focus();
      return;
    }

    // DEMO MODE — no data is sent anywhere.
    successMsg.hidden = false;
    form.reset();
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  /* 7. Footer year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});