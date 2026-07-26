// ============================================
// Mobile nav toggle
// ============================================
const navToggle = document.querySelector('.nav-toggle');
const navLinksMobile = document.querySelector('.nav-links-mobile');

navToggle.addEventListener('click', () => {
  const isOpen = navLinksMobile.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu after tapping a link
navLinksMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksMobile.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============================================
// Contact form validation
// ============================================
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

const fields = {
  name: {
    input: document.getElementById('name'),
    error: document.getElementById('name-error'),
    validate: (v) => v.trim().length >= 2,
    message: 'Please enter your name.'
  },
  email: {
    input: document.getElementById('email'),
    error: document.getElementById('email-error'),
    validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: 'Please enter a valid email address.'
  },
  message: {
    input: document.getElementById('message'),
    error: document.getElementById('message-error'),
    validate: (v) => v.trim().length >= 10,
    message: 'Tell us a little more — at least 10 characters.'
  }
};

function validateField(field) {
  const value = field.input.value;
  const isValid = field.validate(value);

  if (isValid) {
    field.input.removeAttribute('aria-invalid');
    field.error.textContent = '';
  } else {
    field.input.setAttribute('aria-invalid', 'true');
    field.error.textContent = field.message;
  }
  return isValid;
}

// Validate on blur for immediate feedback
Object.values(fields).forEach(field => {
  field.input.addEventListener('blur', () => validateField(field));
  field.input.addEventListener('input', () => {
    if (field.input.getAttribute('aria-invalid') === 'true') {
      validateField(field);
    }
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const results = Object.values(fields).map(validateField);
  const allValid = results.every(Boolean);

  if (!allValid) {
    status.textContent = 'Please fix the highlighted fields.';
    status.classList.remove('success');
    return;
  }

  // No backend in this build — simulate a successful submission.
  status.textContent = "Got it — we'll reply within one business day.";
  status.classList.add('success');
  form.reset();
});
