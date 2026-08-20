/* =========================================
   SCRIPT.JS — Portfolio Interactions
========================================= */

/* ── Preloader ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) preloader.classList.add('hidden');
  }, 2200);
});

/* ── Custom Cursor ── */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

if (cursor && follower) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  const hoverEls = document.querySelectorAll(
    'a, button, .service-card, .work-card, .filter-btn, .tool-icon, .social-link'
  );
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    });
  });
}

/* ── Navbar Scroll ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ── Active Nav Link on Scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}
window.addEventListener('scroll', updateActiveNav);

/* ── Hamburger Menu ── */
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksContainer.classList.toggle('open');
  });
}

// Close on link click
navLinksContainer && navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('open');
  });
});

/* ── Animated Counter ── */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'));
  const duration = 2000;
  const step = 16;
  const steps = duration / step;
  const increment = target / steps;
  let current = 0;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, step);
}

/* ── Scroll Reveal & Skill Bars ── */
const revealEls = document.querySelectorAll(
  '.service-card, .work-card, .process-step, .testimonial-card, .about-content, .about-visual'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 0.1}s`;
});

const countersObserved = new Set();
const barsObserved = new Set();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  observer.observe(el);
});

// Counters
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersObserved.has(entry.target)) {
      countersObserved.add(entry.target);
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// Skill bars
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !barsObserved.has(entry.target)) {
      barsObserved.add(entry.target);
      const bars = entry.target.querySelectorAll('.bar-fill');
      bars.forEach(bar => {
        const w = bar.getAttribute('data-width');
        bar.style.width = w + '%';
      });
    }
  });
}, { threshold: 0.3 });

const aboutSection = document.querySelector('.about');
if (aboutSection) barObserver.observe(aboutSection);

/* ── Work Filter ── */
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    workCards.forEach(card => {
      const cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.style.display = '';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });

    // Fix large class on filter
    if (filter !== 'all') {
      workCards.forEach(card => {
        if (card.style.display !== 'none') {
          card.classList.remove('large');
        }
      });
    } else {
      document.getElementById('work-card-1')?.classList.add('large');
      document.getElementById('work-card-4')?.classList.add('large');
    }
  });
});

/* ── Testimonials Slider (Mobile) ── */
let currentSlide = 0;
const track = document.getElementById('testimonials-track');
const cards = track ? track.querySelectorAll('.testimonial-card') : [];
const dots = document.querySelectorAll('.dot');

function goToSlide(index) {
  if (window.innerWidth > 768) return;
  cards.forEach((c, i) => {
    c.style.display = i === index ? '' : 'none';
  });
  dots.forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });
  currentSlide = index;
}

document.getElementById('slider-prev')?.addEventListener('click', () => {
  const prev = (currentSlide - 1 + cards.length) % cards.length;
  goToSlide(prev);
});

document.getElementById('slider-next')?.addEventListener('click', () => {
  const next = (currentSlide + 1) % cards.length;
  goToSlide(next);
});

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => goToSlide(i));
});

// Initialize slider on mobile
function initSlider() {
  if (window.innerWidth <= 768) {
    cards.forEach((c, i) => {
      c.style.display = i === 0 ? '' : 'none';
    });
    currentSlide = 0;
    dots.forEach((d, i) => d.classList.toggle('active', i === 0));
  } else {
    cards.forEach(c => c.style.display = '');
  }
}

initSlider();
window.addEventListener('resize', initSlider);

/* ── Contact Form ── */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  btn.innerHTML = '<span>Sending...</span>';
  btn.disabled = true;

  setTimeout(() => {
    contactForm.reset();
    btn.innerHTML = '<span>Send Message</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    btn.disabled = false;
    formSuccess.classList.add('visible');
    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }, 1800);
});

/* ── Newsletter Form ── */
const newsletterForm = document.getElementById('newsletter-form');
newsletterForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('newsletter-email');
  const btn = document.getElementById('newsletter-btn');
  if (!input.value) return;

  btn.innerHTML = '✓';
  btn.style.background = '#22c55e';
  input.value = '';
  setTimeout(() => {
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
    btn.style.background = '';
  }, 2500);
});

/* ── Back to Top ── */
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Smooth Scroll for all anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── Parallax on Hero Orbs ── */
document.addEventListener('mousemove', (e) => {
  const orbs = document.querySelectorAll('.hero .orb');
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 15;
    orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
});

/* ── Service Card Tilt Effect ── */
document.querySelectorAll('.service-card:not(.service-cta-card)').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const tiltX = ((y - cy) / cy) * -5;
    const tiltY = ((x - cx) / cx) * 5;
    card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.5s ease';
  });
});

/* ── Work Card Hover Image Zoom ── */
document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const img = card.querySelector('img');
    if (!img) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    img.style.transform = `scale(1.08) translate(${x}px, ${y}px)`;
  });

  card.addEventListener('mouseleave', () => {
    const img = card.querySelector('img');
    if (img) img.style.transform = '';
  });
});

/* ── Typing Effect in Hero ── */
const titles = ['Designer', 'Thinker', 'Creator', 'Strategist'];
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;

// Optional: type effect on a specific span if added to HTML
// Not applied here to preserve the animated lines design

/* ── Console Easter Egg ── */
console.log(
  '%c👋 Hey there, curious dev!',
  'color: #a855f7; font-size: 20px; font-weight: bold;'
);
console.log(
  '%cLike what you see? Let\'s connect! 🚀\nalex@designstudio.io',
  'color: #06b6d4; font-size: 14px;'
);
