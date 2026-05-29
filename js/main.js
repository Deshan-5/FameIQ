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

    initPreloader(); // Cinematic entrance preloader
    initPageTransitions(); // SPA-like routing transition overlay
    initTheme();
    initCustomCursor();
    initScrollProgress();
    // initFloatingCTA();
    initMobileMenu();
    initSmoothScroll();
    initHeaderScroll();
    initContactModal();
    initScrollAnimations();
    initZoomReveal();
    initHeroReel();
    initMagneticButtons();
    initCardEffects(); // Premium 3D Card tilt and cursor glow tracker
    initFooterSlider(); // Drag-to-slide interactive storm clearance switch

    // Recalculate ScrollTrigger positions once everything has loaded
    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', () => {
        ScrollTrigger.refresh();
      });
    }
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
    const interactives = document.querySelectorAll('a, button, [data-magnetic], .card-wrapper, .reel-item, .expertise-btn');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => {
        if (el.classList.contains('card-wrapper')) {
          ring.classList.add('hovering-card');
        } else if (el.classList.contains('expertise-btn') || el.classList.contains('nav-button') || el.classList.contains('primary-button') || el.classList.contains('cta-button')) {
          ring.classList.add('hovering-btn');
        } else {
          ring.classList.add('hovering');
        }
      });
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('hovering', 'hovering-card', 'hovering-btn');
      });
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
     CREATIVE CARD INTERACTIVE EFFECTS (3D Tilt & Cursor Aurora Tracking)
     ========================================================================== */
  function initCardEffects() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cards = document.querySelectorAll('.card-wrapper');
    cards.forEach(card => {
      card.style.transformStyle = 'preserve-3d';
      
      const lens = card.querySelector('.card-lens');
      const lensImage = card.querySelector('.card-lens-image');
      const aurora = card.querySelector('.card-aurora');
      
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Dynamic lens reveal positioning (Opposite translations cancel to mock a static mask window)
        if (lens && lensImage) {
          gsap.set(lensImage, { width: rect.width, height: rect.height });
          gsap.set(lens, { x: x - 130, y: y - 130 });
          gsap.set(lensImage, { x: -(x - 130), y: -(y - 130) });
        }
        
        // Translate the aurora circle on the GPU
        if (aurora) {
          gsap.set(aurora, { x: x - 240, y: y - 240 });
        }
        
        // Calculate dynamic 3D rotational tilt angles
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (centerY - y) / (centerY / 8); // Max 8 degrees pitch
        const rotateY = (x - centerX) / (centerX / 8); // Max 8 degrees yaw
        
        gsap.to(card, {
          rotationX: rotateX,
          rotationY: rotateY,
          transformPerspective: 1000,
          duration: 0.35,
          ease: 'power1.out',
          overwrite: 'auto'
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotationX: 0,
          rotationY: 0,
          duration: 0.7,
          ease: 'power2.out',
          overwrite: 'auto'
        });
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

  /* ==========================================================================
     PORTFOLIO GRID ZOOM REVEAL
     ========================================================================== */
  function initZoomReveal() {
    const grid = document.getElementById('zoom-grid');
    const wrapper = document.querySelector('.zoom-reveal-wrapper');
    const sticky = document.querySelector('.zoom-reveal-sticky');
    const glowBg = document.querySelector('.zoom-glow-bg');
    const centerItem = document.querySelector('.zoom-grid-center');
    const centerInner = centerItem ? centerItem.querySelector('.zoom-item-inner') : null;
    
    if (!grid || !wrapper || !sticky || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    // We only perform the scroll zoom on desktop viewports
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) {
      grid.classList.add('zoomed-out');
      return;
    }

    // Surround items start styled to float in
    const surroundingItems = document.querySelectorAll('.zoom-grid-item:not(.zoom-grid-center)');

    // Create GSAP ScrollTrigger timeline with smooth inertial scrub
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapper,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.8, // Inertial scroll easing
        pin: sticky, // Pin the sticky element itself!
        pinSpacing: false, // Do not add spacing because parent wrapper has 300vh height
        onUpdate: (self) => {
          if (self.progress > 0.85) {
            grid.classList.add('zoomed-out');
          } else {
            grid.classList.remove('zoomed-out');
          }
        }
      }
    });

    // 1. Initial State:
    // Scale the entire grid up so the center item covers the viewport.
    // Center item inner element has 0px border-radius (full screen).
    // Surrounding items start deep in 3D perspective space, blurred and rotated.
    gsap.set(grid, { scale: 3.5 });
    if (centerInner) {
      gsap.set(centerInner, { 
        borderRadius: '0px',
        boxShadow: '0 0 0 rgba(0, 0, 0, 0)'
      });
    }
    if (glowBg) {
      gsap.set(glowBg, { opacity: 0, scale: 0.6 });
    }
    
    surroundingItems.forEach(item => {
      // Choose organic initial position in 3D perspective space
      const randomRotX = gsap.utils.random(-25, 25);
      const randomRotY = gsap.utils.random(-25, 25);
      const randomRotZ = gsap.utils.random(-10, 10);
      const randomScale = gsap.utils.random(1.4, 1.8);
      gsap.set(item, { 
        opacity: 0, 
        scale: randomScale,
        z: 350,
        rotationX: randomRotX,
        rotationY: randomRotY,
        rotationZ: randomRotZ,
        filter: 'blur(12px)'
      });
    });

    // 2. Timeline Animations:
    tl.to(grid, {
      scale: 1,
      ease: 'power2.inOut'
    }, 0);

    if (glowBg) {
      tl.to(glowBg, {
        opacity: 1,
        scale: 1.25,
        ease: 'power2.inOut'
      }, 0);
    }

    tl.to(surroundingItems, {
      opacity: 1,
      scale: 1,
      z: 0,
      rotationX: 0,
      rotationY: 0,
      rotationZ: 0,
      filter: 'blur(0px)',
      stagger: {
        amount: 0.25,
        from: 'center'
      },
      ease: 'power3.inOut'
    }, 0);

    if (centerInner) {
      tl.to(centerInner, {
        borderRadius: '12px',
        boxShadow: '0 25px 60px rgba(112, 0, 255, 0.16)',
        ease: 'power2.inOut'
      }, 0);
    }

    // 3. 3D Parallax Card Tilt Hover Effect (active when zoomed out)
    const cards = document.querySelectorAll('.zoom-grid-item');
    cards.forEach(card => {
      const inner = card.querySelector('.zoom-item-inner');
      if (!inner) return;

      card.addEventListener('mousemove', (e) => {
        // Only allow tilt when the scroll zoom-out is fully complete
        if (!grid.classList.contains('zoomed-out')) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Calculate tilt angles based on mouse position relative to center of card
        const rotateX = (centerY - y) / (centerY / 10); // Max 10 degrees tilt on X
        const rotateY = (x - centerX) / (centerX / 10); // Max 10 degrees tilt on Y
        
        gsap.to(inner, {
          rotationX: rotateX,
          rotationY: rotateY,
          scale: 1.03, // Subtle lift
          boxShadow: '0 20px 40px rgba(112, 0, 255, 0.18)',
          duration: 0.3,
          ease: 'power1.out',
          overwrite: 'auto'
        });
      });

      card.addEventListener('mouseleave', () => {
        const isCenter = card.classList.contains('zoom-grid-center');
        gsap.to(inner, {
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          boxShadow: isCenter ? '0 25px 60px rgba(112, 0, 255, 0.16)' : '0 0 0 rgba(0, 0, 0, 0)',
          duration: 0.6,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    });

    // Refresh ScrollTrigger to compute bounds correctly
    ScrollTrigger.refresh();
  }

  /* ==========================================================================
     PRELOADER ENGINE
     ========================================================================== */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const counter = preloader.querySelector('.preloader-counter');
    const fill = preloader.querySelector('.preloader-progress-fill');
    
    // Check if user has already loaded the page in this session
    const hasPreloaded = sessionStorage.getItem('fameiq-preloaded');
    
    if (hasPreloaded) {
      preloader.style.display = 'none';
      preloader.setAttribute('aria-hidden', 'true');
      revealHeroInstant();
      return;
    }

    // Lock scrolling during preloader
    document.body.classList.add('preloader-active');
    
    const countObj = { value: 0 };
    gsap.to(countObj, {
      value: 100,
      duration: 1.8,
      ease: 'power2.out',
      onUpdate: () => {
        const formatted = Math.floor(countObj.value).toString().padStart(2, '0');
        if (counter) counter.textContent = formatted;
        if (fill) fill.style.width = countObj.value + '%';
      },
      onComplete: () => {
        completePreloader();
      }
    });

    function completePreloader() {
      sessionStorage.setItem('fameiq-preloaded', 'true');
      
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove('preloader-active');
          preloader.style.display = 'none';
          preloader.setAttribute('aria-hidden', 'true');
        }
      });

      // 1. Fade out preloader content
      tl.to(preloader.querySelector('.preloader-content'), {
        opacity: 0,
        y: -45,
        scale: 0.9,
        duration: 0.6,
        ease: 'power2.inOut'
      })
      // 2. Slide shutters left and right (obsidian gate split)
      .to(preloader.querySelector('.preloader-shutter-left'), {
        xPercent: -100,
        duration: 1.2,
        ease: 'power4.inOut'
      }, '-=0.3')
      .to(preloader.querySelector('.preloader-shutter-right'), {
        xPercent: 100,
        duration: 1.2,
        ease: 'power4.inOut'
      }, '-=1.2')
      // 3. Stagger hero entrance during shutter opening
      .add(() => {
        revealHeroStagger();
      }, '-=0.9');
    }
  }

  function revealHeroInstant() {
    const heroText = document.querySelector('.hero-text');
    const heroReel = document.getElementById('hero-reel');
    const firstWord = document.querySelector('.first-word');

    if (typeof gsap !== 'undefined') {
      gsap.set([heroText, heroReel, firstWord], { opacity: 1, y: 0 });
    }
  }

  function revealHeroStagger() {
    const heroText = document.querySelector('.hero-text');
    const heroReel = document.getElementById('hero-reel');
    const firstWord = document.querySelector('.first-word');

    if (typeof gsap !== 'undefined') {
      const tl = gsap.timeline();
      tl.fromTo(firstWord, 
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      )
      .fromTo(heroText,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(heroReel,
        { opacity: 0, y: 50, rotateX: 20 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: 'power4.out' },
        '-=0.8'
      );
    }
  }

  /* ==========================================================================
     PAGE TRANSITIONS (SPA EFFECT)
     ========================================================================== */
  function initPageTransitions() {
    const overlay = document.getElementById('page-transition-overlay');
    if (!overlay) return;

    const fill = overlay.querySelector('.transition-progress-fill');

    // On load, fade out the overlay if it is visible
    overlay.classList.add('is-active');
    gsap.set(overlay, { opacity: 1 });
    
    // Fade out immediately to reveal the page
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      delay: 0.1,
      onComplete: () => {
        overlay.classList.remove('is-active');
        if (fill) fill.style.width = '0%';
      }
    });

    // Intercept clicks on all local navigation links
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      
      // Filter out external, hash-only, or mailto links
      if (!href || 
          href.startsWith('#') || 
          href.startsWith('mailto:') || 
          href.startsWith('tel:') || 
          href.includes('://') || 
          anchor.getAttribute('target') === '_blank') {
        return;
      }

      e.preventDefault();

      // Start page transition progress
      overlay.classList.add('is-active');
      gsap.to(overlay, {
        opacity: 1,
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => {
          // Animate small progress bar before redirecting
          if (fill) {
            gsap.to(fill, {
              width: '100%',
              duration: 0.5,
              ease: 'power1.in',
              onComplete: () => {
                window.location.href = href;
              }
            });
          } else {
            window.location.href = href;
          }
        }
      });
    });
  }

  /* ==========================================================================
     INTERACTIVE FOOTER SLIDER (DRAG-TO-SLIDE STORM CLEARANCE)
     ========================================================================== */
  function initFooterSlider() {
    const sliderTracks = document.querySelectorAll('.footer-slider-track');
    
    sliderTracks.forEach(track => {
      const knob = track.querySelector('.footer-slider-knob');
      const section = track.closest('.section-3');
      if (!knob || !section) return;

      let isDragging = false;
      let startPointerX = 0;
      let startKnobX = 0;
      let maxX = 0;

      // Calculate bounds
      function updateBounds() {
        maxX = track.clientWidth - knob.clientWidth - 6; // 6px padding total
        if (section.classList.contains('expanded')) {
          knob.style.transform = `translate3d(${maxX}px, -50%, 0)`;
        } else {
          knob.style.transform = 'translate3d(0px, -50%, 0)';
        }
      }
      updateBounds();
      window.addEventListener('resize', updateBounds);

      // Handle pointerdown
      knob.addEventListener('pointerdown', (e) => {
        isDragging = true;
        startPointerX = e.clientX;
        updateBounds();
        
        const isExpanded = section.classList.contains('expanded');
        startKnobX = isExpanded ? maxX : 0;
        
        knob.style.transition = 'none';
        knob.releasePointerCapture(e.pointerId); // Let us move pointer freely outside
      });

      // Handle pointermove on document to avoid losing capture
      document.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - startPointerX;
        let newX = startKnobX + deltaX;
        newX = Math.max(0, Math.min(maxX, newX));
        
        knob.style.transform = `translate3d(${newX}px, -50%, 0)`;
        
        // Dynamic opacity/blend of storm
        const progress = newX / maxX;
        section.style.setProperty('--slide-progress', progress);
      });

      // Handle pointerup / pointercancel
      const endDrag = () => {
        if (!isDragging) return;
        isDragging = false;
        
        knob.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.6s ease';
        
        const currentTransform = window.getComputedStyle(knob).transform;
        let currentX = 0;
        if (currentTransform && currentTransform !== 'none') {
          const matrix = new WebKitCSSMatrix(currentTransform);
          currentX = matrix.m41; // translate X value
        }
        
        const progress = currentX / maxX;
        const isCurrentlyExpanded = section.classList.contains('expanded');
        
        if (!isCurrentlyExpanded) {
          if (progress > 0.7) {
            // Snap to expanded state
            knob.style.transform = `translate3d(${maxX}px, -50%, 0)`;
            section.classList.add('expanded');
            section.style.setProperty('--slide-progress', '1');
          } else {
            // Snap back to start
            knob.style.transform = `translate3d(0px, -50%, 0)`;
            section.style.setProperty('--slide-progress', '0');
          }
        } else {
          if (progress < 0.3) {
            // Snap back to collapsed stormy state
            knob.style.transform = `translate3d(0px, -50%, 0)`;
            section.classList.remove('expanded');
            section.style.setProperty('--slide-progress', '0');
          } else {
            // Snap back to expanded state
            knob.style.transform = `translate3d(${maxX}px, -50%, 0)`;
            section.style.setProperty('--slide-progress', '1');
          }
        }
      };

      document.addEventListener('pointerup', endDrag);
      document.addEventListener('pointercancel', endDrag);

      // Handle clicks on track for accessibility/quick toggle
      track.addEventListener('click', (e) => {
        if (e.target === knob || knob.contains(e.target)) return; // Ignored if dragging knob
        
        updateBounds();
        const isCurrentlyExpanded = section.classList.contains('expanded');
        
        knob.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.6s ease';
        if (isCurrentlyExpanded) {
          knob.style.transform = `translate3d(0px, -50%, 0)`;
          section.classList.remove('expanded');
          section.style.setProperty('--slide-progress', '0');
        } else {
          knob.style.transform = `translate3d(${maxX}px, -50%, 0)`;
          section.classList.add('expanded');
          section.style.setProperty('--slide-progress', '1');
        }
      });
    });
  }

})();
