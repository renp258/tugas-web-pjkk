// ─── SMOOTH SCROLL & ACTIVE NAV ──────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Update active nav link based on scroll position
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
});

// ─── INTERSECTION OBSERVER - ANIMASI SAAT MASUK VIEWPORT ──────
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fadeInView');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe feature cards dan section elements
document.querySelectorAll('.feature-card, .badge, .price-block, .spec-table').forEach(el => {
  observer.observe(el);
});

// ─── BADGE PRODUK - INTERACTIVE ─────────────────────────────
const badges = document.querySelectorAll('.badge');
badges.forEach(badge => {
  badge.addEventListener('click', function() {
    // Toggle active state
    this.classList.toggle('active');
  });
  
  // Hover effect
  badge.style.cursor = 'pointer';
  badge.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.05)';
    this.style.transition = 'transform 0.2s';
  });
  badge.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
  });
});

// ─── COUNTER ANIMATION - UNTUK STATS ────────────────────────
function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    element.textContent = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// ─── MOBILE MENU TOGGLE ──────────────────────────────────────
function createMobileMenu() {
  const nav = document.querySelector('nav');
  const navLinks = document.querySelector('.nav-links');
  
  // Buat hamburger button jika belum ada
  if (window.innerWidth <= 900 && !document.querySelector('.hamburger')) {
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '☰';
    hamburger.style.cssText = `
      display: none;
      background: none;
      border: none;
      color: var(--accent);
      font-size: 24px;
      cursor: pointer;
      z-index: 101;
    `;
    
    nav.insertBefore(hamburger, nav.querySelector('.nav-cta'));
    
    hamburger.addEventListener('click', () => {
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
  }
}

window.addEventListener('resize', createMobileMenu);
createMobileMenu();

// ─── SCROLL HINT ANIMATION ──────────────────────────────────
const scrollHint = document.querySelector('.scroll-hint');
if (scrollHint) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      scrollHint.style.opacity = '0';
      scrollHint.style.pointerEvents = 'none';
    } else {
      scrollHint.style.opacity = '1';
      scrollHint.style.pointerEvents = 'auto';
    }
  });
}

// ─── BUTTON HOVER EFFECTS ───────────────────────────────────
document.querySelectorAll('.btn-order, .btn-wa, .btn-primary').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px)';
    this.style.transition = 'all 0.2s';
  });
  btn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// ─── FORM VALIDATION (JIKA ADA FORM) ────────────────────────
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// ─── PAGE LOAD ANIMATION ────────────────────────────────────
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// ─── KEYBOARD SHORTCUTS ─────────────────────────────────────
document.addEventListener('keydown', (e) => {
  // H = Home, K = Keunggulan, P = Produk, F = Footer
  if (e.ctrlKey && e.key === 'h') {
    e.preventDefault();
    document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
  }
  if (e.ctrlKey && e.key === 'k') {
    e.preventDefault();
    document.querySelector('#keunggulan').scrollIntoView({ behavior: 'smooth' });
  }
  if (e.ctrlKey && e.key === 'p') {
    e.preventDefault();
    document.querySelector('#produk').scrollIntoView({ behavior: 'smooth' });
  }
});

// ─── PARALLAX EFFECT (OPTIONAL) ──────────────────────────────
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroInner = document.querySelector('.hero-inner');
  if (heroInner) {
    heroInner.style.transform = `translateY(${scrollY * 0.5}px)`;
  }
});

console.log('✅ CableCraft website interaktif sudah aktif!');
