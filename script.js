/* ============================================================
   SUDAIS AHMAD — PORTFOLIO JAVASCRIPT
   Navbar scroll, typing effect, scroll reveal, form handler
   ============================================================ */

// ── Navbar: add shadow on scroll + highlight active link ──
const navbar  = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links li a:not(.nav-cta)');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled class for shadow
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Active nav highlight
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 90;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ── Mobile hamburger menu ──
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

// Close mobile nav on link click
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

// ── Typing animation in hero ──
const typingEl = document.getElementById('typingText');
const phrases  = [
  'BS Artificial Intelligence Student',
  'C++ & OOP Developer',
  'Web Developer',
  'Aspiring AI Engineer',
];

let phraseIdx = 0;
let charIdx   = 0;
let isDeleting = false;
let typingTimeout;

// Create cursor
const cursor = document.createElement('span');
cursor.classList.add('cursor');

function type() {
  const phrase = phrases[phraseIdx];

  if (!isDeleting) {
    charIdx++;
    typingEl.textContent = phrase.slice(0, charIdx);
  } else {
    charIdx--;
    typingEl.textContent = phrase.slice(0, charIdx);
  }

  // Ensure cursor stays appended
  typingEl.appendChild(cursor);

  let delay = isDeleting ? 60 : 90;

  if (!isDeleting && charIdx === phrase.length) {
    delay = 1800;           // pause at end
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx  = (phraseIdx + 1) % phrases.length;
    delay = 400;            // pause before next phrase
  }

  typingTimeout = setTimeout(type, delay);
}

// Start after hero fade-in
setTimeout(type, 800);

// ── Scroll Reveal (IntersectionObserver) ──
const revealEls = document.querySelectorAll(
  '.about-card, .skill-card, .project-card'
);

const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings within the same grid
        const siblings = [...entry.target.parentElement.children];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach(el => revealObs.observe(el));

// ── Contact form handler ──
function handleSubmit(e) {
  e.preventDefault();
  const btn     = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');
  const form    = document.getElementById('contactForm');

  btn.textContent  = 'Sending…';
  btn.disabled     = true;
  btn.style.opacity = '0.7';

  // Simulate async send (replace with fetch/emailjs in production)
  setTimeout(() => {
    form.reset();
    btn.textContent  = 'Send Message';
    btn.disabled     = false;
    btn.style.opacity = '1';
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1400);
}

// ── Smooth active section highlight on load ──
document.addEventListener('DOMContentLoaded', () => {
  // Force first scroll event to set initial state
  window.dispatchEvent(new Event('scroll'));
});
