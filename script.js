// script.js - Portfolio Interaction and Animations

document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const menuBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMenu() {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
    menuIconOpen.classList.toggle('hidden');
    menuIconClose.classList.toggle('hidden');
    
    // Add subtle slide/fade animation classes
    if (!mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('animate-fade-in');
    }
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', toggleMenu);
    
    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (!mobileMenu.classList.contains('hidden')) {
          toggleMenu();
        }
      });
    });
  }

  // --- Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once revealed to keep layout clean
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Active Nav Link Indicator (Deterministic Scroll Spy) ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function updateActiveNav() {
    const triggerOffset = 120; // Trigger point (in pixels) from top of viewport
    let currentSectionId = '';

    // If at the absolute bottom of the page, force Contact section active
    const isAtBottom = (window.innerHeight + window.pageYOffset) >= document.documentElement.scrollHeight - 30;

    if (isAtBottom) {
      currentSectionId = 'contact';
    } else {
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        // A section is active if its top has scrolled past triggerOffset and its bottom is still below triggerOffset
        if (rect.top <= triggerOffset && rect.bottom >= triggerOffset) {
          currentSectionId = section.getAttribute('id');
        }
      });
    }

    if (currentSectionId) {
      // Desktop Links Update
      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active-nav');
          link.classList.add('text-sky-400');
          link.classList.remove('text-slate-300');
        } else {
          link.classList.remove('active-nav');
          link.classList.remove('text-sky-400');
          link.classList.add('text-slate-300');
        }
      });

      // Mobile Links Update
      mobileNavLinks.forEach(link => {
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('text-sky-400', 'bg-slate-800/50');
          link.classList.remove('text-slate-300');
        } else {
          link.classList.remove('text-sky-400', 'bg-slate-800/50');
          link.classList.add('text-slate-300');
        }
      });
    }
  }

  // Monitor scroll and resize events
  window.addEventListener('scroll', updateActiveNav);
  window.addEventListener('resize', updateActiveNav);
  // Initialize state immediately
  updateActiveNav();

  // --- Animated Stats Counter ---
  const statsElements = document.querySelectorAll('.stat-counter');
  
  const countUp = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const isDecimal = el.getAttribute('data-decimal') === 'true';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1500; // ms
    const stepTime = 15; // ms
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        clearInterval(timer);
        el.innerText = (isDecimal ? target.toFixed(1) : Math.round(target)) + suffix;
      } else {
        el.innerText = (isDecimal ? current.toFixed(1) : Math.round(current)) + suffix;
      }
    }, stepTime);
  };

  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statsElements.forEach(stat => statsObserver.observe(stat));

  // --- Smooth Scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const headerOffset = 80; // height of sticky nav
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
