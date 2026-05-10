/* ===== MOBILE NAV ===== */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ===== STICKY HEADER SHADOW ===== */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ===== SCROLL FADE-IN (IntersectionObserver) ===== */
const fadeObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), delay * 120);
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.fade-in').forEach((el, i) => {
  el.dataset.delay = i % 6;
  fadeObserver.observe(el);
});

/* ===== FORM VALIDATION ===== */
const form        = document.getElementById('quoteForm');
const formSuccess = document.getElementById('formSuccess');

function showError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.add('error');
  error.textContent = message;
  return false;
}

function clearError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.remove('error');
  error.textContent = '';
}

['name', 'phone', 'email', 'service'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => clearError(id, id + 'Error'));
  el.addEventListener('change', () => clearError(id, id + 'Error'));
});

form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  const name    = document.getElementById('name').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const email   = document.getElementById('email').value.trim();
  const service = document.getElementById('service').value;

  clearError('name',    'nameError');
  clearError('phone',   'phoneError');
  clearError('email',   'emailError');
  clearError('service', 'serviceError');

  if (!name) {
    showError('name', 'nameError', 'Please enter your full name.');
    valid = false;
  }

  if (!phone) {
    showError('phone', 'phoneError', 'Please enter your phone number.');
    valid = false;
  } else if (!/^[\d\s\-()+.]{7,20}$/.test(phone)) {
    showError('phone', 'phoneError', 'Please enter a valid phone number.');
    valid = false;
  }

  if (!email) {
    showError('email', 'emailError', 'Please enter your email address.');
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError('email', 'emailError', 'Please enter a valid email address.');
    valid = false;
  }

  if (!service) {
    showError('service', 'serviceError', 'Please select a service.');
    valid = false;
  }

  if (!valid) {
    const firstError = form.querySelector('.error');
    if (firstError) firstError.focus();
    return;
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';

  setTimeout(() => {
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send My Request';
    formSuccess.classList.add('visible');
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    setTimeout(() => formSuccess.classList.remove('visible'), 6000);
  }, 900);
});
