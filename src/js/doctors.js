// ==========================================================================
// HealthConnect - Find Doctors & Booking Modal Logic
// ==========================================================================

import { STORAGE_KEYS, getData, setData, generateId, resolveUrl } from './storage.js';
import { initDashboardShell, escapeHtml, showModal, closeModal, showToast, refreshIcons } from './app.js';

const user = initDashboardShell('doctors');

if (user) {
  const doctors = getData(STORAGE_KEYS.DOCTORS, []);

  const searchInput = document.getElementById('doc-search-input');
  const specFilter = document.getElementById('doc-spec-filter');
  const availFilter = document.getElementById('doc-avail-filter');
  const ratingFilter = document.getElementById('doc-rating-filter');
  const feeFilter = document.getElementById('doc-fee-filter');
  const resetBtn = document.getElementById('doc-reset-filters');

  // Read URL params from Landing Search or Topbar Search
  const params = new URLSearchParams(window.location.search);
  if (params.get('q')) searchInput.value = params.get('q');
  if (params.get('spec')) specFilter.value = params.get('spec');
  if (params.get('avail')) availFilter.value = params.get('avail');

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const spec = specFilter.value;
    const avail = availFilter.value;
    const minRating = parseFloat(ratingFilter.value || '0');
    const feeRange = feeFilter.value;

    const filtered = doctors.filter((doc) => {
      const matchesQuery =
        !query ||
        doc.name.toLowerCase().includes(query) ||
        doc.specialization.toLowerCase().includes(query) ||
        doc.hospital.toLowerCase().includes(query);

      const matchesSpec = !spec || doc.specialization === spec;
      const matchesAvail = !avail || doc.availability === avail;
      const matchesRating = !minRating || doc.rating >= minRating;

      let matchesFee = true;
      if (feeRange === 'under-500') matchesFee = doc.fee < 500;
      else if (feeRange === '500-700') matchesFee = doc.fee >= 500 && doc.fee <= 700;
      else if (feeRange === 'above-700') matchesFee = doc.fee > 700;

      return matchesQuery && matchesSpec && matchesAvail && matchesRating && matchesFee;
    });

    renderDoctors(filtered);
  }

  function renderDoctors(list) {
    const grid = document.getElementById('doctors-grid');
    const badge = document.getElementById('doctors-count-badge');
    badge.textContent = `${list.length} Doctor${list.length === 1 ? '' : 's'} Found`;

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon"><i data-lucide="search-x"></i></div>
          <h3 style="font-size:1.1rem;font-weight:700;color:var(--text);">No matching doctors found</h3>
          <p class="text-sm text-muted mt-2 mb-4">Try clearing some filters or searching another specialization.</p>
          <button type="button" class="btn btn-soft" id="empty-reset-btn">Clear All Filters</button>
        </div>
      `;
      document.getElementById('empty-reset-btn')?.addEventListener('click', resetFilters);
      refreshIcons();
      return;
    }

    grid.innerHTML = list
      .map(
        (doc) => `
        <article class="card card-hover doctor-portal-card">
          <div>
            <div class="doctor-card-top mb-3">
              <img src="${escapeHtml(resolveUrl(doc.image))}" alt="${escapeHtml(doc.name)}" class="doctor-avatar" />
              <div style="min-width:0;flex:1;">
                <div class="flex items-center justify-between gap-2">
                  <h3 style="font-size:1.05rem;font-weight:700;color:#0F172A;">${escapeHtml(doc.name)}</h3>
                  <span class="badge badge-warning" style="padding:0.15rem 0.5rem;">★ ${doc.rating}</span>
                </div>
                <p class="text-sm text-primary fw-600">${escapeHtml(doc.specialization)}</p>
                <p class="text-xs text-muted">${escapeHtml(doc.hospital)}</p>
              </div>
            </div>

            <div class="doctor-info-grid">
              <div>
                <div class="text-xs text-muted">Experience</div>
                <div class="fw-600">${doc.experience} Years</div>
              </div>
              <div>
                <div class="text-xs text-muted">Consultation Fee</div>
                <div class="fw-700 text-primary">₹${doc.fee}</div>
              </div>
              <div>
                <div class="text-xs text-muted">Availability</div>
                <div class="fw-600 text-secondary-teal">${escapeHtml(doc.availability)}</div>
              </div>
              <div>
                <div class="text-xs text-muted">Next Slot</div>
                <div class="fw-600">${escapeHtml(doc.nextSlot)}</div>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button type="button" class="btn btn-outline w-full" data-view-doc="${escapeHtml(doc.id)}">
              <i data-lucide="user"></i>
              <span>View Profile</span>
            </button>
            <button type="button" class="btn btn-primary w-full" data-book-doc="${escapeHtml(doc.id)}">
              <i data-lucide="calendar-plus"></i>
              <span>Book Appointment</span>
            </button>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('[data-view-doc]').forEach((btn) => {
      btn.addEventListener('click', () => openDoctorProfile(btn.getAttribute('data-view-doc')));
    });

    grid.querySelectorAll('[data-book-doc]').forEach((btn) => {
      btn.addEventListener('click', () => openBookingModal(btn.getAttribute('data-book-doc')));
    });

    refreshIcons();
  }

  function openDoctorProfile(docId) {
    const doc = doctors.find((d) => d.id === docId);
    if (!doc) return;

    const modal = showModal({
      title: 'Doctor Profile',
      contentHtml: `
        <div class="flex items-center gap-4 mb-4">
          <img src="${escapeHtml(resolveUrl(doc.image))}" alt="${escapeHtml(doc.name)}" style="width:80px;height:80px;border-radius:16px;object-fit:cover;border:2px solid var(--primary-light);" />
          <div>
            <h4 style="font-size:1.2rem;font-weight:700;color:#0F172A;">${escapeHtml(doc.name)}</h4>
            <p class="text-sm text-primary fw-600">${escapeHtml(doc.specialization)} • ${doc.experience} yrs experience</p>
            <p class="text-xs text-muted mt-2">${escapeHtml(doc.education)}</p>
          </div>
        </div>
        <div class="doctor-info-grid mb-4" style="grid-template-columns:repeat(3,1fr);">
          <div>
            <div class="text-xs text-muted">Hospital</div>
            <div class="fw-600">${escapeHtml(doc.hospital)}</div>
          </div>
          <div>
            <div class="text-xs text-muted">Patient Rating</div>
            <div class="fw-600">★ ${doc.rating} (${doc.reviews} reviews)</div>
          </div>
          <div>
            <div class="text-xs text-muted">Fee</div>
            <div class="fw-700 text-primary">₹${doc.fee}</div>
          </div>
        </div>
        <div class="mb-3">
          <div class="text-xs fw-700 text-muted mb-2">ABOUT CLINICIAN</div>
          <p class="text-sm" style="color:var(--text-secondary);line-height:1.6;">${escapeHtml(doc.about)}</p>
        </div>
        <div>
          <div class="text-xs fw-700 text-muted mb-2">LANGUAGES SPOKEN</div>
          <div class="flex flex-wrap gap-2">
            ${(doc.languages || ['English']).map((lang) => `<span class="badge badge-neutral">${escapeHtml(lang)}</span>`).join('')}
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" id="doc-prof-close">Close</button>
        <button type="button" class="btn btn-primary" id="doc-prof-book">Book Appointment</button>
      `,
    });

    modal.querySelector('#doc-prof-close').addEventListener('click', closeModal);
    modal.querySelector('#doc-prof-book').addEventListener('click', () => {
      closeModal();
      openBookingModal(doc.id);
    });
  }

  function openBookingModal(docId) {
    const doc = doctors.find((d) => d.id === docId) || doctors[0];
    const today = new Date().toISOString().split('T')[0];

    const modal = showModal({
      title: `Book Appointment with ${doc.name}`,
      contentHtml: `
        <form id="quick-book-form" class="flex" style="flex-direction:column;gap:0.9rem;">
          <div class="list-row" style="background:var(--primary-light);border-color:var(--primary-border);">
            <div class="flex items-center gap-3">
              <img src="${escapeHtml(resolveUrl(doc.image))}" alt="${escapeHtml(doc.name)}" style="width:46px;height:46px;border-radius:10px;object-fit:cover;" />
              <div>
                <div class="fw-700 text-sm">${escapeHtml(doc.name)}</div>
                <div class="text-xs text-muted">${escapeHtml(doc.specialization)} • Fee ₹${doc.fee}</div>
              </div>
            </div>
            <span class="badge badge-teal">${escapeHtml(doc.availability)}</span>
          </div>

          <div class="grid-2" style="gap:0.85rem;">
            <div class="form-group">
              <label class="form-label" for="qb-date">Appointment Date</label>
              <input type="date" id="qb-date" class="form-control" min="${today}" value="${today}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="qb-time">Time Slot</label>
              <select id="qb-time" class="form-select" required>
                <option value="09:30 AM">09:30 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:30 PM" selected>02:30 PM</option>
                <option value="04:15 PM">04:15 PM</option>
                <option value="06:00 PM">06:00 PM</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="qb-type">Consultation Type</label>
            <select id="qb-type" class="form-select" required>
              <option value="Video Consultation">Online Video Consultation</option>
              <option value="In-Person Visit">In-Person Clinic Visit</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="qb-symptoms">Symptoms / Reason for Visit</label>
            <textarea id="qb-symptoms" class="form-textarea" placeholder="Describe your symptoms or consultation goal..." required></textarea>
          </div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" id="qb-cancel">Cancel</button>
        <button type="button" class="btn btn-primary" id="qb-confirm">Confirm Appointment</button>
      `,
    });

    modal.querySelector('#qb-cancel').addEventListener('click', closeModal);
    modal.querySelector('#qb-confirm').addEventListener('click', () => {
      const date = modal.querySelector('#qb-date').value;
      const time = modal.querySelector('#qb-time').value;
      const type = modal.querySelector('#qb-type').value;
      const symptoms = modal.querySelector('#qb-symptoms').value.trim();

      if (!date || !symptoms) {
        showToast('Please select a date and enter your symptoms.', 'error');
        return;
      }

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
        notes: 'Booked via Find Doctors directory.',
      };

      appointments.unshift(newApt);
      setData(STORAGE_KEYS.APPOINTMENTS, appointments);

      const notifs = getData(STORAGE_KEYS.NOTIFICATIONS, []);
      notifs.unshift({
        id: generateId('N'),
        title: 'Appointment Confirmed',
        message: `${doc.name} booked for ${date} at ${time}.`,
        time: 'Just now',
        unread: true,
        link: '/pages/appointments.html',
      });
      setData(STORAGE_KEYS.NOTIFICATIONS, notifs);

      closeModal();
      showToast(`Appointment confirmed with ${doc.name}!`, 'success');
    });
  }

  function resetFilters() {
    searchInput.value = '';
    specFilter.value = '';
    availFilter.value = '';
    ratingFilter.value = '';
    feeFilter.value = '';
    applyFilters();
  }

  [searchInput, specFilter, availFilter, ratingFilter, feeFilter].forEach((el) => {
    el.addEventListener('input', applyFilters);
    el.addEventListener('change', applyFilters);
  });
  resetBtn.addEventListener('click', resetFilters);

  applyFilters();

  // Auto-open booking modal if URL has ?book=doc-id
  if (params.get('book')) {
    openBookingModal(params.get('book'));
  }
}
