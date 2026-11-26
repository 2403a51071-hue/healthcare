// ==========================================================================
// HealthConnect - Patient Dashboard Logic
// ==========================================================================

import { STORAGE_KEYS, getData, formatDate, resolveUrl } from './storage.js';
import { initDashboardShell, escapeHtml, refreshIcons } from './app.js';

const user = initDashboardShell('dashboard');

if (user) {
  renderWelcome(user);
  renderVitalCards();
  renderUpcomingHero();
  renderRecentAppointments();
  renderRecentPrescriptions();
  initDashboardChart();
  refreshIcons();
}

function renderWelcome(u) {
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = u.fullName.split(' ')[0];

  document.getElementById('dash-greeting').textContent = `${timeGreeting}, ${u.fullName}!`;

  document.getElementById('dash-patient-pills').innerHTML = `
    <span class="welcome-pill">Patient ID: ${escapeHtml(u.patientCode || '#HC-88219')}</span>
    <span class="welcome-pill">Blood Group: ${escapeHtml(u.bloodGroup || 'O+')}</span>
    <span class="welcome-pill">Allergies: ${escapeHtml(u.allergies || 'None')}</span>
    <span class="welcome-pill">Welcome, ${escapeHtml(firstName)}</span>
  `;
}

function renderVitalCards() {
  const vitals = getData(STORAGE_KEYS.VITALS, []);
  const latest = vitals[vitals.length - 1] || {
    heartRate: 72,
    systolic: 118,
    diastolic: 76,
    weight: 68.5,
    glucose: 94,
  };

  const cards = [
    {
      label: 'Heart Rate',
      value: `${latest.heartRate}`,
      unit: 'bpm',
      badge: latest.heartRate >= 60 && latest.heartRate <= 100 ? 'Normal' : 'Check',
      badgeClass: latest.heartRate >= 60 && latest.heartRate <= 100 ? 'badge-success' : 'badge-warning',
      sub: 'Resting pulse rhythm',
      icon: 'heart-pulse',
      iconBg: 'var(--danger-bg)',
      iconColor: 'var(--danger)',
    },
    {
      label: 'Blood Pressure',
      value: `${latest.systolic}/${latest.diastolic}`,
      unit: 'mmHg',
      badge: latest.systolic <= 125 ? 'Optimal' : 'Elevated',
      badgeClass: latest.systolic <= 125 ? 'badge-teal' : 'badge-warning',
      sub: 'Target < 120/80 mmHg',
      icon: 'gauge',
      iconBg: 'var(--primary-light)',
      iconColor: 'var(--primary)',
    },
    {
      label: 'Weight',
      value: `${latest.weight}`,
      unit: 'kg',
      badge: 'On Track',
      badgeClass: 'badge-primary',
      sub: 'Healthy range',
      icon: 'scale',
      iconBg: 'var(--secondary-light)',
      iconColor: 'var(--secondary-hover)',
    },
    {
      label: 'Blood Sugar',
      value: `${latest.glucose}`,
      unit: 'mg/dL',
      badge: latest.glucose < 105 ? 'Normal' : 'Monitor',
      badgeClass: latest.glucose < 105 ? 'badge-success' : 'badge-warning',
      sub: 'Fasting glucose level',
      icon: 'droplets',
      iconBg: 'var(--warning-bg)',
      iconColor: 'var(--warning)',
    },
  ];

  document.getElementById('dash-vitals-cards').innerHTML = cards
    .map(
      (c) => `
      <article class="card vital-card">
        <div class="vital-top">
          <span class="vital-icon" style="background:${c.iconBg};color:${c.iconColor};">
            <i data-lucide="${c.icon}"></i>
          </span>
          <span class="badge ${c.badgeClass}">${c.badge}</span>
        </div>
        <div>
          <div class="text-xs text-muted fw-600">${c.label}</div>
          <div class="vital-value">${escapeHtml(c.value)} <span class="vital-unit">${c.unit}</span></div>
          <div class="text-xs text-muted mt-2">${c.sub}</div>
        </div>
      </article>
    `
    )
    .join('');
}

function renderUpcomingHero() {
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS, []);
  const upcoming = appointments.find((a) => a.status === 'Upcoming');
  const container = document.getElementById('dash-upcoming-hero');

  if (!upcoming) {
    container.innerHTML = `
      <div class="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 style="font-size:1.1rem;font-weight:700;">No Upcoming Appointments</h2>
          <p class="text-sm text-muted mt-2">Schedule a consultation with one of our verified specialists.</p>
        </div>
        <a href="${resolveUrl('/pages/appointments.html?book=1')}" class="btn btn-primary">Book Appointment</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
      <span class="badge badge-teal"><span class="badge-dot"></span>Upcoming Appointment</span>
      <span class="text-xs fw-600 text-muted">${formatDate(upcoming.date)} • ${escapeHtml(upcoming.time)}</span>
    </div>
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div class="flex items-center gap-3">
        <img src="${escapeHtml(resolveUrl(upcoming.doctorImage || '/images/doctor-1.jpg'))}" alt="${escapeHtml(upcoming.doctorName)}" style="width:62px;height:62px;border-radius:14px;object-fit:cover;border:2px solid var(--primary-light);" />
        <div>
          <h3 style="font-size:1.12rem;font-weight:700;color:#0F172A;">${escapeHtml(upcoming.doctorName)}</h3>
          <p class="text-sm text-primary fw-600">${escapeHtml(upcoming.specialization)} • ${escapeHtml(upcoming.hospital || 'HealthConnect Clinic')}</p>
          <p class="text-xs text-muted mt-2">Type: <strong>${escapeHtml(upcoming.type)}</strong> • ID: ${escapeHtml(upcoming.id)}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <a href="${resolveUrl('/pages/consultation.html')}?apt=${encodeURIComponent(upcoming.id)}" class="btn btn-primary">
          <i data-lucide="video"></i>
          <span>Join Consultation</span>
        </a>
        <a href="${resolveUrl('/pages/appointments.html')}" class="btn btn-outline">Manage</a>
      </div>
    </div>
  `;
}

function renderRecentAppointments() {
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS, []).slice(0, 4);
  const container = document.getElementById('dash-recent-appointments');

  if (!appointments.length) {
    container.innerHTML = `<p class="text-sm text-muted">No appointments recorded yet.</p>`;
    return;
  }

  const badgeMap = {
    Upcoming: 'badge-primary',
    Completed: 'badge-success',
    Cancelled: 'badge-danger',
  };

  container.innerHTML = appointments
    .map(
      (a) => `
      <div class="list-row">
        <div class="flex items-center gap-3" style="min-width:0;">
          <img src="${escapeHtml(resolveUrl(a.doctorImage || '/images/doctor-1.jpg'))}" alt="${escapeHtml(a.doctorName)}" style="width:42px;height:42px;border-radius:10px;object-fit:cover;flex-shrink:0;" />
          <div style="min-width:0;">
            <div class="text-sm fw-700" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(a.doctorName)}</div>
            <div class="text-xs text-muted">${escapeHtml(a.specialization)} • ${formatDate(a.date)} at ${escapeHtml(a.time)}</div>
          </div>
        </div>
        <span class="badge ${badgeMap[a.status] || 'badge-neutral'}">${escapeHtml(a.status)}</span>
      </div>
    `
    )
    .join('');
}

function renderRecentPrescriptions() {
  const prescriptions = getData(STORAGE_KEYS.PRESCRIPTIONS, []).slice(0, 3);
  const container = document.getElementById('dash-recent-prescriptions');

  if (!prescriptions.length) {
    container.innerHTML = `<p class="text-sm text-muted">No prescriptions found.</p>`;
    return;
  }

  container.innerHTML = prescriptions
    .map(
      (rx) => `
      <div class="list-row">
        <div style="min-width:0;">
          <div class="text-sm fw-700">${escapeHtml(rx.medicine)}</div>
          <div class="text-xs text-muted">${escapeHtml(rx.frequency)} • ${escapeHtml(rx.duration)}</div>
          <div class="text-xs text-primary fw-600 mt-2">By ${escapeHtml(rx.doctorName)}</div>
        </div>
        <span class="badge ${rx.status === 'Active' ? 'badge-success' : 'badge-neutral'}">${escapeHtml(rx.status)}</span>
      </div>
    `
    )
    .join('');
}

let chartInstance = null;
function initDashboardChart() {
  const canvas = document.getElementById('dash-health-chart');
  const select = document.getElementById('dash-chart-metric');
  if (!canvas || !window.Chart) return;

  const vitals = getData(STORAGE_KEYS.VITALS, []);
  const labels = vitals.map((v) => formatDate(v.date));

  const metricConfig = {
    heartRate: { label: 'Heart Rate (bpm)', color: '#2563EB', bg: 'rgba(37, 99, 235, 0.12)' },
    systolic: { label: 'Systolic BP (mmHg)', color: '#14B8A6', bg: 'rgba(20, 184, 166, 0.14)' },
    glucose: { label: 'Blood Sugar (mg/dL)', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.14)' },
    weight: { label: 'Weight (kg)', color: '#10B981', bg: 'rgba(16, 185, 129, 0.14)' },
  };

  function draw(metricKey) {
    const cfg = metricConfig[metricKey] || metricConfig.heartRate;
    const dataPoints = vitals.map((v) => Number(v[metricKey]));

    if (chartInstance) chartInstance.destroy();
    chartInstance = new window.Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: cfg.label,
            data: dataPoints,
            borderColor: cfg.color,
            backgroundColor: cfg.bg,
            borderWidth: 2.5,
            fill: true,
            tension: 0.35,
            pointRadius: 4,
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: cfg.color,
            pointBorderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#64748B', font: { size: 11 } },
          },
          y: {
            grid: { color: '#F1F5F9' },
            ticks: { color: '#64748B', font: { size: 11 } },
          },
        },
      },
    });
  }

  draw(select?.value || 'heartRate');
  select?.addEventListener('change', (e) => draw(e.target.value));
}
