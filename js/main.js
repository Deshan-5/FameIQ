/**
 * FAMEIQ — Modular Animation & Interaction Engine
 * ES6 Module Architecture
 */

import { initTheme } from './modules/theme.js';
import { initCustomCursor, initMagneticButtons, initCardEffects } from './modules/cursor.js';
import { initPreloader, initPageTransitions } from './modules/preloader.js';
import { 
  initScrollProgress, 
  initMobileMenu, 
  initSmoothScroll, 
  initHeaderScroll, 
  initScrollAnimations, 
  initHeroReel, 
  initZoomReveal,
  initParticleField 
} from './modules/animations.js';
import { initContactModal } from './modules/modal.js';
import { initFooterSlider } from './modules/slider.js';

// Wait for document ready
function onReady(fn) {
  if (document.readyState !== 'loading') {
    fn();
  } else {
    document.addEventListener('DOMContentLoaded', fn);
  }
}

onReady(() => {
  // Register GSAP plugins
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  initPreloader();
  initPageTransitions();
  initTheme();
  initCustomCursor();
  initScrollProgress();
  initMobileMenu();
  initSmoothScroll();
  initHeaderScroll();
  initContactModal();
  initScrollAnimations();
  initZoomReveal();
  initHeroReel();
  initMagneticButtons();
  initCardEffects();
  initFooterSlider();

  // Recalculate ScrollTrigger positions once everything has loaded
  if (document.readyState === 'complete') {
    ScrollTrigger.refresh();
  } else {
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  }
});
