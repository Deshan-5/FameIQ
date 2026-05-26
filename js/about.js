/**
 * FAMEIQ — About Page Interactions
 * Counter animations, scroll reveals, smooth scroll
 */

(function () {
  'use strict';

  function onReady(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  onReady(() => {
    initAboutCounters();
    initAboutReveals();
    initAboutSmoothScroll();
  });

  /* ==========================================================================
     COUNTER ANIMATION
     ========================================================================== */
  function initAboutCounters() {
    const counters = document.querySelectorAll('.about-metric-number[data-target]');
    if (!counters.length) return;

    const observerOptions = {
      threshold: 0.5,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          animateCounter(el, target);
          observer.unobserve(el);
        }
      });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
  }

  function animateCounter(el, target) {
    const duration = 2000;
    const startTime = performance.now();
    const startValue = 0;

    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const currentValue = Math.round(startValue + (target - startValue) * easedProgress);

      el.textContent = currentValue.toString().padStart(2, '0');

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  /* ==========================================================================
     SCROLL REVEAL (reuses .reveal class from main.js if available)
     ========================================================================== */
  function initAboutReveals() {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => observer.observe(el));

    // GSAP-powered stagger for floating cards
    if (typeof gsap !== 'undefined') {
      const cards = document.querySelectorAll('.about-floating-card');
      if (cards.length) {
        gsap.fromTo(cards,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.about-grid',
              start: 'top 70%',
              toggleActions: 'play none none none',
            }
          }
        );
      }

      // Parallax on center image
      const centerImage = document.querySelector('.about-center-img');
      if (centerImage) {
        gsap.to(centerImage, {
          y: -40,
          scrollTrigger: {
            trigger: '.about-center-image',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          }
        });
      }

      // Metrics reveal with stagger
      const metricItems = document.querySelectorAll('.about-metric-item');
      if (metricItems.length) {
        gsap.fromTo(metricItems,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.about-metrics',
              start: 'top 80%',
              toggleActions: 'play none none none',
            }
          }
        );
      }

      // Footer text wave
      const footerHeadings = document.querySelectorAll('.footer-heading');
      footerHeadings.forEach(heading => {
        gsap.fromTo(heading,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 90%',
              toggleActions: 'play none none none',
            }
          }
        );
      });

      // CTA glow
      const ctaWrapper = document.querySelector('.cta-wrapper');
      if (ctaWrapper) {
        gsap.fromTo(ctaWrapper,
          { '--glow-scale': 0 },
          {
            '--glow-scale': 1,
            scrollTrigger: {
              trigger: ctaWrapper,
              start: 'top 70%',
              end: 'center center',
              scrub: 1,
            }
          }
        );
      }
    }
  }

  /* ==========================================================================
     SMOOTH SCROLL
     ========================================================================== */
  function initAboutSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

})();
