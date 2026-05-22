/**
 * FAMEIQ Website Scripts
 * Core interactivity for navigation, menus, and scroll effects.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSmoothScroll();
  initHeaderScroll();
  initScrollAnimations();
  initContactModal();
});

/**
 * Mobile Navigation Menu Toggle
 */
function initMobileMenu() {
  const menuButton = document.querySelector('.menu-button-2');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!menuButton || !navMenu) return;

  menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    
    // Toggle accessibility attribute
    menuButton.setAttribute('aria-expanded', !isExpanded);
    
    // Toggle active classes
    menuButton.classList.toggle('is-active');
    navMenu.classList.toggle('is-active');
    
    // Toggle body scroll lock to prevent scrolling when menu is open
    document.body.classList.toggle('nav-open');
  });

  // Close menu when clicking navigation links
  const navLinks = navMenu.querySelectorAll('.nav-link, .footer-link-text');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.classList.remove('is-active');
      navMenu.classList.remove('is-active');
      document.body.classList.remove('nav-open');
    });
  });
}

/**
 * Smooth Scrolling for Anchor Links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/**
 * Header Scroll styling adjustment (active state when scrolled)
 */
function initHeaderScroll() {
  const header = document.querySelector('.navigation-master');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  });
}

/**
 * Scroll and Reveal Animations via IntersectionObserver
 */
function initScrollAnimations() {
  // 1. Intro section background color transition (white to yellow)
  const introSection = document.querySelector('.section-home-intro');
  if (introSection) {
    const introObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          introSection.classList.add('expanded');
        } else {
          introSection.classList.remove('expanded');
        }
      });
    }, {
      threshold: 0.15, // Trigger when 15% of the section is visible
      rootMargin: '0px 0px -10% 0px'
    });
    introObserver.observe(introSection);
  }

  // 2. Fade/Slide Reveal animations for headings, cards, and buttons
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1, // Trigger as soon as 10% enters the screen
    rootMargin: '0px 0px -50px 0px'
  });
  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * Contact Modal Controller & Form Validation
 */
function initContactModal() {
  const modal = document.getElementById('contact-modal');
  const closeBtn = document.getElementById('contact-modal-close');
  const successCloseBtn = document.getElementById('success-close-btn');
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('contact-success');
  const submitBtn = form.querySelector('.contact-submit-button');

  if (!modal || !form) return;

  // Intercept all contact button/link clicks
  const contactTriggers = document.querySelectorAll('a[href="#contact"], .cta-button');

  contactTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  // Close modal events
  closeBtn.addEventListener('click', closeModal);
  successCloseBtn.addEventListener('click', closeModal);

  // Close when clicking outside container
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-active')) {
      closeModal();
    }
  });

  // Form input validation helper
  const validateField = (input) => {
    const group = input.closest('.form-group');
    if (!group) return true;

    let isValid = true;

    if (input.required) {
      if (input.tagName === 'SELECT') {
        isValid = input.value !== "";
      } else {
        isValid = input.value.trim() !== "";
      }
    }

    if (isValid && input.type === 'email' && input.value.trim() !== "") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(input.value.trim());
    }

    if (!isValid) {
      group.classList.add('has-error');
    } else {
      group.classList.remove('has-error');
    }

    return isValid;
  };

  // Add real-time validation on input/blur events
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('has-error')) {
        validateField(input);
      }
    });
    input.addEventListener('blur', () => {
      validateField(input);
    });
  });

  // Form submit handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let formIsValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) {
        formIsValid = false;
      }
    });

    if (!formIsValid) {
      const firstError = form.querySelector('.form-group.has-error input, .form-group.has-error select, .form-group.has-error textarea');
      if (firstError) firstError.focus();
      return;
    }

    // Process form submission animation
    submitBtn.disabled = true;
    submitBtn.classList.add('is-loading');

    // Simulate API call
    setTimeout(() => {
      submitBtn.classList.remove('is-loading');
      form.style.display = 'none';
      successMsg.style.display = 'block';
      
      const formData = new FormData(form);
      const data = {};
      formData.forEach((value, key) => data[key] = value);
      console.log('FAMEIQ Contact Form Submitted:', data);
    }, 1500);
  });

  function openModal() {
    modal.classList.add('is-active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('contact-modal-open');
    
    form.style.display = 'block';
    successMsg.style.display = 'none';
    form.reset();
    form.querySelectorAll('.form-group').forEach(group => group.classList.remove('has-error'));
    submitBtn.disabled = false;
  }

  function closeModal() {
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('contact-modal-open');
  }
}

