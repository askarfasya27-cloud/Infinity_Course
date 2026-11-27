/* ==========================================================================
   Infinity Course — Login Page Controller
   ========================================================================== */

(function () {
  'use strict';

  const {
    getBrandLogoHTML,
    loginOwner,
    getAuthSession,
    showToast
  } = window.InfinityStore;

  // If already logged in, go directly to dashboard
  if (getAuthSession()) {
    window.location.replace('dashboard.html');
    return;
  }

  document.getElementById('login-topbar-brand').innerHTML = getBrandLogoHTML({ variant: 'horizontal', context: 'header' });
  document.getElementById('login-card-logo').innerHTML = getBrandLogoHTML({ variant: 'square', context: 'square' });

  const form = document.getElementById('login-form');
  const identifierInput = document.getElementById('login-identifier');
  const passwordInput = document.getElementById('login-password');
  const rememberInput = document.getElementById('login-remember');
  const errorBox = document.getElementById('login-error');
  const toggleBtn = document.getElementById('btn-toggle-password');
  const eyeIcon = document.getElementById('eye-icon');
  const fillDemoBtn = document.getElementById('btn-fill-demo');
  const forgotBtn = document.getElementById('btn-forgot-password');

  toggleBtn.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    eyeIcon.innerHTML = isHidden
      ? '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>'
      : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
  });

  fillDemoBtn.addEventListener('click', () => {
    identifierInput.value = 'owner@infinitycourse.id';
    passwordInput.value = 'owner123';
    errorBox.classList.remove('is-visible');
    passwordInput.focus();
  });

  forgotBtn.addEventListener('click', () => {
    showToast('Gunakan akun demo: owner@infinitycourse.id / owner123', 'success');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.classList.remove('is-visible');

    const result = loginOwner(
      identifierInput.value,
      passwordInput.value,
      rememberInput.checked
    );

    if (result.ok) {
      window.location.href = 'dashboard.html';
    } else {
      errorBox.textContent = result.message;
      errorBox.classList.add('is-visible');
    }
  });
})();
