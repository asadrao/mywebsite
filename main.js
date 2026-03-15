// Nav: add 'scrolled' class after scrolling past hero
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// Mobile nav toggle
const toggle = document.querySelector('.nav__toggle');
toggle.addEventListener('click', () => {
  nav.classList.toggle('menu-open');
});

// Close mobile nav on link click
document.querySelectorAll('.nav__links a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('menu-open'));
});

// Contact form: simple client-side handling
const form = document.getElementById('contactForm');
const successPanel = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Basic required-field validation
  const required = form.querySelectorAll('[required]');
  let valid = true;

  required.forEach(field => {
    field.style.borderColor = '';
    if (!field.value.trim()) {
      field.style.borderColor = '#ef4444';
      valid = false;
    }
  });

  if (!valid) return;

  // Simulate async submission
  const submitBtn = form.querySelector('[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';

  setTimeout(() => {
    successPanel.classList.add('visible');
  }, 900);
});

// Intersection Observer: fade-in cards and sections
const fadeEls = document.querySelectorAll('.card, .about__inner, .contact__inner, .section-header');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity .55s ease, transform .55s ease';
  observer.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  // Elements already in view on load
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('in-view');
    }
  });
});

// CSS class toggled by observer
document.head.insertAdjacentHTML('beforeend', `<style>.in-view { opacity: 1 !important; transform: none !important; }</style>`);
