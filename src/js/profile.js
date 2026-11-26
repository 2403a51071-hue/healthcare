// ==========================================================================
// HealthConnect - Patient Profile, Password & Notification Preferences
// ==========================================================================

import { STORAGE_KEYS, getData, setData, getCurrentUser, updateCurrentUser, resolveUrl } from './storage.js';
import { initDashboardShell, showToast, refreshIcons } from './app.js';

let user = initDashboardShell('profile');

if (user) {
  let isEditing = false;

  const editableIds = [
    'prof-name',
    'prof-email',
    'prof-phone',
    'prof-dob',
    'prof-gender',
    'prof-blood',
    'prof-address',
    'prof-emergency',
    'prof-allergies',
    'prof-conditions',
  ];

  const editToggleBtn = document.getElementById('edit-profile-toggle-btn');
  const saveBtn = document.getElementById('save-profile-btn');
  const modeBadge = document.getElementById('prof-mode-badge');

  function populateForm(u) {
    document.getElementById('prof-photo-preview').src = resolveUrl(u.avatar || '/images/patient-avatar.jpg');
    document.getElementById('prof-card-name').textContent = u.fullName;
    document.getElementById('prof-card-email').textContent = u.email;
    document.getElementById('prof-card-code').textContent = u.patientCode || '#HC-88219';
    document.getElementById('prof-card-blood').textContent = `Blood ${u.bloodGroup || 'O+'}`;
    document.getElementById('prof-card-emergency').textContent = u.emergencyContact || 'Not set';

    document.getElementById('prof-name').value = u.fullName || '';
    document.getElementById('prof-email').value = u.email || '';
    document.getElementById('prof-phone').value = u.phone || '';
    document.getElementById('prof-dob').value = u.dob || '';
    document.getElementById('prof-gender').value = u.gender || 'Male';
    document.getElementById('prof-blood').value = u.bloodGroup || 'O+';
    document.getElementById('prof-address').value = u.address || '';
    document.getElementById('prof-emergency').value = u.emergencyContact || '';
    document.getElementById('prof-allergies').value = u.allergies || '';
    document.getElementById('prof-conditions').value = u.conditions || '';

    const topName = document.getElementById('topbar-user-name');
    if (topName) topName.textContent = u.fullName;
  }

  function setEditMode(editing) {
    isEditing = editing;
    editableIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.disabled = !editing;
    });
    saveBtn.disabled = !editing;
    modeBadge.textContent = editing ? 'Editing Enabled' : 'Read Only';
    modeBadge.className = `badge ${editing ? 'badge-primary' : 'badge-neutral'}`;
    editToggleBtn.innerHTML = editing
      ? `<i data-lucide="x"></i><span>Cancel Editing</span>`
      : `<i data-lucide="edit-3"></i><span>Edit Profile</span>`;
    refreshIcons();
  }

  editToggleBtn.addEventListener('click', () => {
    if (isEditing) {
      populateForm(getCurrentUser() || user);
    }
    setEditMode(!isEditing);
  });

  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('prof-name').value.trim();
    const email = document.getElementById('prof-email').value.trim();
    const phone = document.getElementById('prof-phone').value.trim();

    if (fullName.length < 3 || !email.includes('@') || phone.length < 7) {
      showToast('Please enter valid name, email, and phone number.', 'error');
      return;
    }

    const updated = updateCurrentUser({
      fullName,
      email,
      phone,
      dob: document.getElementById('prof-dob').value,
      gender: document.getElementById('prof-gender').value,
      bloodGroup: document.getElementById('prof-blood').value,
      address: document.getElementById('prof-address').value.trim(),
      emergencyContact: document.getElementById('prof-emergency').value.trim(),
      allergies: document.getElementById('prof-allergies').value.trim(),
      conditions: document.getElementById('prof-conditions').value.trim(),
    });

    if (updated) {
      user = updated;
      populateForm(updated);
      setEditMode(false);
      showToast('Profile changes saved to LocalStorage!', 'success');
    }
  });

  // Change Password Form
  document.getElementById('change-password-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const current = document.getElementById('cp-current').value;
    const nextPass = document.getElementById('cp-new').value;
    const confirmPass = document.getElementById('cp-confirm').value;

    const latestUser = getCurrentUser() || user;
    if (current !== latestUser.password) {
      showToast('Current password is incorrect.', 'error');
      return;
    }
    if (nextPass.length < 6) {
      showToast('New password must be at least 6 characters.', 'error');
      return;
    }
    if (nextPass !== confirmPass) {
      showToast('New password and confirmation do not match.', 'error');
      return;
    }

    updateCurrentUser({ password: nextPass });
    e.target.reset();
    showToast('Password updated successfully!', 'success');
  });

  // Notification Preferences
  const prefs = getData(STORAGE_KEYS.PREFS, {
    emailReminders: true,
    smsAlerts: true,
    labReportAlerts: true,
  });

  const prefEmail = document.getElementById('pref-email-reminders');
  const prefSms = document.getElementById('pref-sms-alerts');
  const prefLab = document.getElementById('pref-lab-alerts');

  prefEmail.checked = Boolean(prefs.emailReminders);
  prefSms.checked = Boolean(prefs.smsAlerts);
  prefLab.checked = Boolean(prefs.labReportAlerts);

  function savePrefs() {
    setData(STORAGE_KEYS.PREFS, {
      emailReminders: prefEmail.checked,
      smsAlerts: prefSms.checked,
      labReportAlerts: prefLab.checked,
    });
    showToast('Notification preferences updated.', 'info');
  }

  [prefEmail, prefSms, prefLab].forEach((el) => el.addEventListener('change', savePrefs));

  populateForm(user);
  setEditMode(false);
}
