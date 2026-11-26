// ==========================================================================
// HealthConnect - Health Tracker (Vitals, BMI, Chart.js & History)
// ==========================================================================

import { STORAGE_KEYS, getData, setData, generateId, formatDate } from './storage.js';
import {
  initDashboardShell,
  escapeHtml,
  showModal,
  closeModal,
  showToast,
  refreshIcons,
} from './app.js';

const user = initDashboardShell('health-tracker');

if (user) {
  let currentRange = 'weekly';
  let chart1 = null;
  let chart2 = null;

  const dateField = document.getElementById('m-date');
  if (dateField) dateField.value = new Date().toISOString().split('T')[0];

  function getFilteredVitals() {
    const all = [...getData(STORAGE_KEYS.VITALS, [])].sort((a, b) => a.date.localeCompare(b.date));
    if (currentRange === 'weekly') {
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - 7);
      const filtered = all.filter((v) => new Date(`${v.date}T00:00:00`) >= cutoff);
      return filtered.length >= 2 ? filtered : all.slice(-5);
    }
    return all;
  }

  function renderSummaryCards() {
    const all = [...getData(STORAGE_KEYS.VITALS, [])].sort((a, b) => a.date.localeCompare(b.date));
    const latest = all[all.length - 1] || {
      heartRate: 72,
      systolic: 118,
      diastolic: 76,
      glucose: 94,
      weight: 68.5,
      steps: 8420,
    };

    const heightM = (Number(user.heightCm) || 175) / 100;
    const bmi = (Number(latest.weight) / (heightM * heightM)).toFixed(1);
    const bmiStatus =
      bmi < 18.5 ? { label: 'Underweight', cls: 'badge-warning' } :
      bmi < 25 ? { label: 'Healthy BMI', cls: 'badge-success' } :
      bmi < 30 ? { label: 'Overweight', cls: 'badge-warning' } :
      { label: 'Obese', cls: 'badge-danger' };

    const items = [
      {
        title: 'Heart Rate',
        value: `${latest.heartRate}`,
        unit: 'bpm',
        badge: latest.heartRate <= 100 && latest.heartRate >= 60 ? 'Normal' : 'Check',
        badgeCls: latest.heartRate <= 100 && latest.heartRate >= 60 ? 'badge-success' : 'badge-warning',
        icon: 'heart-pulse',
        bg: 'var(--danger-bg)',
        color: 'var(--danger)',
      },
      {
        title: 'Blood Pressure',
        value: `${latest.systolic}/${latest.diastolic}`,
        unit: 'mmHg',
        badge: latest.systolic <= 125 ? 'Optimal' : 'Elevated',
        badgeCls: latest.systolic <= 125 ? 'badge-teal' : 'badge-warning',
        icon: 'gauge',
        bg: 'var(--primary-light)',
        color: 'var(--primary)',
      },
      {
        title: 'Blood Glucose',
        value: `${latest.glucose}`,
        unit: 'mg/dL',
        badge: latest.glucose < 105 ? 'Normal' : 'Elevated',
        badgeCls: latest.glucose < 105 ? 'badge-success' : 'badge-warning',
        icon: 'droplets',
        bg: 'var(--warning-bg)',
        color: 'var(--warning)',
      },
      {
        title: 'Weight',
        value: `${latest.weight}`,
        unit: 'kg',
        badge: 'Tracked',
        badgeCls: 'badge-primary',
        icon: 'scale',
        bg: 'var(--secondary-light)',
        color: 'var(--secondary-hover)',
      },
      {
        title: 'Body Mass Index (BMI)',
        value: `${bmi}`,
        unit: 'kg/m²',
        badge: bmiStatus.label,
        badgeCls: bmiStatus.cls,
        icon: 'user-check',
        bg: 'var(--success-bg)',
        color: 'var(--success)',
      },
      {
        title: 'Daily Activity',
        value: `${Number(latest.steps || 0).toLocaleString()}`,
        unit: 'steps',
        badge: latest.steps >= 7500 ? 'Active Goal' : 'Keep Moving',
        badgeCls: latest.steps >= 7500 ? 'badge-teal' : 'badge-neutral',
        icon: 'footprints',
        bg: 'var(--primary-light)',
        color: 'var(--primary)',
      },
    ];

    document.getElementById('tracker-summary-cards').innerHTML = items
      .map(
        (item) => `
        <article class="card vital-card">
          <div class="vital-top">
            <span class="vital-icon" style="background:${item.bg};color:${item.color};">
              <i data-lucide="${item.icon}"></i>
            </span>
            <span class="badge ${item.badgeCls}">${item.badge}</span>
          </div>
          <div>
            <div class="text-xs text-muted fw-600">${item.title}</div>
            <div class="vital-value">${escapeHtml(item.value)} <span class="vital-unit">${item.unit}</span></div>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderCharts() {
    if (!window.Chart) return;
    const vitals = getFilteredVitals();
    const labels = vitals.map((v) => formatDate(v.date));

    const ctx1 = document.getElementById('tracker-hr-glucose-chart');
    if (chart1) chart1.destroy();
    chart1 = new window.Chart(ctx1, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Heart Rate (bpm)',
            data: vitals.map((v) => v.heartRate),
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            tension: 0.35,
            fill: true,
          },
          {
            label: 'Blood Glucose (mg/dL)',
            data: vitals.map((v) => v.glucose),
            borderColor: '#14B8A6',
            backgroundColor: 'rgba(20, 184, 166, 0.08)',
            tension: 0.35,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: '#F1F5F9' } },
        },
      },
    });

    const ctx2 = document.getElementById('tracker-bp-weight-chart');
    if (chart2) chart2.destroy();
    chart2 = new window.Chart(ctx2, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Systolic BP (mmHg)',
            data: vitals.map((v) => v.systolic),
            backgroundColor: 'rgba(37, 99, 235, 0.85)',
            borderRadius: 6,
          },
          {
            label: 'Diastolic BP (mmHg)',
            data: vitals.map((v) => v.diastolic),
            backgroundColor: 'rgba(20, 184, 166, 0.85)',
            borderRadius: 6,
          },
          {
            label: 'Weight (kg)',
            data: vitals.map((v) => v.weight),
            type: 'line',
            borderColor: '#F59E0B',
            backgroundColor: '#F59E0B',
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: '#F1F5F9' } },
        },
      },
    });
  }

  function renderHistoryTable() {
    const vitals = [...getData(STORAGE_KEYS.VITALS, [])].sort((a, b) => b.date.localeCompare(a.date));
    const wrap = document.getElementById('tracker-history-table');

    if (!vitals.length) {
      wrap.innerHTML = `<div class="empty-state">No health measurements recorded yet.</div>`;
      return;
    }

    wrap.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Heart Rate</th>
            <th>Blood Pressure</th>
            <th>Glucose</th>
            <th>Weight</th>
            <th>Steps</th>
          </tr>
        </thead>
        <tbody>
          ${vitals
            .map(
              (v) => `
            <tr>
              <td>
                <div class="fw-600">${formatDate(v.date)}</div>
                <div class="text-xs text-muted">${escapeHtml(v.notes || '')}</div>
              </td>
              <td>${v.heartRate} bpm</td>
              <td>${v.systolic}/${v.diastolic} mmHg</td>
              <td>${v.glucose} mg/dL</td>
              <td>${v.weight} kg</td>
              <td>${Number(v.steps || 0).toLocaleString()}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    `;
  }

  function saveMeasurement({ date, heartRate, systolic, diastolic, glucose, weight, steps, notes }) {
    if (!date || heartRate <= 0 || systolic <= 0 || diastolic <= 0 || glucose <= 0 || weight <= 0) {
      showToast('Please enter valid positive measurement values.', 'error');
      return false;
    }
    const list = getData(STORAGE_KEYS.VITALS, []);
    list.push({
      id: generateId('VIT'),
      date,
      heartRate: Number(heartRate),
      systolic: Number(systolic),
      diastolic: Number(diastolic),
      glucose: Number(glucose),
      weight: Number(weight),
      steps: Number(steps || 0),
      notes: notes || 'Manual entry',
    });
    setData(STORAGE_KEYS.VITALS, list);
    renderAll();
    showToast('Health measurement saved and dashboard updated!', 'success');
    return true;
  }

  document.getElementById('inline-measure-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = saveMeasurement({
      date: document.getElementById('m-date').value,
      heartRate: document.getElementById('m-hr').value,
      systolic: document.getElementById('m-sys').value,
      diastolic: document.getElementById('m-dia').value,
      glucose: document.getElementById('m-glucose').value,
      weight: document.getElementById('m-weight').value,
      steps: document.getElementById('m-steps').value,
      notes: document.getElementById('m-notes').value.trim(),
    });
    if (ok) {
      document.getElementById('m-notes').value = '';
    }
  });

  document.getElementById('open-measure-modal-btn').addEventListener('click', () => {
    const today = new Date().toISOString().split('T')[0];
    const modal = showModal({
      title: 'Add Health Measurement',
      contentHtml: `
        <div class="flex" style="flex-direction:column;gap:0.85rem;">
          <div class="form-group">
            <label class="form-label" for="mm-date">Date</label>
            <input type="date" id="mm-date" class="form-control" value="${today}" />
          </div>
          <div class="grid-2" style="gap:0.8rem;">
            <div class="form-group"><label class="form-label" for="mm-hr">Heart Rate (bpm)</label><input type="number" id="mm-hr" class="form-control" value="72" /></div>
            <div class="form-group"><label class="form-label" for="mm-glucose">Glucose (mg/dL)</label><input type="number" id="mm-glucose" class="form-control" value="94" /></div>
            <div class="form-group"><label class="form-label" for="mm-sys">Systolic (mmHg)</label><input type="number" id="mm-sys" class="form-control" value="118" /></div>
            <div class="form-group"><label class="form-label" for="mm-dia">Diastolic (mmHg)</label><input type="number" id="mm-dia" class="form-control" value="76" /></div>
            <div class="form-group"><label class="form-label" for="mm-weight">Weight (kg)</label><input type="number" step="0.1" id="mm-weight" class="form-control" value="68.5" /></div>
            <div class="form-group"><label class="form-label" for="mm-steps">Steps</label><input type="number" id="mm-steps" class="form-control" value="8500" /></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="mm-notes">Notes</label>
            <input type="text" id="mm-notes" class="form-control" placeholder="Evening checkup" />
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" id="mm-cancel">Cancel</button>
        <button type="button" class="btn btn-primary" id="mm-save">Save Measurement</button>
      `,
    });

    modal.querySelector('#mm-cancel').addEventListener('click', closeModal);
    modal.querySelector('#mm-save').addEventListener('click', () => {
      const ok = saveMeasurement({
        date: modal.querySelector('#mm-date').value,
        heartRate: modal.querySelector('#mm-hr').value,
        systolic: modal.querySelector('#mm-sys').value,
        diastolic: modal.querySelector('#mm-dia').value,
        glucose: modal.querySelector('#mm-glucose').value,
        weight: modal.querySelector('#mm-weight').value,
        steps: modal.querySelector('#mm-steps').value,
        notes: modal.querySelector('#mm-notes').value.trim(),
      });
      if (ok) closeModal();
    });
  });

  document.getElementById('tracker-range-tabs').querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#tracker-range-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentRange = btn.getAttribute('data-range');
      renderCharts();
    });
  });

  function renderAll() {
    renderSummaryCards();
    renderCharts();
    renderHistoryTable();
    refreshIcons();
  }

  renderAll();
}
