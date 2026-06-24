/* ═══════════════════════════════════════════════════════
   TRAVELNOW — main.js
   Vanilla JS · No dependencies
═══════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  const progressBarFill = document.getElementById("progressBarFill");
  const loaderAirplane = document.getElementById("loaderAirplane");
  const percentageText = document.getElementById("percentageText");
  const statusText = document.getElementById("statusText");
  const actionWrapper = document.querySelector(".action-wrapper");
  const enterSiteBtn = document.getElementById("enterSiteBtn");
  const loaderScreen = document.getElementById("loaderScreen");

  let progress = 0;
  
  // أنيميشن عداد التحميل التلقائي المحاكي للصورة
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 5) + 1; // زيادة عشوائية ناعمة
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      
      // عند الاكتمال 100%
      statusText.innerText = "COMPLETE";
      actionWrapper.classList.add("show"); // إظهار زر الدخول
    }
    
    // تحديث مكان الطيارة وعرض الشريط والنص
    progressBarFill.style.width = `${progress}%`;
    loaderAirplane.style.left = `${progress}%`;
    percentageText.innerText = `${progress}%`;
  }, 100);

  // إخفاء الشاشة بالكامل عند ضغط زر "ENTER SITE"
  enterSiteBtn.addEventListener("click", () => {
    loaderScreen.style.opacity = "0";
    loaderScreen.style.visibility = "hidden";
    
    // إزالته تماماً بعد الاختفاء
    setTimeout(() => {
      loaderScreen.remove();
    }, 600);
  });
});

/* ─────────────────────────────────────
   1. NAVBAR — scroll behaviour + mobile
───────────────────────────────────── */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const burger    = document.getElementById('burgerBtn');
  const nav       = document.getElementById('mainNav');
  const navLinks  = nav.querySelectorAll('.navbar__link');

  /* Scroll-based class toggle */
  function onScroll() {
    const scrolled = window.scrollY > 40;
    navbar.classList.toggle('scrolled', scrolled);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* Mobile menu toggle */
  function closeMenu() {
    burger.classList.remove('open');
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  /* Close on link click */
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  /* Close on outside click */
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') &&
        !nav.contains(e.target) &&
        !burger.contains(e.target)) {
      closeMenu();
    }
  });
})();


/* ─────────────────────────────────────
   2. DESTINATION CARDS → BOOKING LINK
───────────────────────────────────── */
(function initCardLinks() {
  const destValue   = document.getElementById('destValue');
  const destPreview = document.getElementById('destPreview');
  const cardLinks   = document.querySelectorAll('.card__link[data-dest]');

  cardLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const dest = this.getAttribute('data-dest');

      /* Update booking form destination chip */
      destValue.textContent = dest + ' ✈️';
      destPreview.classList.add('active');

      /* Smooth scroll to booking */
      const bookingSection = document.getElementById('booking');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ─────────────────────────────────────
   3. BOOKING FORM — validation + submit
───────────────────────────────────── */
(function initBookingForm() {
  const form        = document.getElementById('bookingForm');
  const fullName    = document.getElementById('fullName');
  const email       = document.getElementById('email');
  const phone       = document.getElementById('phone');
  const submitBtn   = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  const nameError  = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const phoneError = document.getElementById('phoneError');

  /* Patterns */
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[\+]?[\d\s\-\(\)]{7,20}$/;

  /* Validate single field, return true if valid */
  function validateField(input, errorEl, rules) {
    const value = input.value.trim();
    let message = '';

    for (var i = 0; i < rules.length; i++) {
      var rule = rules[i];
      if (!rule.test(value)) {
        message = rule.message;
        break;
      }
    }

    if (message) {
      input.classList.add('error');
      errorEl.textContent = message;
      return false;
    } else {
      input.classList.remove('error');
      errorEl.textContent = '';
      return true;
    }
  }

  /* Live validation on blur */
  fullName.addEventListener('blur', function () {
    validateField(fullName, nameError, [
      { test: function(v) { return v.length > 0; },  message: 'Full name is required.' },
      { test: function(v) { return v.length >= 3; }, message: 'Name must be at least 3 characters.' }
    ]);
  });

  email.addEventListener('blur', function () {
    validateField(email, emailError, [
      { test: function(v) { return v.length > 0; },        message: 'Email address is required.' },
      { test: function(v) { return emailPattern.test(v); }, message: 'Please enter a valid email address.' }
    ]);
  });

  phone.addEventListener('blur', function () {
    validateField(phone, phoneError, [
      { test: function(v) { return v.length > 0; },        message: 'Phone number is required.' },
      { test: function(v) { return phonePattern.test(v); }, message: 'Please enter a valid phone number.' }
    ]);
  });

  /* Remove error state on input */
  [fullName, email, phone].forEach(function(input) {
    input.addEventListener('input', function() {
      if (input.classList.contains('error')) {
        input.classList.remove('error');
      }
    });
  });

  /* Form submit */
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const validName  = validateField(fullName, nameError, [
      { test: function(v) { return v.length > 0; },  message: 'Full name is required.' },
      { test: function(v) { return v.length >= 3; }, message: 'Name must be at least 3 characters.' }
    ]);

    const validEmail = validateField(email, emailError, [
      { test: function(v) { return v.length > 0; },        message: 'Email address is required.' },
      { test: function(v) { return emailPattern.test(v); }, message: 'Please enter a valid email address.' }
    ]);

    const validPhone = validateField(phone, phoneError, [
      { test: function(v) { return v.length > 0; },        message: 'Phone number is required.' },
      { test: function(v) { return phonePattern.test(v); }, message: 'Please enter a valid phone number.' }
    ]);

    if (!validName || !validEmail || !validPhone) return;

    /* Simulate async submission */
    submitBtn.disabled = true;
    var btnText = submitBtn.querySelector('.booking-form__submit-text');
    btnText.textContent = 'Transmitting…';

    setTimeout(function () {
      submitBtn.style.display = 'none';
      formSuccess.classList.add('visible');
      form.reset();
    }, 1400);
  });
})();


/* ─────────────────────────────────────
   4. SCROLL REVEAL (intersection observer)
───────────────────────────────────── */
(function initReveal() {
  /* Skip if browser doesn't support */
  if (!('IntersectionObserver' in window)) return;

  /* Add CSS for initial hidden state */
  var style = document.createElement('style');
  style.textContent =
    '.reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.65s cubic-bezier(0.19, 1, 0.22, 1), transform 0.65s cubic-bezier(0.19, 1, 0.22, 1); }' +
    '.reveal.visible { opacity: 1; transform: translateY(0); }';
  document.head.appendChild(style);

  /* Mark elements for reveal */
  var targets = document.querySelectorAll('.card, .booking-form, .booking__left, .destinations__header');
  targets.forEach(function(el) { el.classList.add('reveal'); });

  /* Stagger cards */
  var cards = document.querySelectorAll('.card');
  cards.forEach(function(card, i) {
    card.style.transitionDelay = (i * 0.12) + 's';
  });

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(function(el) { observer.observe(el); });
})();
