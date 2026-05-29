// Modal popup controller

export let contactModalOpen = false;

export function openContactModal() {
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
export function closeContactModal() {
    const modal = document.getElementById('contact-modal');
    if (!modal) return;

    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('contact-modal-open');
    contactModalOpen = false;
  }
export function initContactModal() {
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