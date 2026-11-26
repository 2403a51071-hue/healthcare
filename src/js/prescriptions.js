// ==========================================================================
// HealthConnect - Digital Prescriptions Management
// ==========================================================================

import { STORAGE_KEYS, getData, formatDate, resolveUrl } from './storage.js';
import {
  initDashboardShell,
  escapeHtml,
  showModal,
  closeModal,
  showToast,
  refreshIcons,
} from './app.js';

const user = initDashboardShell('prescriptions');

if (user) {
  let activeTab = 'All';

  document.getElementById('rx-tabs').querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#rx-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeTab = btn.getAttribute('data-tab');
      renderPrescriptions();
    });
  });

  function renderPrescriptions() {
    const all = getData(STORAGE_KEYS.PRESCRIPTIONS, []);
    const list = activeTab === 'All' ? all : all.filter((rx) => rx.status === activeTab);

    document.getElementById('rx-count-label').textContent = `Showing ${list.length} prescription${list.length === 1 ? '' : 's'}`;
    const grid = document.getElementById('prescriptions-grid');

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <div class="empty-state-icon"><i data-lucide="pill"></i></div>
          <h3 style="font-size:1.05rem;font-weight:700;">No prescriptions in this category</h3>
          <p class="text-sm text-muted mt-2">Prescriptions issued during consultations will appear here.</p>
        </div>
      `;
      refreshIcons();
      return;
    }

    grid.innerHTML = list
      .map(
        (rx) => `
        <article class="card card-hover appointment-card">
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="text-xs fw-600 text-muted">${escapeHtml(rx.id)} • ${formatDate(rx.date)}</span>
              <h3 style="font-size:1.12rem;font-weight:700;color:#0F172A;margin-top:0.2rem;">${escapeHtml(rx.medicine)}</h3>
              <p class="text-sm text-primary fw-600">${escapeHtml(rx.doctorName)} (${escapeHtml(rx.specialization)})</p>
            </div>
            <span class="badge ${rx.status === 'Active' ? 'badge-success' : 'badge-neutral'}">
              <span class="badge-dot"></span>${escapeHtml(rx.status)}
            </span>
          </div>

          <div class="doctor-info-grid">
            <div>
              <div class="text-xs text-muted">Dosage</div>
              <div class="fw-600">${escapeHtml(rx.dosage)}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Duration</div>
              <div class="fw-600">${escapeHtml(rx.duration)}</div>
            </div>
            <div style="grid-column: 1 / -1;">
              <div class="text-xs text-muted">Frequency &amp; Instructions</div>
              <div class="fw-600">${escapeHtml(rx.frequency)}</div>
              <div class="text-xs text-muted mt-2">${escapeHtml(rx.instructions)}</div>
            </div>
          </div>

          <div class="flex items-center flex-wrap gap-2">
            <button type="button" class="btn btn-soft btn-sm" data-view-rx="${escapeHtml(rx.id)}">
              <i data-lucide="file-text"></i>
              <span>View Prescription</span>
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-dl-rx="${escapeHtml(rx.id)}">
              <i data-lucide="download"></i>
              <span>Download</span>
            </button>
            <a href="${resolveUrl('/pages/appointments.html?book=1')}" class="btn btn-teal-soft btn-sm">
              <i data-lucide="calendar-plus"></i>
              <span>Book Follow-up</span>
            </a>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('[data-view-rx]').forEach((b) => {
      b.addEventListener('click', () => viewPrescription(b.getAttribute('data-view-rx')));
    });
    grid.querySelectorAll('[data-dl-rx]').forEach((b) => {
      b.addEventListener('click', () => downloadPrescription(b.getAttribute('data-dl-rx')));
    });

    refreshIcons();
  }

  function viewPrescription(rxId) {
    const rx = getData(STORAGE_KEYS.PRESCRIPTIONS, []).find((r) => r.id === rxId);
    if (!rx) return;

    const modal = showModal({
      title: `Digital Prescription (${rx.id})`,
      contentHtml: `
        <div style="border:1px solid var(--border);border-radius:12px;padding:1.15rem;background:var(--bg);margin-bottom:1rem;">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
            <div>
              <div class="fw-700" style="font-size:1.05rem;">${escapeHtml(rx.doctorName)}</div>
              <div class="text-xs text-primary fw-600">${escapeHtml(rx.specialization)} • HealthConnect E-Rx</div>
            </div>
            <div class="text-xs text-muted">Date: <strong>${formatDate(rx.date)}</strong></div>
          </div>
          <div style="border-top:1px dashed var(--border-strong);padding-top:0.85rem;">
            <div class="text-xs text-muted">Patient: <strong>${escapeHtml(user.fullName)}</strong> (${escapeHtml(user.patientCode || '#HC-88219')})</div>
          </div>
        </div>

        <div class="doctor-info-grid mb-3">
          <div><div class="text-xs text-muted">Medication</div><div class="fw-700">${escapeHtml(rx.medicine)}</div></div>
          <div><div class="text-xs text-muted">Dosage</div><div class="fw-600">${escapeHtml(rx.dosage)}</div></div>
          <div><div class="text-xs text-muted">Frequency</div><div class="fw-600">${escapeHtml(rx.frequency)}</div></div>
          <div><div class="text-xs text-muted">Duration</div><div class="fw-600">${escapeHtml(rx.duration)}</div></div>
        </div>

        <div>
          <div class="text-xs fw-700 text-muted mb-2">DOCTOR INSTRUCTIONS</div>
          <p class="text-sm" style="line-height:1.6;">${escapeHtml(rx.instructions)}</p>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" id="rx-modal-close">Close</button>
        <button type="button" class="btn btn-primary" id="rx-modal-dl"><i data-lucide="download"></i><span>Download Rx</span></button>
      `,
    });

    modal.querySelector('#rx-modal-close').addEventListener('click', closeModal);
    modal.querySelector('#rx-modal-dl').addEventListener('click', () => downloadPrescription(rx.id));
  }

  function downloadPrescription(rxId) {
    const rx = getData(STORAGE_KEYS.PRESCRIPTIONS, []).find((r) => r.id === rxId);
    if (!rx) return;

    const text = [
      'HEALTHCONNECT DIGITAL PRESCRIPTION (E-RX)',
      '==========================================',
      `Prescription ID: ${rx.id}`,
      `Date Issued: ${formatDate(rx.date)}`,
      `Patient: ${user.fullName} (${user.patientCode || '#HC-88219'})`,
      `Prescribing Doctor: ${rx.doctorName} (${rx.specialization})`,
      '',
      `Medicine: ${rx.medicine}`,
      `Dosage: ${rx.dosage}`,
      `Frequency: ${rx.frequency}`,
      `Duration: ${rx.duration}`,
      `Instructions: ${rx.instructions}`,
      `Status: ${rx.status}`,
      '',
      'Note: Demo prescription generated by HealthConnect Smart Healthcare Portal.',
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${rx.id}_${rx.medicine.replace(/[^a-z0-9]+/gi, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Prescription ${rx.id} downloaded.`, 'success');
  }

  renderPrescriptions();
}
