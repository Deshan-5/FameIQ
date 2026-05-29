// 3D Card Tilt & Mouse Glow Cursor System

export function initCustomCursor() {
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
export function initMagneticButtons() {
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
export function initCardEffects() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cards = document.querySelectorAll('.card-wrapper, .about-card-inner');
    cards.forEach(card => {
      card.style.transformStyle = 'preserve-3d';
      
      const aurora = card.querySelector('.card-aurora');
      
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Translate the aurora circle on the GPU with subtle lag using gsap for extreme smoothness
        if (aurora) {
          gsap.to(aurora, { 
            x: x - 240, 
            y: y - 240, 
            duration: 0.2, 
            ease: 'power2.out',
            overwrite: 'auto' 
          });
        }
        
        // Calculate dynamic 3D rotational tilt angles
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (centerY - y) / (centerY / 6); // Max 6 degrees pitch
        const rotateY = (x - centerX) / (centerX / 6); // Max 6 degrees yaw
        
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