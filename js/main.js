/**
 * FAMEIQ — Animation & Interaction Engine
 * Three.js particle field, GSAP ScrollTrigger choreography,
 * magnetic cursor, scroll-driven section transitions.
 */

(function () {
  'use strict';

  // Wait for all libraries to load
  function onReady(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  let currentTheme = 'light';
  let updateParticlesTheme = null;

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    currentTheme = theme;
    
    // Update particles if callback is registered
    if (typeof updateParticlesTheme === 'function') {
      updateParticlesTheme(theme);
    }
  }

  function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    
    // Determine initial theme
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    // Apply theme
    setTheme(initialTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
      });
    }
  }

  onReady(() => {
    // Register GSAP plugins
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    initTheme();
    initCustomCursor();
    initScrollProgress();
    // initFloatingCTA();
    initMobileMenu();
    initSmoothScroll();
    initHeaderScroll();
    initContactModal();
    initScrollAnimations();
    initHeroReel();
    // initParticleField();
    initMagneticButtons();
  });

  /* ==========================================================================
     CUSTOM CURSOR
     ========================================================================== */
  function initCustomCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
    });

    // Smooth ring follow
    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover state on interactive elements
    const interactives = document.querySelectorAll('a, button, [data-magnetic], .card-wrapper, .reel-item');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
    });
  }

  /* ==========================================================================
     SCROLL PROGRESS BAR
     ========================================================================== */
  function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + '%';
    }, { passive: true });
  }

  /* ==========================================================================
     FLOATING CTA
     ========================================================================== */
  function initFloatingCTA() {
    const cta = document.getElementById('floating-cta');
    if (!cta) return;

    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          cta.classList.remove('visible');
        } else {
          cta.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    observer.observe(heroSection);

    // Also handle as contact trigger
    cta.addEventListener('click', (e) => {
      e.preventDefault();
      const modal = document.getElementById('contact-modal');
      if (modal) {
        openContactModal();
      }
    });
  }

  /* ==========================================================================
     MOBILE MENU
     ========================================================================== */
  function initMobileMenu() {
    const menuButton = document.querySelector('.menu-button-2');
    const navMenu = document.querySelector('.nav-menu');
    if (!menuButton || !navMenu) return;

    menuButton.addEventListener('click', () => {
      const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', !isExpanded);
      menuButton.classList.toggle('is-active');
      navMenu.classList.toggle('is-active');
      document.body.classList.toggle('nav-open');
    });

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

  /* ==========================================================================
     SMOOTH SCROLL
     ========================================================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '#contact') return; // contact handled by modal
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ==========================================================================
     HEADER SCROLL HIDE/SHOW
     ========================================================================== */
  function initHeaderScroll() {
    const header = document.querySelector('.nav-wrap');
    if (!header) return;

    let lastScroll = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScroll = window.scrollY;
          if (currentScroll > lastScroll && currentScroll > 200) {
            header.classList.add('nav-hidden');
          } else {
            header.classList.remove('nav-hidden');
          }
          if (currentScroll > 50) {
            header.classList.add('nav-scrolled');
          } else {
            header.classList.remove('nav-scrolled');
          }
          lastScroll = currentScroll;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ==========================================================================
     SCROLL REVEAL ANIMATIONS (IntersectionObserver + GSAP fallback)
     ========================================================================== */
  function initScrollAnimations() {
    // Intro section color transition (circle-expand gold background)
    const introSection = document.querySelector('.section-home-intro');
    if (introSection) {
      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        // Use GSAP ScrollTrigger for smooth scrubbed animation
        ScrollTrigger.create({
          trigger: introSection,
          start: 'top 80%',
          end: 'top 30%',
          onEnter: () => introSection.classList.add('expanded'),
          onLeaveBack: () => introSection.classList.remove('expanded'),
        });
      } else {
        // Fallback to IntersectionObserver
        const introObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              introSection.classList.add('expanded');
            } else {
              introSection.classList.remove('expanded');
            }
          });
        }, { threshold: 0.1, rootMargin: '0px 0px -20% 0px' });
        introObserver.observe(introSection);
      }
    }

    // Reveal animations
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));

    // Scale-grid images parallax reveal
    const gridImages = document.querySelectorAll('.scale-grid-images');
    if (gridImages.length && typeof gsap !== 'undefined') {
      gridImages.forEach((img, i) => {
        gsap.fromTo(img,
          { opacity: 0, scale: 0.85, y: 60 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: img,
              start: 'top 90%',
              end: 'top 40%',
              toggleActions: 'play none none none',
            }
          }
        );
      });
    }

    // GSAP-powered service card stagger
    if (typeof gsap !== 'undefined') {
      const serviceCards = document.querySelectorAll('.home-services-item');
      if (serviceCards.length) {
        gsap.fromTo(serviceCards,
          { opacity: 0, y: 80, rotateX: 8 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.home-services-grid',
              start: 'top 80%',
              toggleActions: 'play none none none',
            }
          }
        );
      }

      // CTA section - radial glow animation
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

      // Footer logo
      const footerLogo = document.querySelector('.footer-bottom-content .nav-logo-image');
      if (footerLogo) {
        gsap.fromTo(footerLogo,
          { scale: 0.7, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerLogo,
              start: 'top 90%',
              toggleActions: 'play none none none',
            }
          }
        );
      }
    }
  }

  /* ==========================================================================
     HERO REEL — GSAP-powered infinite marquee
     ========================================================================== */
  function initHeroReel() {
    const track = document.getElementById('hero-reel');
    if (!track) return;

    // Use GSAP if available, else CSS animation fallback
    if (typeof gsap !== 'undefined') {
      // Remove any CSS animation
      track.style.animation = 'none';

      // Calculate the width of one set of items (first 10)
      const items = track.querySelectorAll('.reel-item');
      const halfCount = Math.floor(items.length / 2);
      let totalWidth = 0;
      for (let i = 0; i < halfCount; i++) {
        totalWidth += items[i].offsetWidth + 40; // gap matches CSS gap (40px)
      }

      const tl = gsap.to(track, {
        x: -totalWidth,
        duration: 55, // Slower marquee duration
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize(x => parseFloat(x) % totalWidth)
        }
      });

      // Pause on hover
      const sliderWrapper = document.querySelector('.hero-slider-wrapper');
      if (sliderWrapper) {
        sliderWrapper.addEventListener('mouseenter', () => gsap.to(tl, { timeScale: 0.3, duration: 0.5 }));
        sliderWrapper.addEventListener('mouseleave', () => gsap.to(tl, { timeScale: 1, duration: 0.5 }));
      }
    } else {
      // CSS fallback - just use the existing animation
      track.style.animation = 'marquee 30s linear infinite';
    }
  }

  /* ==========================================================================
     THREE.JS PARTICLE FIELD
     ========================================================================== */
  function initParticleField() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    // Performance: detect capabilities
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 600 : 1500;
    const dpr = Math.min(window.devicePixelRatio, 2);

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance'
    });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    // Particle geometry
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 14;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 8;

      velocities[i3] = (Math.random() - 0.5) * 0.003;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.003;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.002;

      sizes[i] = Math.random() * 2.5 + 0.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Particle material — purple-ish glow
    const material = new THREE.PointsMaterial({
      color: 0x7000FF,
      size: 0.035,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Add a second layer of larger, dimmer particles for depth
    const geometry2 = new THREE.BufferGeometry();
    const positions2 = new Float32Array(Math.floor(particleCount / 3) * 3);
    for (let i = 0; i < positions2.length; i += 3) {
      positions2[i] = (Math.random() - 0.5) * 20;
      positions2[i + 1] = (Math.random() - 0.5) * 14;
      positions2[i + 2] = (Math.random() - 0.5) * 12 - 3;
    }
    geometry2.setAttribute('position', new THREE.BufferAttribute(positions2, 3));
    const material2 = new THREE.PointsMaterial({
      color: 0x3a0080,
      size: 0.06,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles2 = new THREE.Points(geometry2, material2);
    scene.add(particles2);

    // Dynamic theme adjustment for particles
    updateParticlesTheme = function (theme) {
      if (theme === 'dark') {
        material.color.setHex(0x7000FF);
        material.blending = THREE.AdditiveBlending;
        material2.color.setHex(0x3a0080);
        material2.blending = THREE.AdditiveBlending;
        material2.opacity = 0.25;
      } else {
        material.color.setHex(0x7000FF);
        material.blending = THREE.NormalBlending;
        material2.color.setHex(0x999999);
        material2.blending = THREE.NormalBlending;
        material2.opacity = 0.15;
      }
      material.needsUpdate = true;
      material2.needsUpdate = true;
    };

    // Apply current theme properties on start
    updateParticlesTheme(currentTheme);

    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    let targetMouseX = 0, targetMouseY = 0;

    document.addEventListener('mousemove', (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Device orientation for mobile
    if (isMobile && window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', (e) => {
        if (e.gamma !== null && e.beta !== null) {
          targetMouseX = (e.gamma / 45);
          targetMouseY = (e.beta / 45 - 1);
        }
      });
    }

    // Visibility gate — stop rendering when not visible
    let isVisible = true;
    const heroObserver = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
    }, { threshold: 0 });
    heroObserver.observe(canvas);

    // Render loop
    let time = 0;
    function animate() {
      requestAnimationFrame(animate);
      if (!isVisible) return;

      time += 0.001;

      // Smooth mouse follow
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Rotate particles based on mouse
      particles.rotation.y = mouseX * 0.3;
      particles.rotation.x = mouseY * 0.2;
      particles2.rotation.y = mouseX * 0.15;
      particles2.rotation.x = mouseY * 0.1;

      // Drift particles
      const pos = geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        pos[i3] += velocities[i3];
        pos[i3 + 1] += velocities[i3 + 1];
        pos[i3 + 2] += velocities[i3 + 2];

        // Wrap around
        if (pos[i3] > 7) pos[i3] = -7;
        if (pos[i3] < -7) pos[i3] = 7;
        if (pos[i3 + 1] > 5) pos[i3 + 1] = -5;
        if (pos[i3 + 1] < -5) pos[i3 + 1] = 5;
      }
      geometry.attributes.position.needsUpdate = true;

      // Subtle pulse
      material.opacity = 0.5 + Math.sin(time * 10) * 0.1;

      renderer.render(scene, camera);
    }
    animate();

    // Resize handler
    function onResize() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', onResize);
  }

  /* ==========================================================================
     MAGNETIC BUTTONS
     ========================================================================== */
  function initMagneticButtons() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const magnets = document.querySelectorAll('[data-magnetic]');
    magnets.forEach(magnet => {
      const strength = 0.3;
      const radius = 100;

      magnet.addEventListener('mousemove', (e) => {
        const rect = magnet.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < radius) {
          const pull = (1 - dist / radius) * strength;
          magnet.style.transform = `translate(${dx * pull}px, ${dy * pull}px)`;
        }
      });

      magnet.addEventListener('mouseleave', () => {
        magnet.style.transform = '';
        magnet.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        setTimeout(() => { magnet.style.transition = ''; }, 400);
      });
    });
  }

  /* ==========================================================================
     CONTACT MODAL
     ========================================================================== */
  let contactModalOpen = false;

  function openContactModal() {
    const modal = document.getElementById('contact-modal');
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('contact-success');
    const submitBtn = form ? form.querySelector('.contact-submit-button') : null;

    if (!modal) return;

    modal.classList.add('is-active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('contact-modal-open');
    contactModalOpen = true;

    if (form) {
      form.style.display = 'block';
      form.reset();
      form.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));
      if (submitBtn) submitBtn.disabled = false;
    }
    if (successMsg) successMsg.style.display = 'none';
  }

  function closeContactModal() {
    const modal = document.getElementById('contact-modal');
    if (!modal) return;

    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('contact-modal-open');
    contactModalOpen = false;
  }

  function initContactModal() {
    const modal = document.getElementById('contact-modal');
    const closeBtn = document.getElementById('contact-modal-close');
    const successCloseBtn = document.getElementById('success-close-btn');
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('contact-success');

    if (!modal || !form) return;

    const submitBtn = form.querySelector('.contact-submit-button');

    // Intercept contact links
    const contactTriggers = document.querySelectorAll('a[href="#contact"], .cta-button, .floating-cta');
    contactTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openContactModal();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeContactModal);
    if (successCloseBtn) successCloseBtn.addEventListener('click', closeContactModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeContactModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && contactModalOpen) closeContactModal();
    });

    // Validation
    const validateField = (input) => {
      const group = input.closest('.form-group');
      if (!group) return true;
      let isValid = true;

      if (input.required) {
        isValid = input.tagName === 'SELECT' ? input.value !== '' : input.value.trim() !== '';
      }
      if (isValid && input.type === 'email' && input.value.trim() !== '') {
        isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      }

      group.classList.toggle('has-error', !isValid);
      return isValid;
    };

    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        if (input.closest('.form-group').classList.contains('has-error')) validateField(input);
      });
      input.addEventListener('blur', () => validateField(input));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let formIsValid = true;
      inputs.forEach(input => { if (!validateField(input)) formIsValid = false; });

      if (!formIsValid) {
        const firstError = form.querySelector('.form-group.has-error input, .form-group.has-error select, .form-group.has-error textarea');
        if (firstError) firstError.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');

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
  }

})();
