/* ========================================
   THE LEMON CO. — PREMIUM INTERACTIONS
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  initScrollHeader();
  initMobileNav();
  initScrollReveal();
  initAnimatedCounters();
  initMenuTabs();
  initForms();
  initSmoothScroll();
  setActiveNavLink();
  initParallaxBlobs();
});

/* --- Sticky Glassmorphic Header --- */
function initScrollHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  const check = () => header.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', check, { passive: true });
  check();
}

/* --- Mobile Nav with Overlay --- */
function initMobileNav() {
  const btn = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav-mobile');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.classList.toggle('active');
    document.body.style.overflow = open ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* --- Scroll Reveal (IntersectionObserver) --- */
function initScrollReveal() {
  const els = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger, .timeline-item'
  );
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = parseInt(el.dataset.delay || '0', 10);
        if (delay > 0) {
          setTimeout(() => el.classList.add('visible'), delay);
        } else {
          el.classList.add('visible');
        }
        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

/* --- Animated Number Counters --- */
function initAnimatedCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '+';
        animateCount(el, 0, target, 1800, suffix);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => observer.observe(c));
}

function animateCount(el, start, end, duration, suffix) {
  const startTime = performance.now();
  const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutExpo(progress);
    const current = Math.round(start + (end - start) * eased);
    el.textContent = current + suffix;

    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* --- Menu Page Tab Navigation --- */
function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab');
  const cats = document.querySelectorAll('.menu-category');
  if (!tabs.length || !cats.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.category;
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      cats.forEach((c) => {
        c.classList.remove('active');
        if (c.dataset.category === target) c.classList.add('active');
      });
    });
  });
}

/* --- Form Handling --- */
function initForms() {
  document.querySelectorAll('form[data-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm(form)) return;

      const btn = form.querySelector('.form-submit');
      if (btn) {
        const original = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        setTimeout(() => {
          form.style.display = 'none';
          const msg = form.parentElement.querySelector('.form-success');
          if (msg) msg.classList.add('show');

          btn.textContent = original;
          btn.disabled = false;
          btn.style.opacity = '';
        }, 1400);
      }
    });
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach((field) => {
    if (!field.value.trim()) {
      valid = false;
      field.style.borderColor = '#FF6B3D';
      field.addEventListener(
        'input',
        () => { field.style.borderColor = 'transparent'; },
        { once: true }
      );
    } else if (
      field.type === 'email' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)
    ) {
      valid = false;
      field.style.borderColor = '#FF6B3D';
      field.addEventListener(
        'input',
        () => { field.style.borderColor = 'transparent'; },
        { once: true }
      );
    } else {
      field.style.borderColor = 'transparent';
    }
  });
  return valid;
}

/* --- Smooth Scroll for # Links --- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
}

/* --- Active Nav Link Based on Current Page --- */
function setActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-desktop a, .nav-mobile a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* --- Subtle Parallax on Hero Blobs --- */
function initParallaxBlobs() {
  const blobs = document.querySelectorAll('.hero-blob');
  if (!blobs.length) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        blobs.forEach((blob, i) => {
          const speed = (i + 1) * 0.03;
          blob.style.transform = `translateY(${y * speed}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}
