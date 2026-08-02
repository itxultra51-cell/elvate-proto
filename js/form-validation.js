/* ============================================================
   ELEVATE WEALTH SERVICES — Form Validation
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  const fields = {
    name: {
      element: document.getElementById('contactName'),
      validate: (v) => v.trim().length >= 2,
      message: 'Please enter your full name (at least 2 characters)'
    },
    email: {
      element: document.getElementById('contactEmail'),
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      message: 'Please enter a valid email address'
    },
    phone: {
      element: document.getElementById('contactPhone'),
      validate: (v) => /^[6-9]\d{9}$/.test(v.replace(/\s|-/g, '')),
      message: 'Please enter a valid 10-digit Indian mobile number'
    },
    service: {
      element: document.getElementById('contactService'),
      validate: (v) => v !== '',
      message: 'Please select a service you are interested in'
    },
    message: {
      element: document.getElementById('contactMessage'),
      validate: (v) => v.trim().length >= 10,
      message: 'Please enter your message (at least 10 characters)'
    }
  };

  // Real-time validation on blur
  Object.keys(fields).forEach(key => {
    const field = fields[key];
    if (!field.element) return;

    field.element.addEventListener('blur', () => {
      validateField(key);
    });

    field.element.addEventListener('input', () => {
      if (field.element.classList.contains('error')) {
        validateField(key);
      }
    });
  });

  function validateField(key) {
    const field = fields[key];
    if (!field.element) return false;

    const value = field.element.value;
    const errorEl = field.element.parentElement.querySelector('.form-error');

    if (!field.validate(value)) {
      field.element.classList.add('error');
      if (errorEl) {
        errorEl.textContent = field.message;
        errorEl.style.display = 'block';
      }
      return false;
    } else {
      field.element.classList.remove('error');
      if (errorEl) {
        errorEl.style.display = 'none';
      }
      return true;
    }
  }

  // Phone number formatting
  const phoneField = fields.phone.element;
  if (phoneField) {
    phoneField.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 10) value = value.slice(0, 10);
      e.target.value = value;
    });
  }

  // Form submission
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    Object.keys(fields).forEach(key => {
      if (!validateField(key)) {
        isValid = false;
      }
    });

    if (!isValid) {
      // Scroll to first error
      const firstError = contactForm.querySelector('.error');
      if (firstError) {
        firstError.focus();
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Show success state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Message Sent!';
    submitBtn.disabled = true;
    submitBtn.style.background = '#10B981';

    // Show success message
    const successMsg = document.getElementById('formSuccess');
    if (successMsg) {
      successMsg.style.display = 'block';
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Reset after delay
    setTimeout(() => {
      contactForm.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      submitBtn.style.background = '';
      if (successMsg) successMsg.style.display = 'none';
    }, 4000);
  });
});
