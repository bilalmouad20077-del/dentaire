/**
 * ============================================
 * CONCORDIA DENTAL CLINIC — MAIN SCRIPT
 * Features:
 *  - Sticky navbar with scroll effect
 *  - Mobile hamburger menu
 *  - Active nav link highlighting
 *  - Smooth scroll
 *  - Appointment form validation & modal
 *  - Simple scroll-triggered AOS animations
 *  - Scroll-to-top button
 * ============================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     1. NAVBAR — scroll effect + active link + hamburger
  ============================================================ */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');
  const navLinks  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id]');

  // Sticky shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // Highlight active section in navbar
  const highlightNav = () => {
    let scrollY = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop    = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId     = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav(); // run on load

  /* ============================================================
     2. SCROLL-TO-TOP BUTTON
  ============================================================ */
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================================
     3. SIMPLE AOS (Animate On Scroll)
  ============================================================ */
  const aosElements = document.querySelectorAll('[data-aos]');

  const aosObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        aosObserver.unobserve(entry.target); // animate once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  aosElements.forEach(el => aosObserver.observe(el));

  /* ============================================================
     4. APPOINTMENT FORM VALIDATION
  ============================================================ */
  const form         = document.getElementById('appointmentForm');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose   = document.getElementById('modalClose');

  // Helper: show/hide error
  const setError = (inputId, errorId, show) => {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (!input || !error) return;

    if (show) {
      input.classList.add('is-invalid');
      error.classList.add('show');
    } else {
      input.classList.remove('is-invalid');
      error.classList.remove('show');
    }
  };

  // Phone number validation (accepts digits, +, spaces, dashes, parentheses, min 8 chars)
  const isValidPhone = (phone) => {
    return /^[+\d\s\-().]{8,20}$/.test(phone.trim());
  };

  // Set today as minimum date for the date picker
  const apptDateInput = document.getElementById('apptDate');
  if (apptDateInput) {
    const today = new Date().toISOString().split('T')[0];
    apptDateInput.setAttribute('min', today);
  }

  // Live validation: clear error when user types
  ['fullName', 'phone'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        if (el.value.trim()) {
          el.classList.remove('is-invalid');
          const errId = id === 'fullName' ? 'nameError' : 'phoneError';
          document.getElementById(errId).classList.remove('show');
        }
      });
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName  = document.getElementById('fullName').value.trim();
    const phone     = document.getElementById('phone').value.trim();
    const service   = document.getElementById('service').value;
    const apptDate  = document.getElementById('apptDate').value;
    const apptTime  = document.getElementById('apptTime').value;

    let isValid = true;

    // Validate Full Name
    if (!fullName) {
      setError('fullName', 'nameError', true);
      isValid = false;
    } else {
      setError('fullName', 'nameError', false);
    }

    // Validate Phone
    if (!phone || !isValidPhone(phone)) {
      setError('phone', 'phoneError', true);
      isValid = false;
    } else {
      setError('phone', 'phoneError', false);
    }

    // Validate Service
    if (!service) {
      setError('service', 'serviceError', true);
      isValid = false;
    } else {
      setError('service', 'serviceError', false);
    }

    // Validate Date
    if (!apptDate) {
      setError('apptDate', 'dateError', true);
      isValid = false;
    } else {
      setError('apptDate', 'dateError', false);
    }

    // Validate Time
    if (!apptTime) {
      setError('apptTime', 'timeError', true);
      isValid = false;
    } else {
      setError('apptTime', 'timeError', false);
    }

    // If all valid — show success modal
    if (isValid) {
      showModal();
      form.reset();
    } else {
      // Scroll to first error
      const firstError = form.querySelector('.is-invalid');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
    }
  });

  /* ============================================================
     5. SUCCESS MODAL
  ============================================================ */
  const showModal = () => {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  modalClose.addEventListener('click', closeModal);

  // Close on backdrop click
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  /* ============================================================
     6. SMOOTH SCROLL for anchor links
  ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  /* ============================================================
     7. SERVICE CARDS — staggered animation on scroll
  ============================================================ */
  const serviceCards = document.querySelectorAll('.service-card');

  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  serviceCards.forEach(card => {
    card.style.opacity  = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    cardObserver.observe(card);
  });

  /* ============================================================
     8. ABOUT & CONTACT CARDS — fade in on scroll
  ============================================================ */
  const fadeElements = document.querySelectorAll('.about-card, .contact-card, .appt-info-item');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => {
    el.style.opacity  = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    fadeObserver.observe(el);
  });

  /* ============================================================
     9. NAV LINK hover ripple glow (optional micro-interaction)
  ============================================================ */
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      link.style.transition = 'color 0.2s ease, background 0.2s ease';
    });
  });

  console.log('%c🦷 Concordia Dental Clinic — Script Loaded', 
    'color:#0d6efd; font-weight:bold; font-size:14px;');
});
