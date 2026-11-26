// ==========================================================================
// HealthConnect - Shared UI Utilities, Auth Guard, Sidebar & Topbar Shell
// ==========================================================================

import {
  STORAGE_KEYS,
  getData,
  setData,
  getSession,
  getCurrentUser,
  initDemoData,
  resolveUrl,
} from './storage.js';

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

export function showToast(message, type = 'success') {
  let container = document.getElementById('hc-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'hc-toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const iconMap = {
    success: 'check-circle-2',
    error: 'alert-circle',
    warning: 'alert-triangle',
    info: 'info',
  };

  const colorMap = {
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#2563EB',
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span style="color: ${colorMap[type] || colorMap.info}; display:flex; margin-top:2px;">
      <i data-lucide="${iconMap[type] || 'info'}" style="width:18px;height:18px;"></i>
    </span>
    <div style="flex:1; font-size:0.88rem; color:#1E293B; font-weight:500;">
      ${escapeHtml(message)}
    </div>
    <button type="button" aria-label="Close notification" style="background:none;border:none;color:#94A3B8;cursor:pointer;padding:0;display:flex;">
      <i data-lucide="x" style="width:16px;height:16px;"></i>
    </button>
  `;

  toast.querySelector('button').addEventListener('click', () => toast.remove());
  container.appendChild(toast);
  refreshIcons();

  setTimeout(() => {
    if (toast.isConnected) toast.remove();
  }, 4000);
}

function ensureModalRoot() {
  let backdrop = document.getElementById('hc-modal-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'hc-modal-backdrop';
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="hc-modal-title">
        <div class="modal-header">
          <h3 class="modal-title" id="hc-modal-title"></h3>
          <button type="button" class="btn btn-ghost btn-icon" id="hc-modal-close" aria-label="Close modal">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div class="modal-body" id="hc-modal-body"></div>
        <div class="modal-footer" id="hc-modal-footer"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    backdrop.querySelector('#hc-modal-close').addEventListener('click', closeModal);
  }
  return backdrop;
}

export function showModal({ title, contentHtml, footerHtml = '', size = 'md' }) {
  const backdrop = ensureModalRoot();
  const dialog = backdrop.querySelector('.modal-dialog');
  dialog.className = `modal-dialog ${size === 'lg' ? 'modal-lg' : ''}`;

  backdrop.querySelector('#hc-modal-title').textContent = title;
  backdrop.querySelector('#hc-modal-body').innerHTML = contentHtml;

  const footer = backdrop.querySelector('#hc-modal-footer');
  if (footerHtml) {
    footer.style.display = 'flex';
    footer.innerHTML = footerHtml;
  } else {
    footer.style.display = 'none';
    footer.innerHTML = '';
  }

  backdrop.classList.add('open');
  refreshIcons();
  return backdrop;
}

export function closeModal() {
  const backdrop = document.getElementById('hc-modal-backdrop');
  if (backdrop) backdrop.classList.remove('open');
}

export function showConfirmModal({
  title = 'Confirm Action',
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  danger = false,
  onConfirm,
}) {
  const backdrop = showModal({
    title,
    contentHtml: `<p style="color: var(--text-secondary); line-height: 1.6;">${escapeHtml(message)}</p>`,
    footerHtml: `
      <button type="button" class="btn btn-outline" id="hc-confirm-cancel">${escapeHtml(cancelText)}</button>
      <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="hc-confirm-ok">${escapeHtml(confirmText)}</button>
    `,
  });

  backdrop.querySelector('#hc-confirm-cancel').addEventListener('click', closeModal);
  backdrop.querySelector('#hc-confirm-ok').addEventListener('click', () => {
    closeModal();
    if (typeof onConfirm === 'function') onConfirm();
  });
}

export function requireAuth() {
  initDemoData();
  const session = getSession();
  const user = getCurrentUser();
  if (!session || !user) {
    window.location.href = resolveUrl('/login.html');
    return null;
  }
  return user;
}

export function logoutUser() {
  showConfirmModal({
    title: 'Log Out of HealthConnect',
    message: 'Are you sure you want to end your current session? Your demo medical data remains saved in this browser.',
    confirmText: 'Yes, Logout',
    danger: true,
    onConfirm: () => {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
      window.location.href = resolveUrl('/login.html');
    },
  });
}

const SIDEBAR_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', href: '/pages/dashboard.html' },
  { key: 'doctors', label: 'Find Doctors', icon: 'stethoscope', href: '/pages/doctors.html' },
  { key: 'appointments', label: 'Appointments', icon: 'calendar-check', href: '/pages/appointments.html' },
  { key: 'consultation', label: 'Online Consultation', icon: 'video', href: '/pages/consultation.html' },
  { key: 'records', label: 'Medical Records', icon: 'folder-heart', href: '/pages/medical-records.html' },
  { key: 'prescriptions', label: 'Prescriptions', icon: 'pill', href: '/pages/prescriptions.html' },
  { key: 'health-tracker', label: 'Health Tracker', icon: 'activity', href: '/pages/health-tracker.html' },
  { key: 'profile', label: 'My Profile', icon: 'user-circle', href: '/pages/profile.html' },
];

export function initDashboardShell(activeKey) {
  const user = requireAuth();
  if (!user) return null;

  const layout = document.getElementById('portal-layout');
  const sidebar = document.getElementById('portal-sidebar');
  const topbar = document.getElementById('portal-topbar');
  const backdrop = document.getElementById('sidebar-backdrop');

  if (!layout || !sidebar || !topbar) return user;

  const isCollapsed = getData(STORAGE_KEYS.SIDEBAR_COLLAPSED, false);
  if (isCollapsed && window.innerWidth > 900) {
    layout.classList.add('sidebar-collapsed');
  }

  sidebar.innerHTML = `
    <div class="sidebar-header">
      <a href="${resolveUrl('/index.html')}" class="brand-logo" title="HealthConnect Home">
        <img src="${resolveUrl('/images/logo.svg')}" alt="HealthConnect Logo" />
        <div class="brand-logo-text">
          <span class="brand-logo-name">Health<span>Connect</span></span>
          <span class="brand-logo-tag">Patient Portal</span>
        </div>
      </a>
      <button type="button" class="sidebar-collapse-btn" id="sidebar-collapse-btn" title="Collapse sidebar" aria-label="Collapse sidebar">
        <i data-lucide="panel-left-close" style="width:17px;height:17px;"></i>
      </button>
    </div>

    <nav class="sidebar-nav" aria-label="Patient portal navigation">
      ${SIDEBAR_ITEMS.map((item) => `
        <a href="${resolveUrl(item.href)}" class="sidebar-link ${item.key === activeKey ? 'active' : ''}" title="${item.label}">
          <i data-lucide="${item.icon}"></i>
          <span class="nav-label">${item.label}</span>
        </a>
      `).join('')}
    </nav>

    <div class="sidebar-footer">
      <button type="button" class="sidebar-link danger-link" id="sidebar-logout-btn" title="Logout">
        <i data-lucide="log-out"></i>
        <span class="nav-label">Logout</span>
      </button>
    </div>
  `;

  const notifications = getData(STORAGE_KEYS.NOTIFICATIONS, []);
  const unreadCount = notifications.filter((n) => n.unread).length;

  topbar.innerHTML = `
    <div class="topbar-left">
      <button type="button" class="topbar-menu-btn" id="topbar-menu-btn" aria-label="Toggle menu">
        <i data-lucide="menu" style="width:19px;height:19px;"></i>
      </button>
      <form class="topbar-search" id="topbar-search-form">
        <i data-lucide="search"></i>
        <input type="search" id="topbar-search-input" placeholder="Search doctors, specializations, hospitals..." aria-label="Search doctors" />
      </form>
    </div>

    <div class="topbar-right">
      <a href="${resolveUrl('/pages/appointments.html?book=1')}" class="btn btn-primary btn-sm">
        <i data-lucide="plus"></i>
        <span>Book Appointment</span>
      </a>

      <div class="notif-wrapper">
        <button type="button" class="notif-btn" id="notif-toggle-btn" aria-label="Notifications">
          <i data-lucide="bell" style="width:19px;height:19px;"></i>
          ${unreadCount > 0 ? `<span class="notif-badge" id="notif-count-badge">${unreadCount}</span>` : ''}
        </button>
        <div class="notif-dropdown" id="notif-dropdown">
          <div class="notif-dropdown-header">
            <strong style="font-size:0.9rem;">Notifications</strong>
            <button type="button" class="btn btn-ghost btn-sm" id="mark-all-read-btn" style="padding:0.2rem 0.5rem; font-size:0.78rem;">Mark all read</button>
          </div>
          <div class="notif-list" id="notif-list-items">
            ${renderNotificationsHtml(notifications)}
          </div>
        </div>
      </div>

      <a href="${resolveUrl('/pages/profile.html')}" class="profile-chip" title="My Profile">
        <img src="${escapeHtml(resolveUrl(user.avatar || '/images/patient-avatar.jpg'))}" alt="${escapeHtml(user.fullName)}" id="topbar-avatar-img" />
        <div class="profile-chip-meta">
          <span class="profile-chip-name" id="topbar-user-name">${escapeHtml(user.fullName)}</span>
          <span class="profile-chip-id">${escapeHtml(user.patientCode || '#HC-88219')}</span>
        </div>
      </a>
    </div>
  `;

  // Bind Sidebar Collapse & Mobile Drawer
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  const menuBtn = document.getElementById('topbar-menu-btn');

  collapseBtn?.addEventListener('click', () => {
    layout.classList.toggle('sidebar-collapsed');
    setData(STORAGE_KEYS.SIDEBAR_COLLAPSED, layout.classList.contains('sidebar-collapsed'));
  });

  menuBtn?.addEventListener('click', () => {
    if (window.innerWidth <= 900) {
      layout.classList.toggle('mobile-sidebar-open');
    } else {
      layout.classList.toggle('sidebar-collapsed');
      setData(STORAGE_KEYS.SIDEBAR_COLLAPSED, layout.classList.contains('sidebar-collapsed'));
    }
  });

  backdrop?.addEventListener('click', () => {
    layout.classList.remove('mobile-sidebar-open');
  });

  // Bind Logout
  document.getElementById('sidebar-logout-btn')?.addEventListener('click', logoutUser);

  // Bind Global Search
  document.getElementById('topbar-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('topbar-search-input').value.trim();
    if (q) {
      window.location.href = `${resolveUrl('/pages/doctors.html')}?q=${encodeURIComponent(q)}`;
    } else {
      window.location.href = resolveUrl('/pages/doctors.html');
    }
  });

  // Bind Notification Dropdown
  const notifBtn = document.getElementById('notif-toggle-btn');
  const notifDropdown = document.getElementById('notif-dropdown');
  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown?.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (notifDropdown && !notifDropdown.contains(e.target) && e.target !== notifBtn) {
      notifDropdown.classList.remove('open');
    }
  });

  document.getElementById('mark-all-read-btn')?.addEventListener('click', () => {
    const updated = getData(STORAGE_KEYS.NOTIFICATIONS, []).map((n) => ({ ...n, unread: false }));
    setData(STORAGE_KEYS.NOTIFICATIONS, updated);
    document.getElementById('notif-list-items').innerHTML = renderNotificationsHtml(updated);
    const badge = document.getElementById('notif-count-badge');
    if (badge) badge.remove();
    refreshIcons();
    showToast('All notifications marked as read.', 'info');
  });

  refreshIcons();
  return user;
}

function renderNotificationsHtml(list) {
  if (!list.length) {
    return `<div style="padding:1.5rem; text-align:center; color:var(--text-muted); font-size:0.85rem;">No notifications yet.</div>`;
  }
  return list
    .map(
      (n) => `
      <a href="${escapeHtml(n.link ? resolveUrl(n.link) : '#')}" class="notif-item ${n.unread ? 'unread' : ''}">
        <span style="width:8px;height:8px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${n.unread ? 'var(--primary)' : 'var(--border-strong)'};"></span>
        <div style="min-width:0;">
          <div style="font-size:0.84rem; font-weight:600; color:var(--text);">${escapeHtml(n.title)}</div>
          <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">${escapeHtml(n.message)}</div>
          <div style="font-size:0.72rem; color:var(--text-light); margin-top:4px;">${escapeHtml(n.time)}</div>
        </div>
      </a>
    `
    )
    .join('');
}

// Landing Page Public Initializer
export function initLandingPage() {
  initDemoData();
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const navActions = document.getElementById('landing-nav-actions');

  toggleBtn?.addEventListener('click', () => {
    header?.classList.toggle('mobile-open');
  });

  // Update navbar buttons if already logged in
  const user = getCurrentUser();
  if (user && navActions) {
    navActions.innerHTML = `
      <a href="${resolveUrl('/pages/dashboard.html')}" class="btn btn-primary btn-sm">
        <i data-lucide="layout-dashboard"></i>
        <span>Open Dashboard</span>
      </a>
    `;
  }

  // Render Featured Doctors on Landing Page
  const featuredContainer = document.getElementById('featured-doctors-grid');
  if (featuredContainer) {
    const doctors = getData(STORAGE_KEYS.DOCTORS, []).slice(0, 4);
    featuredContainer.innerHTML = doctors
      .map(
        (doc) => `
        <article class="card card-hover doctor-card-public">
          <div class="doctor-card-top">
            <img src="${escapeHtml(resolveUrl(doc.image))}" alt="${escapeHtml(doc.name)}" class="doctor-avatar" />
            <div style="min-width:0;">
              <h3 style="font-size:1.02rem; font-weight:700; color:#0F172A;">${escapeHtml(doc.name)}</h3>
              <p class="text-sm text-primary fw-600">${escapeHtml(doc.specialization)}</p>
              <p class="text-xs text-muted">${escapeHtml(doc.experience)} yrs exp • ${escapeHtml(doc.hospital)}</p>
            </div>
          </div>
          <div class="flex items-center justify-between text-sm">
            <span class="badge badge-teal"><span class="badge-dot"></span>${escapeHtml(doc.availability)}</span>
            <span class="fw-600" style="color:#0F172A;">★ ${doc.rating} <span class="text-muted text-xs">(${doc.reviews})</span></span>
          </div>
          <div class="doctor-meta-row">
            <span>Consultation Fee: <strong>₹${doc.fee}</strong></span>
            <a href="${resolveUrl('/pages/doctors.html')}?book=${encodeURIComponent(doc.id)}" class="btn btn-soft btn-sm">Book Now</a>
          </div>
        </article>
      `
      )
      .join('');
  }

  // Landing Doctor Search Form
  const searchForm = document.getElementById('landing-search-form');
  searchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('landing-search-query')?.value.trim() || '';
    const spec = document.getElementById('landing-search-spec')?.value || '';
    const avail = document.getElementById('landing-search-avail')?.value || '';
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (spec) params.set('spec', spec);
    if (avail) params.set('avail', avail);
    window.location.href = `${resolveUrl('/pages/doctors.html')}?${params.toString()}`;
  });

  // Specialization quick pills
  document.querySelectorAll('.spec-pill[data-spec]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const spec = pill.getAttribute('data-spec');
      window.location.href = `${resolveUrl('/pages/doctors.html')}?spec=${encodeURIComponent(spec)}`;
    });
  });

  refreshIcons();
}

// Auto-run landing page init if on index.html
if (document.getElementById('landing-page-root')) {
  initLandingPage();
}
