// Cinematic Preloader & Page Transitions Overlay

export function initPreloader() {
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
export function revealHeroInstant() {
    const heroText = document.querySelector('.hero-text');
    const heroReel = document.getElementById('hero-reel');
    const firstWord = document.querySelector('.first-word');

    if (typeof gsap !== 'undefined') {
      gsap.set([heroText, heroReel, firstWord], { opacity: 1, y: 0 });
    }
  }
export function revealHeroStagger() {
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
export function initPageTransitions() {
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