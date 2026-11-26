// ==========================================================================
// HealthConnect - Mock Authentication (Login & Registration)
// ==========================================================================

import { STORAGE_KEYS, getData, setData, initDemoData, generateId, resolveUrl } from './storage.js';
import { showToast, showModal, closeModal, refreshIcons } from './app.js';

initDemoData();

function setupPasswordToggles() {
  document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-password');
      const input = document.getElementById(targetId);
      if (!input) return;
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      btn.innerHTML = `<i data-lucide="${isPassword ? 'eye-off' : 'eye'}"></i>`;
      refreshIcons();
    });
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---------- LOGIN PAGE ----------
const loginForm = document.getElementById('login-form');
if (loginForm) {
  setupPasswordToggles();
  refreshIcons();

  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');
  const rememberCheck = document.getElementById('remember-me');
  const rememberedEmail = getData(STORAGE_KEYS.REMEMBER_EMAIL, '');

  if (rememberedEmail && emailInput) {
    emailInput.value = rememberedEmail;
    if (rememberCheck) rememberCheck.checked = true;
  }

  // Convenience Demo Fill Button
  document.getElementById('fill-demo-btn')?.addEventListener('click', () => {
    emailInput.value = 'patient@healthconnect.com';
    passwordInput.value = 'patient123';
    showToast('Demo patient credentials filled in.', 'info');
  });

  // Forgot Password UI Modal
  document.getElementById('forgot-password-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    const modal = showModal({
      title: 'Reset Your Password',
      contentHtml: `
        <p class="text-sm text-muted mb-4">Enter your registered email address and we will send password recovery instructions (demo simulation).</p>
        <div class="form-group">
          <label class="form-label" for="reset-email">Email Address</label>
          <input type="email" id="reset-email" class="form-control" placeholder="patient@healthconnect.com" value="${emailInput.value || ''}" />
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" id="reset-cancel">Cancel</button>
        <button type="button" class="btn btn-primary" id="reset-send">Send Reset Link</button>
      `,
    });

    modal.querySelector('#reset-cancel').addEventListener('click', closeModal);
    modal.querySelector('#reset-send').addEventListener('click', () => {
      const val = modal.querySelector('#reset-email').value.trim();
      if (!isValidEmail(val)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }
      closeModal();
      showToast(`Password reset instructions sent to ${val} (Demo).`, 'success');
    });
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailErr = document.getElementById('login-email-error');
    const passErr = document.getElementById('login-password-error');
    emailErr.textContent = '';
    passErr.textContent = '';

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    let valid = true;
    if (!isValidEmail(email)) {
      emailErr.textContent = 'Please enter a valid email address.';
      valid = false;
    }
    if (!password || password.length < 6) {
      passErr.textContent = 'Password must be at least 6 characters.';
      valid = false;
    }
    if (!valid) return;

    const users = getData(STORAGE_KEYS.USERS, []);
    const matched = users.find((u) => u.email.toLowerCase() === email && u.password === password);

    if (!matched) {
      passErr.textContent = 'Invalid email or password. Try the demo account above.';
      showToast('Invalid email or password.', 'error');
      return;
    }

    if (rememberCheck?.checked) {
      setData(STORAGE_KEYS.REMEMBER_EMAIL, email);
    } else {
      localStorage.removeItem(STORAGE_KEYS.REMEMBER_EMAIL);
    }

    setData(STORAGE_KEYS.SESSION, {
      userId: matched.id,
      fullName: matched.fullName,
      email: matched.email,
      loggedInAt: new Date().toISOString(),
    });

    showToast(`Welcome back, ${matched.fullName}! Redirecting to dashboard...`, 'success');
    setTimeout(() => {
      window.location.href = resolveUrl('/pages/dashboard.html');
    }, 600);
  });
}

// ---------- REGISTER PAGE ----------
const registerForm = document.getElementById('register-form');
if (registerForm) {
  setupPasswordToggles();
  refreshIcons();

  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = ['name', 'email', 'phone', 'dob', 'gender', 'password', 'confirm'];
    fields.forEach((f) => {
      const el = document.getElementById(`reg-${f}-error`);
      if (el) el.textContent = '';
    });

    const fullName = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const phone = document.getElementById('reg-phone').value.trim();
    const dob = document.getElementById('reg-dob').value;
    const gender = document.getElementById('reg-gender').value;
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;

    let valid = true;
    if (fullName.length < 3) {
      document.getElementById('reg-name-error').textContent = 'Please enter your full name (min 3 characters).';
      valid = false;
    }
    if (!isValidEmail(email)) {
      document.getElementById('reg-email-error').textContent = 'Please enter a valid email address.';
      valid = false;
    }
    if (!/^[+\d\s()-]{8,18}$/.test(phone)) {
      document.getElementById('reg-phone-error').textContent = 'Please enter a valid phone number.';
      valid = false;
    }
    if (!dob) {
      document.getElementById('reg-dob-error').textContent = 'Please select your date of birth.';
      valid = false;
    }
    if (!gender) {
      document.getElementById('reg-gender-error').textContent = 'Please select your gender.';
      valid = false;
    }
    if (password.length < 6) {
      document.getElementById('reg-password-error').textContent = 'Password must be at least 6 characters.';
      valid = false;
    }
    if (password !== confirm) {
      document.getElementById('reg-confirm-error').textContent = 'Passwords do not match.';
      valid = false;
    }

    if (!valid) {
      showToast('Please fix the highlighted errors in the form.', 'error');
      return;
    }

    const users = getData(STORAGE_KEYS.USERS, []);
    if (users.some((u) => u.email.toLowerCase() === email)) {
      document.getElementById('reg-email-error').textContent = 'An account with this email already exists.';
      showToast('Email is already registered. Please log in.', 'warning');
      return;
    }

    const newUser = {
      id: generateId('usr'),
      fullName,
      email,
      password,
      phone,
      dob,
      gender,
      bloodGroup: 'O+',
      address: 'Update your address in My Profile',
      emergencyContact: 'Not added yet',
      allergies: 'None reported',
      conditions: 'None reported',
      avatar: '/images/patient-avatar.jpg',
      patientCode: `#HC-${Math.floor(10000 + Math.random() * 89999)}`,
      heightCm: 170,
    };

    users.push(newUser);
    setData(STORAGE_KEYS.USERS, users);
    setData(STORAGE_KEYS.REMEMBER_EMAIL, email);

    showToast('Registration successful! Redirecting to login...', 'success');
    setTimeout(() => {
      window.location.href = resolveUrl('/login.html');
    }, 900);
  });
}
