/**
 * =============================================
 *  Portfolio Script – Sivasubramanian M
 *  Vanilla JS | No dependencies
 * =============================================
 */

'use strict';

/* =========================================
   1. LOADING SCREEN
   ========================================= */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    // Trigger hero animations
    document.querySelectorAll('.hero .reveal-left, .hero .reveal-right').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 200);
    });
  }, 800);
});

// Prevent flash
document.body.style.overflow = 'hidden';

/* =========================================
   2. THEME TOGGLE (Light / Dark Mode)
   ========================================= */
const body       = document.getElementById('body');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon  = document.getElementById('theme-icon');

// Load saved preference
const savedTheme = localStorage.getItem('portfolio-theme') || 'light-mode';
body.className = savedTheme;
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const isDark = body.classList.contains('dark-mode');
  const newTheme = isDark ? 'light-mode' : 'dark-mode';
  body.className = newTheme;
  localStorage.setItem('portfolio-theme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark-mode' ? 'bx bx-moon' : 'bx bx-sun';
}

/* =========================================
   3. NAVBAR – Scroll + Active + Mobile
   ========================================= */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
const allNavLinks = document.querySelectorAll('.nav__link');
const sections  = document.querySelectorAll('section[id]');

// Scroll behaviour
window.addEventListener('scroll', () => {
  // Sticky background
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link highlight
  highlightActiveSection();

  // Back to top
  const backBtn = document.getElementById('back-to-top');
  if (window.scrollY > 400) {
    backBtn.classList.add('visible');
  } else {
    backBtn.classList.remove('visible');
  }
}, { passive: true });

function highlightActiveSection() {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const top    = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < bottom) {
      allNavLinks.forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.nav__link[data-section="${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}

// Mobile hamburger
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = target.offsetTop - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72);
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

/* =========================================
   4. BACK TO TOP
   ========================================= */
document.getElementById('back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================
   5. INTERSECTION OBSERVER – REVEAL
   ========================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

// Stagger siblings
function applyStaggerDelay(selector) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.dataset.delay = i * 80;
  });
}

applyStaggerDelay('.skill__card');
applyStaggerDelay('.project__card');
applyStaggerDelay('.cert__card');
applyStaggerDelay('.achievement__card');
applyStaggerDelay('.interest__card');

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* =========================================
   6. ANIMATED COUNTERS
   ========================================= */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat__number').forEach(el => {
  counterObserver.observe(el);
});

function animateCounter(el) {
  const target  = parseInt(el.dataset.target, 10);
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

/* =========================================
   7. SKILLS FILTER
   ========================================= */
const filterBtns  = document.querySelectorAll('.filter__btn');
const skillCards  = document.querySelectorAll('.skill__card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    skillCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        // Re-trigger animation
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = '';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* =========================================
   8. SKILL PROGRESS BARS
   ========================================= */
const skillBarObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const progress = entry.target.querySelector('.skill__progress');
      if (progress) {
        const width = progress.dataset.width;
        setTimeout(() => {
          progress.style.width = width + '%';
        }, 200);
      }
      skillBarObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

skillCards.forEach(card => skillBarObserver.observe(card));

/* =========================================
   9. CONTACT FORM
   ========================================= */
const contactForm   = document.getElementById('contact-form');
const formSuccess   = document.getElementById('form-success');
const submitBtn     = document.getElementById('submit-btn');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    shakeElement(submitBtn);
    return;
  }

  if (!isValidEmail(email)) {
    shakeElement(document.getElementById('email'));
    return;
  }

  // Simulate sending
  submitBtn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Sending...';
  submitBtn.disabled = true;

  await new Promise(resolve => setTimeout(resolve, 1500));

  submitBtn.innerHTML = '<i class="bx bx-check"></i> Sent!';
  formSuccess.classList.add('show');
  contactForm.reset();

  setTimeout(() => {
    submitBtn.innerHTML = '<i class="bx bx-send"></i> Send Message';
    submitBtn.disabled = false;
    formSuccess.classList.remove('show');
  }, 4000);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeElement(el) {
  el.style.animation = 'none';
  el.offsetHeight;
  el.style.animation = 'shake 0.5s ease';
  setTimeout(() => { el.style.animation = ''; }, 500);
}

// Add shake keyframes dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  15% { transform: translateX(-8px); }
  45% { transform: translateX(8px); }
  75% { transform: translateX(-4px); }
}
`;
document.head.appendChild(shakeStyle);

/* =========================================
   10. HERO PARALLAX (subtle)
   ========================================= */
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero__container');
  if (hero && scrolled < window.innerHeight) {
    hero.style.transform = `translateY(${scrolled * 0.15}px)`;
  }
}, { passive: true });

/* =========================================
   11. CURSOR GLOW (desktop only)
   ========================================= */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

/* =========================================
   12. TYPING EFFECT – Hero subtitle
   ========================================= */
const subtitleEl = document.querySelector('.hero__subtitle');
if (subtitleEl) {
  const texts = [
    'Computer Science & Engineering Student',
    'AI & Machine Learning Enthusiast',
    'AWS Cloud Computing Intern',
    'Full Stack Web Developer'
  ];
  let textIndex   = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let typingTimer = null;

  function type() {
    const currentText = texts[textIndex];

    if (isDeleting) {
      subtitleEl.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      subtitleEl.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 50 : 80;

    if (!isDeleting && charIndex === currentText.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting  = false;
      textIndex   = (textIndex + 1) % texts.length;
      speed = 400;
    }

    typingTimer = setTimeout(type, speed);
  }

  // Start after loading animation
  setTimeout(type, 1600);
}

/* =========================================
   13. ACTIVE NAV ON LOAD
   ========================================= */
window.addEventListener('DOMContentLoaded', () => {
  highlightActiveSection();
});

/* =========================================
   14. CARD TILT EFFECT (desktop)
   ========================================= */
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.project__card, .cert__card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left - rect.width  / 2;
      const y      = e.clientY - rect.top  - rect.height / 2;
      const rotateX = (-y / rect.height) * 8;
      const rotateY = (x  / rect.width)  * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });
}

/* =========================================
   15. KEYBOARD NAVIGATION
   ========================================= */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

/* =========================================
   16. PERFORMANCE – Passive scroll listeners
       & requestAnimationFrame
   ========================================= */
// Already applied { passive: true } above

console.log('%c👋 Hey there! Thanks for checking out my portfolio.', 
  'font-size: 16px; font-weight: bold; color: #2563EB;');
console.log('%c Built with ❤️ by Sivasubramanian M', 
  'font-size: 13px; color: #475569;');
