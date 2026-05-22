/* =====================================================
   PT RANDINI NAGASAKTI ABADI — Landing Page Scripts
   Interactive Features & Animations
   ===================================================== */

'use strict';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  initNavbar();
  initScrollReveal();
  initSpecBars();
  initCounters();
  initParticles();
  initSmoothScroll();
  initMobileMenu();
  initFaqAccordion();
});

/* =====================================================
   NAVBAR SCROLL EFFECT
   ===================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta');
  const sections = document.querySelectorAll('section[id]');

  // Scroll handler
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        // Add/remove scrolled class
        if (scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let currentSection = '';
        sections.forEach(section => {
          const sectionTop = section.offsetTop - 100;
          const sectionHeight = section.offsetHeight;

          if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
          }
        });

        navLinks.forEach(link => {
          link.classList.remove('active');
          const href = link.getAttribute('href');
          if (href === `#${currentSection}`) {
            link.classList.add('active');
          }
        });

        ticking = false;
      });
      ticking = true;
    }
  });
}

/* =====================================================
   SCROLL REVEAL ANIMATIONS
   ===================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const sectionElements = document.querySelectorAll('.section-label, .section-title, .section-desc, ' +
    '.about-image-wrap, .about-text-col, .audit-banner, .spec-title, .spec-subtitle, .spec-card, .quality-note, ' +
    '.process-step, .facility-card, .qc-banner, .vision-card, .gallery-item, .contact-info-col, .contact-address-col, ' +
    '.address-card, .cta-box, .footer-brand, .footer-links');

  // Add reveal classes to elements that don't have them
  sectionElements.forEach((el, index) => {
    if (!el.classList.contains('reveal') &&
        !el.classList.contains('reveal-left') &&
        !el.classList.contains('reveal-right')) {
      el.classList.add('reveal');
      el.style.transitionDelay = `${index * 50}ms`;
    }
  });

  // Intersection Observer for scroll-triggered animations
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  // Observe all reveal elements
  revealElements.forEach(el => observer.observe(el));
  sectionElements.forEach(el => observer.observe(el));
}

/* =====================================================
   SPECIFICATION BARS ANIMATION
   ===================================================== */
function initSpecBars() {
  const specCards = document.querySelectorAll('.spec-card');

  const specObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const bar = card.querySelector('.spec-bar');
        const pct = bar.getAttribute('data-pct');

        // Animate bar width
        setTimeout(() => {
          bar.style.width = `${pct}%`;
        }, 300);

        specObserver.unobserve(card);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.5
  });

  specCards.forEach(card => specObserver.observe(card));
}

/* =====================================================
   COUNTER ANIMATIONS
   ===================================================== */
function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;

        // Parse the number (handle cases like "250<span>ton</span>")
        const fullText = element.innerHTML;
        const spanMatch = fullText.match(/(\d+(?:\.\d+)?)/);
        if (spanMatch) {
          const targetNumber = parseFloat(spanMatch[1]);
          const suffix = fullText.replace(spanMatch[0], '');

          animateCounter(element, targetNumber, 2000, suffix);
        }

        counterObserver.unobserve(element);
      }
    });
  }, {
    root: null,
    threshold: 0.5
  });

  statNumbers.forEach(stat => counterObserver.observe(stat));
}

function animateCounter(element, target, duration, suffix) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const updateCounter = () => {
    current += increment;

    if (current < target) {
      const displayValue = target % 1 === 0 ? Math.floor(current) : current.toFixed(2);
      element.innerHTML = `${displayValue}${suffix}`;
      requestAnimationFrame(updateCounter);
    } else {
      const displayValue = target % 1 === 0 ? target : target.toFixed(2);
      element.innerHTML = `${displayValue}${suffix}`;
    }
  };

  updateCounter();
}

/* =====================================================
   HERO PARTICLES ANIMATION
   ===================================================== */
function initParticles() {
  const particleContainer = document.getElementById('hero-particles');

  if (!particleContainer) return;

  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    createParticle(particleContainer);
  }
}

function createParticle(container) {
  const particle = document.createElement('div');
  particle.classList.add('particle');

  // Random positioning
  const left = Math.random() * 100;
  const delay = Math.random() * 8;
  const duration = 6 + Math.random() * 6;

  particle.style.left = `${left}%`;
  particle.style.bottom = '0';
  particle.style.animationDelay = `${delay}s`;
  particle.style.animationDuration = `${duration}s`;

  // Random size variation
  const scale = 0.5 + Math.random() * 0.8;
  particle.style.transform = `scale(${scale})`;

  container.appendChild(particle);

  // Recreate particle after animation completes
  setTimeout(() => {
    particle.remove();
    createParticle(container);
  }, (delay + duration) * 1000);
}

/* =====================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ===================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      // Skip if it's just "#"
      if (href === '#') return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        // Account for fixed navbar
        const navbarHeight = document.getElementById('navbar').offsetHeight;
        const targetPosition = target.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Close mobile menu if open
        const navLinks = document.getElementById('nav-links');
        const hamburger = document.getElementById('hamburger-btn');
        if (navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          hamburger.classList.remove('active');
          document.body.style.overflow = '';
        }

        // Update focus for accessibility
        target.focus({ preventScroll: true });
      }
    });
  });
}

/* =====================================================
   MOBILE MENU TOGGLE
   ===================================================== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');
  const navLinksItems = document.querySelectorAll('.nav-link, .nav-cta');

  if (!hamburger || !navLinks) return;

  // Toggle menu
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);

    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when clicking on a link
  navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    const isClickInsideNav = navLinks.contains(e.target);
    const isClickOnHamburger = hamburger.contains(e.target);

    if (!isClickInsideNav && !isClickOnHamburger && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
      hamburger.focus();
    }
  });
}

/* =====================================================
   PARALLAX EFFECT FOR HERO BACKGROUND
   ===================================================== */
(function initParallax() {
  const heroBg = document.querySelector('.hero-bg img');

  if (!heroBg) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const parallaxAmount = scrollY * 0.3;

        heroBg.style.transform = `translateY(${parallaxAmount}px)`;
        ticking = false;
      });
      ticking = true;
    }
  });
})();

/* =====================================================
   LAZY LOADING FOR IMAGES
   ===================================================== */
(function initLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        const src = img.getAttribute('data-src');

        if (src) {
          img.src = src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
})();

/* =====================================================
   PERFORMANCE: Throttle function
   ===================================================== */
function throttle(func, limit) {
  let inThrottle;

  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;

      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/* =====================================================
   FAQ ACCORDION
   ===================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
      // Close other open items
      faqItems.forEach(other => {
        if (other !== item && other.classList.contains('active')) {
          other.classList.remove('active');
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current item
      const isActive = item.classList.toggle('active');
      question.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    });

    // Keyboard accessibility
    question.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        question.click();
      }
    });
  });
}

/* =====================================================
   ACCESSIBILITY: Reduce motion preference
   ===================================================== */
(function checkReducedMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (prefersReducedMotion.matches) {
    // Disable animations
    document.documentElement.style.setProperty('--transition-fast', '0ms');
    document.documentElement.style.setProperty('--transition-base', '0ms');
    document.documentElement.style.setProperty('--transition-slow', '0ms');
  }
})();
