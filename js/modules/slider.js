// Storm-to-Sun footer switch module

export function initFooterSlider() {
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