// ==========================================================================
// HealthConnect - Appointments Management & Booking Logic
// ==========================================================================

import { STORAGE_KEYS, getData, setData, generateId, formatDate, resolveUrl } from './storage.js';
import {
  initDashboardShell,
  escapeHtml,
  showModal,
  closeModal,
  showConfirmModal,
  showToast,
  refreshIcons,
} from './app.js';

const user = initDashboardShell('appointments');

if (user) {
  let activeTab = 'All';

  const tabsContainer = document.getElementById('apt-tabs');
  tabsContainer.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      tabsContainer.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeTab = btn.getAttribute('data-tab');
      renderAppointments();
    });
  });

  document.getElementById('open-book-modal-btn').addEventListener('click', () => openBookingModal());

  function renderAppointments() {
    const all = getData(STORAGE_KEYS.APPOINTMENTS, []);
    const filtered = activeTab === 'All' ? all : all.filter((a) => a.status === activeTab);

    const summaryEl = document.getElementById('apt-summary-text');
    const upcomingCount = all.filter((a) => a.status === 'Upcoming').length;
    summaryEl.textContent = `Showing ${filtered.length} of ${all.length} appointments (${upcomingCount} upcoming)`;

    const grid = document.getElementById('appointments-grid');
    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon"><i data-lucide="calendar-x"></i></div>
          <h3 style="font-size:1.08rem;font-weight:700;color:var(--text);">No ${activeTab === 'All' ? '' : activeTab.toLowerCase()} appointments</h3>
          <p class="text-sm text-muted mt-2 mb-4">Book a consultation with any specialist whenever you need care.</p>
          <button type="button" class="btn btn-primary" id="empty-book-btn">Book Appointment</button>
        </div>
      `;
      document.getElementById('empty-book-btn')?.addEventListener('click', () => openBookingModal());
      refreshIcons();
      return;
    }

    const badgeMap = {
      Upcoming: 'badge-primary',
      Completed: 'badge-success',
      Cancelled: 'badge-danger',
    };

    grid.innerHTML = filtered
      .map(
        (apt) => `
        <article class="card card-hover appointment-card">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <img src="${escapeHtml(resolveUrl(apt.doctorImage || '/images/doctor-1.jpg'))}" alt="${escapeHtml(apt.doctorName)}" style="width:56px;height:56px;border-radius:12px;object-fit:cover;border:2px solid var(--primary-light);" />
              <div>
                <h3 style="font-size:1.05rem;font-weight:700;color:#0F172A;">${escapeHtml(apt.doctorName)}</h3>
                <p class="text-sm text-primary fw-600">${escapeHtml(apt.specialization)}</p>
                <p class="text-xs text-muted">${escapeHtml(apt.hospital || 'HealthConnect Partner Clinic')}</p>
              </div>
            </div>
            <span class="badge ${badgeMap[apt.status] || 'badge-neutral'}">
              <span class="badge-dot"></span>${escapeHtml(apt.status)}
            </span>
          </div>

          <div class="doctor-info-grid">
            <div>
              <div class="text-xs text-muted">Date</div>
              <div class="fw-600">${formatDate(apt.date)}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Time</div>
              <div class="fw-600">${escapeHtml(apt.time)}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Consultation Type</div>
              <div class="fw-600">${escapeHtml(apt.type)}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Booking ID</div>
              <div class="fw-600">${escapeHtml(apt.id)}</div>
            </div>
          </div>

          <div class="flex items-center flex-wrap gap-2">
            <button type="button" class="btn btn-outline btn-sm" data-view-apt="${escapeHtml(apt.id)}">
              <i data-lucide="eye"></i>
              <span>View Details</span>
            </button>

            ${
              apt.status === 'Upcoming'
                ? `
                  <a href="${resolveUrl('/pages/consultation.html')}?apt=${encodeURIComponent(apt.id)}" class="btn btn-primary btn-sm">
                    <i data-lucide="video"></i>
                    <span>Join Consultation</span>
                  </a>
                  <button type="button" class="btn btn-danger-soft btn-sm" data-cancel-apt="${escapeHtml(apt.id)}">
                    <i data-lucide="x-circle"></i>
                    <span>Cancel Appointment</span>
                  </button>
                `
                : ''
            }
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('[data-view-apt]').forEach((btn) => {
      btn.addEventListener('click', () => openDetailsModal(btn.getAttribute('data-view-apt')));
    });

    grid.querySelectorAll('[data-cancel-apt]').forEach((btn) => {
      btn.addEventListener('click', () => handleCancelAppointment(btn.getAttribute('data-cancel-apt')));
    });

    refreshIcons();
  }

  function openDetailsModal(aptId) {
    const apt = getData(STORAGE_KEYS.APPOINTMENTS, []).find((a) => a.id === aptId);
    if (!apt) return;

    const modal = showModal({
      title: `Appointment ${apt.id}`,
      contentHtml: `
        <div class="flex items-center gap-3 mb-4">
          <img src="${escapeHtml(resolveUrl(apt.doctorImage || '/images/doctor-1.jpg'))}" alt="${escapeHtml(apt.doctorName)}" style="width:60px;height:60px;border-radius:12px;object-fit:cover;" />
          <div>
            <h4 style="font-size:1.1rem;font-weight:700;">${escapeHtml(apt.doctorName)}</h4>
            <p class="text-sm text-primary fw-600">${escapeHtml(apt.specialization)} • ${escapeHtml(apt.hospital || '')}</p>
          </div>
        </div>
        <div class="doctor-info-grid mb-4">
          <div><div class="text-xs text-muted">Date</div><div class="fw-600">${formatDate(apt.date)}</div></div>
          <div><div class="text-xs text-muted">Time</div><div class="fw-600">${escapeHtml(apt.time)}</div></div>
          <div><div class="text-xs text-muted">Type</div><div class="fw-600">${escapeHtml(apt.type)}</div></div>
          <div><div class="text-xs text-muted">Status</div><div class="fw-600">${escapeHtml(apt.status)}</div></div>
        </div>
        <div class="mb-3">
          <div class="text-xs fw-700 text-muted mb-2">REPORTED SYMPTOMS</div>
          <p class="text-sm" style="background:var(--bg);padding:0.85rem;border-radius:8px;border:1px solid var(--border);">${escapeHtml(apt.symptoms || 'No symptoms noted.')}</p>
        </div>
        <div>
          <div class="text-xs fw-700 text-muted mb-2">CLINICAL NOTES</div>
          <p class="text-sm text-muted">${escapeHtml(apt.notes || 'None')}</p>
        </div>
      `,
      footerHtml: `<button type="button" class="btn btn-primary" id="apt-det-close">Done</button>`,
    });
    modal.querySelector('#apt-det-close').addEventListener('click', closeModal);
  }

  function handleCancelAppointment(aptId) {
    showConfirmModal({
      title: 'Cancel Appointment',
      message: `Are you sure you want to cancel appointment ${aptId}? This action updates the status to Cancelled.`,
      confirmText: 'Yes, Cancel Appointment',
      danger: true,
      onConfirm: () => {
        const list = getData(STORAGE_KEYS.APPOINTMENTS, []);
        const idx = list.findIndex((a) => a.id === aptId);
        if (idx !== -1) {
          list[idx].status = 'Cancelled';
          list[idx].notes = 'Cancelled by patient.';
          setData(STORAGE_KEYS.APPOINTMENTS, list);
          renderAppointments();
          showToast(`Appointment ${aptId} has been cancelled.`, 'warning');
        }
      },
    });
  }

  function openBookingModal(preselectedDoctorId = '') {
    const doctors = getData(STORAGE_KEYS.DOCTORS, []);
    const today = new Date().toISOString().split('T')[0];

    const modal = showModal({
      title: 'Book New Appointment',
      contentHtml: `
        <form id="book-apt-form" class="flex" style="flex-direction:column;gap:0.95rem;">
          <div class="form-group">
            <label class="form-label" for="book-doctor">Select Doctor</label>
            <select id="book-doctor" class="form-select" required>
              ${doctors
                .map(
                  (d) =>
                    `<option value="${escapeHtml(d.id)}" ${d.id === preselectedDoctorId ? 'selected' : ''}>${escapeHtml(d.name)} — ${escapeHtml(d.specialization)} (₹${d.fee})</option>`
                )
                .join('')}
            </select>
          </div>

          <div class="grid-2" style="gap:0.85rem;">
            <div class="form-group">
              <label class="form-label" for="book-date">Select Date</label>
              <input type="date" id="book-date" class="form-control" min="${today}" value="${today}" required />
            </div>

            <div class="form-group">
              <label class="form-label" for="book-time">Select Time</label>
              <select id="book-time" class="form-select" required>
                <option value="09:30 AM">09:30 AM</option>
                <option value="10:30 AM">10:30 AM</option>
                <option value="11:30 AM">11:30 AM</option>
                <option value="02:30 PM">02:30 PM</option>
                <option value="04:00 PM">04:00 PM</option>
                <option value="05:30 PM">05:30 PM</option>
                <option value="07:00 PM">07:00 PM</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="book-type">Consultation Type</label>
            <select id="book-type" class="form-select" required>
              <option value="Video Consultation">Video Consultation (Online)</option>
              <option value="In-Person Visit">In-Person Visit (Hospital/Clinic)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="book-symptoms">Symptoms / Health Concern</label>
            <textarea id="book-symptoms" class="form-textarea" placeholder="Briefly describe your symptoms, duration, or questions for the doctor..." required></textarea>
          </div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" id="book-cancel-btn">Cancel</button>
        <button type="button" class="btn btn-primary" id="book-confirm-btn">Confirm Appointment</button>
      `,
    });

    modal.querySelector('#book-cancel-btn').addEventListener('click', closeModal);
    modal.querySelector('#book-confirm-btn').addEventListener('click', () => {
      const doctorId = modal.querySelector('#book-doctor').value;
      const date = modal.querySelector('#book-date').value;
      const time = modal.querySelector('#book-time').value;
      const type = modal.querySelector('#book-type').value;
      const symptoms = modal.querySelector('#book-symptoms').value.trim();

      if (!doctorId || !date || !time || !symptoms) {
        showToast('Please fill in all appointment details including symptoms.', 'error');
        return;
      }

      const doc = doctors.find((d) => d.id === doctorId);
      const appointments = getData(STORAGE_KEYS.APPOINTMENTS, []);
      const newApt = {
        id: generateId('APT'),
        userId: user.id,
        doctorId: doc.id,
        doctorName: doc.name,
        specialization: doc.specialization,
        hospital: doc.hospital,
        doctorImage: doc.image,
        date,
        time,
        type,
        status: 'Upcoming',
        symptoms,
        notes: 'Confirmed online via HealthConnect Portal.',
      };

      appointments.unshift(newApt);
      setData(STORAGE_KEYS.APPOINTMENTS, appointments);

      const notifs = getData(STORAGE_KEYS.NOTIFICATIONS, []);
      notifs.unshift({
        id: generateId('N'),
        title: 'New Appointment Booked',
        message: `${doc.name} (${type}) on ${formatDate(date)} at ${time}.`,
        time: 'Just now',
        unread: true,
        link: '/pages/appointments.html',
      });
      setData(STORAGE_KEYS.NOTIFICATIONS, notifs);

      closeModal();
      renderAppointments();
      showToast(`Appointment confirmed with ${doc.name}!`, 'success');
    });
  }

  renderAppointments();

  const params = new URLSearchParams(window.location.search);
  if (params.get('book') === '1') {
    openBookingModal();
  }
}
