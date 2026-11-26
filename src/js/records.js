// ==========================================================================
// HealthConnect - Medical Records Management
// ==========================================================================

import { STORAGE_KEYS, getData, setData, generateId, formatDate } from './storage.js';
import {
  initDashboardShell,
  escapeHtml,
  showModal,
  closeModal,
  showConfirmModal,
  showToast,
  refreshIcons,
} from './app.js';

const user = initDashboardShell('records');

if (user) {
  let activeCategory = 'All';
  const searchInput = document.getElementById('records-search-input');

  function renderHistorySummary() {
    document.getElementById('records-history-summary').innerHTML = `
      <article class="card">
        <div class="flex items-center gap-2 mb-2">
          <span class="badge badge-danger"><i data-lucide="alert-triangle" style="width:13px;height:13px;"></i>Allergies</span>
        </div>
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:0.25rem;">Known Allergies</h3>
        <p class="text-sm text-muted">${escapeHtml(user.allergies || 'No known drug or food allergies reported.')}</p>
      </article>

      <article class="card">
        <div class="flex items-center gap-2 mb-2">
          <span class="badge badge-warning"><i data-lucide="heart-pulse" style="width:13px;height:13px;"></i>Medical History</span>
        </div>
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:0.25rem;">Existing Conditions</h3>
        <p class="text-sm text-muted">${escapeHtml(user.conditions || 'No chronic conditions recorded.')}</p>
      </article>

      <article class="card">
        <div class="flex items-center gap-2 mb-2">
          <span class="badge badge-primary"><i data-lucide="droplet" style="width:13px;height:13px;"></i>Patient Baseline</span>
        </div>
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:0.25rem;">Blood Group: ${escapeHtml(user.bloodGroup || 'O+')}</h3>
        <p class="text-sm text-muted">Emergency: ${escapeHtml(user.emergencyContact || 'Update in My Profile')}</p>
      </article>
    `;
  }

  function renderRecords() {
    const all = getData(STORAGE_KEYS.RECORDS, []);
    const q = searchInput.value.trim().toLowerCase();

    const filtered = all.filter((r) => {
      const catOk = activeCategory === 'All' || r.category === activeCategory;
      const queryOk =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.doctorOrLab.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);
      return catOk && queryOk;
    });

    const wrap = document.getElementById('records-table-wrap');
    if (!filtered.length) {
      wrap.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon"><i data-lucide="folder-open"></i></div>
          <h3 style="font-size:1.05rem;font-weight:700;">No medical records found</h3>
          <p class="text-sm text-muted mt-2 mb-4">Upload a lab report or clear your search filter.</p>
          <button type="button" class="btn btn-primary" id="empty-upload-btn">Upload Medical Report</button>
        </div>
      `;
      document.getElementById('empty-upload-btn')?.addEventListener('click', openUploadModal);
      refreshIcons();
      return;
    }

    const statusBadge = {
      Normal: 'badge-success',
      Optimal: 'badge-teal',
      Reviewed: 'badge-primary',
      'Attention Needed': 'badge-warning',
    };

    wrap.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Report Name</th>
            <th>Category</th>
            <th>Lab / Hospital</th>
            <th>Date</th>
            <th>Status</th>
            <th style="text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${filtered
            .map(
              (rec) => `
            <tr>
              <td>
                <div class="fw-700" style="color:#0F172A;">${escapeHtml(rec.title)}</div>
                <div class="text-xs text-muted">${escapeHtml(rec.fileName || 'report.pdf')} • ${escapeHtml(rec.fileSize || '1.0 MB')}</div>
              </td>
              <td><span class="badge badge-neutral">${escapeHtml(rec.category)}</span></td>
              <td class="text-sm">${escapeHtml(rec.doctorOrLab)}</td>
              <td class="text-sm">${formatDate(rec.date)}</td>
              <td><span class="badge ${statusBadge[rec.status] || 'badge-primary'}">${escapeHtml(rec.status)}</span></td>
              <td style="text-align:right;white-space:nowrap;">
                <button type="button" class="btn btn-soft btn-sm" data-view-rec="${escapeHtml(rec.id)}">
                  <i data-lucide="eye"></i>
                  <span>View</span>
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-dl-rec="${escapeHtml(rec.id)}">
                  <i data-lucide="download"></i>
                  <span>Download</span>
                </button>
                <button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger);" data-del-rec="${escapeHtml(rec.id)}" title="Delete record">
                  <i data-lucide="trash-2"></i>
                </button>
              </td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    `;

    wrap.querySelectorAll('[data-view-rec]').forEach((b) => {
      b.addEventListener('click', () => viewRecord(b.getAttribute('data-view-rec')));
    });
    wrap.querySelectorAll('[data-dl-rec]').forEach((b) => {
      b.addEventListener('click', () => downloadRecord(b.getAttribute('data-dl-rec')));
    });
    wrap.querySelectorAll('[data-del-rec]').forEach((b) => {
      b.addEventListener('click', () => deleteRecord(b.getAttribute('data-del-rec')));
    });

    refreshIcons();
  }

  function viewRecord(recId) {
    const rec = getData(STORAGE_KEYS.RECORDS, []).find((r) => r.id === recId);
    if (!rec) return;

    const modal = showModal({
      title: rec.title,
      contentHtml: `
        <div class="doctor-info-grid mb-4">
          <div><div class="text-xs text-muted">Record ID</div><div class="fw-600">${escapeHtml(rec.id)}</div></div>
          <div><div class="text-xs text-muted">Category</div><div class="fw-600">${escapeHtml(rec.category)}</div></div>
          <div><div class="text-xs text-muted">Lab / Center</div><div class="fw-600">${escapeHtml(rec.doctorOrLab)}</div></div>
          <div><div class="text-xs text-muted">Date</div><div class="fw-600">${formatDate(rec.date)}</div></div>
        </div>
        <div class="mb-3">
          <div class="text-xs fw-700 text-muted mb-2">CLINICAL FINDINGS &amp; SUMMARY</div>
          <p class="text-sm" style="background:var(--bg);padding:0.9rem;border-radius:8px;border:1px solid var(--border);line-height:1.6;">${escapeHtml(rec.summary)}</p>
        </div>
        <div class="text-xs text-muted">Attachment: <strong>${escapeHtml(rec.fileName || 'document.pdf')}</strong> (${escapeHtml(rec.fileSize || '1.0 MB')})</div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" id="rec-close-btn">Close</button>
        <button type="button" class="btn btn-primary" id="rec-dl-modal-btn"><i data-lucide="download"></i><span>Download Report</span></button>
      `,
    });

    modal.querySelector('#rec-close-btn').addEventListener('click', closeModal);
    modal.querySelector('#rec-dl-modal-btn').addEventListener('click', () => downloadRecord(rec.id));
  }

  function downloadRecord(recId) {
    const rec = getData(STORAGE_KEYS.RECORDS, []).find((r) => r.id === recId);
    if (!rec) return;
    const content = [
      'HEALTHCONNECT - MEDICAL REPORT SUMMARY',
      '======================================',
      `Patient: ${user.fullName} (${user.patientCode || '#HC-88219'})`,
      `Record ID: ${rec.id}`,
      `Report Title: ${rec.title}`,
      `Category: ${rec.category}`,
      `Lab / Hospital: ${rec.doctorOrLab}`,
      `Date: ${formatDate(rec.date)}`,
      `Status: ${rec.status}`,
      '',
      'Clinical Summary:',
      rec.summary,
      '',
      'Generated via HealthConnect Smart Healthcare Portal (Demo)',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${rec.id}_${rec.title.replace(/[^a-z0-9]+/gi, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${rec.title}.`, 'success');
  }

  function deleteRecord(recId) {
    showConfirmModal({
      title: 'Delete Medical Record',
      message: 'Remove this medical record from your LocalStorage history?',
      confirmText: 'Delete Record',
      danger: true,
      onConfirm: () => {
        const updated = getData(STORAGE_KEYS.RECORDS, []).filter((r) => r.id !== recId);
        setData(STORAGE_KEYS.RECORDS, updated);
        renderRecords();
        showToast('Medical record removed.', 'info');
      },
    });
  }

  function openUploadModal() {
    const today = new Date().toISOString().split('T')[0];
    const modal = showModal({
      title: 'Upload Medical Report',
      contentHtml: `
        <form id="upload-record-form" class="flex" style="flex-direction:column;gap:0.9rem;">
          <div class="form-group">
            <label class="form-label" for="rec-title">Report Title</label>
            <input type="text" id="rec-title" class="form-control" placeholder="e.g. Thyroid Profile (TSH, T3, T4)" required />
          </div>
          <div class="grid-2" style="gap:0.85rem;">
            <div class="form-group">
              <label class="form-label" for="rec-cat">Category</label>
              <select id="rec-cat" class="form-select">
                <option value="Lab Report">Lab Report</option>
                <option value="Diagnostic Report">Diagnostic Report</option>
                <option value="Uploaded Document">Uploaded Document</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="rec-date">Report Date</label>
              <input type="date" id="rec-date" class="form-control" value="${today}" required />
            </div>
          </div>
          <div class="grid-2" style="gap:0.85rem;">
            <div class="form-group">
              <label class="form-label" for="rec-lab">Lab / Doctor / Hospital</label>
              <input type="text" id="rec-lab" class="form-control" placeholder="e.g. Apollo Diagnostics" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="rec-status">Status</label>
              <select id="rec-status" class="form-select">
                <option value="Normal">Normal</option>
                <option value="Optimal">Optimal</option>
                <option value="Reviewed">Reviewed</option>
                <option value="Attention Needed">Attention Needed</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="rec-file">Select Document (Optional Demo Metadata)</label>
            <input type="file" id="rec-file" class="form-control" accept=".pdf,.png,.jpg,.jpeg,.txt" />
          </div>
          <div class="form-group">
            <label class="form-label" for="rec-summary">Clinical Summary / Notes</label>
            <textarea id="rec-summary" class="form-textarea" placeholder="Key test values or doctor remarks..." required></textarea>
          </div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" id="rec-up-cancel">Cancel</button>
        <button type="button" class="btn btn-primary" id="rec-up-save">Save Report</button>
      `,
    });

    modal.querySelector('#rec-up-cancel').addEventListener('click', closeModal);
    modal.querySelector('#rec-up-save').addEventListener('click', () => {
      const title = modal.querySelector('#rec-title').value.trim();
      const category = modal.querySelector('#rec-cat').value;
      const date = modal.querySelector('#rec-date').value;
      const doctorOrLab = modal.querySelector('#rec-lab').value.trim();
      const status = modal.querySelector('#rec-status').value;
      const summary = modal.querySelector('#rec-summary').value.trim();
      const file = modal.querySelector('#rec-file').files?.[0];

      if (!title || !date || !doctorOrLab || !summary) {
        showToast('Please fill in report title, date, lab name, and summary.', 'error');
        return;
      }

      const records = getData(STORAGE_KEYS.RECORDS, []);
      records.unshift({
        id: generateId('REC'),
        userId: user.id,
        title,
        category,
        doctorOrLab,
        date,
        status,
        summary,
        fileName: file ? file.name : `${title.replace(/\s+/g, '_')}.pdf`,
        fileSize: file ? `${Math.max(1, Math.round(file.size / 1024))} KB` : '520 KB',
      });
      setData(STORAGE_KEYS.RECORDS, records);
      closeModal();
      renderRecords();
      showToast('Medical report saved successfully!', 'success');
    });
  }

  document.getElementById('records-tabs').querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#records-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-cat');
      renderRecords();
    });
  });

  searchInput.addEventListener('input', renderRecords);
  document.getElementById('upload-record-btn').addEventListener('click', openUploadModal);

  renderHistorySummary();
  renderRecords();
}
