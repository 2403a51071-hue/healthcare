// ==========================================================================
// HealthConnect - Online Consultation Interface (Placeholder Video + Chat)
// ==========================================================================

import { STORAGE_KEYS, getData, setData, generateId, formatDate, resolveUrl } from './storage.js';
import {
  initDashboardShell,
  escapeHtml,
  showConfirmModal,
  showToast,
  refreshIcons,
} from './app.js';

const user = initDashboardShell('consultation');

if (user) {
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS, []);
  const params = new URLSearchParams(window.location.search);
  const aptId = params.get('apt');

  const activeApt =
    appointments.find((a) => a.id === aptId) ||
    appointments.find((a) => a.status === 'Upcoming') || {
      id: 'APT-DEMO',
      doctorName: 'Dr. Sarah Jenkins',
      specialization: 'Cardiologist',
      hospital: 'Apollo Heart Institute',
      doctorImage: '/images/doctor-4.jpg',
      date: new Date().toISOString().split('T')[0],
      time: '02:30 PM',
      type: 'Video Consultation',
      symptoms: 'General vitals & wellness review',
    };

  document.getElementById('consult-doctor-label').textContent = `${activeApt.doctorName} • ${activeApt.specialization}`;
  document.getElementById('patient-pip-name').textContent = user.fullName.split(' ')[0];
  document.getElementById('consult-subtitle').textContent = `Appointment ${activeApt.id} • ${formatDate(activeApt.date)} at ${activeApt.time}`;

  document.getElementById('consult-info-card').innerHTML = `
    <div class="flex items-center justify-between flex-wrap gap-3">
      <div class="flex items-center gap-3">
        <img src="${escapeHtml(resolveUrl(activeApt.doctorImage || '/images/doctor-4.jpg'))}" alt="${escapeHtml(activeApt.doctorName)}" style="width:52px;height:52px;border-radius:12px;object-fit:cover;" />
        <div>
          <h3 style="font-size:1.05rem;font-weight:700;">${escapeHtml(activeApt.doctorName)}</h3>
          <p class="text-sm text-primary fw-600">${escapeHtml(activeApt.specialization)} • ${escapeHtml(activeApt.hospital || 'HealthConnect Clinic')}</p>
        </div>
      </div>
      <div class="text-sm text-muted">
        <strong>Symptoms:</strong> ${escapeHtml(activeApt.symptoms || 'Routine checkup')}
      </div>
    </div>
  `;

  // Live Call Timer
  let seconds = 12;
  let callActive = true;
  const timerEl = document.getElementById('call-timer');
  const timerInterval = setInterval(() => {
    if (!callActive) return;
    seconds += 1;
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    timerEl.textContent = `${mins}:${secs}`;
  }, 1000);

  // Mic & Camera Toggle Controls
  let micMuted = false;
  let camOff = false;

  const micBtn = document.getElementById('toggle-mic-btn');
  const camBtn = document.getElementById('toggle-cam-btn');
  const endBtn = document.getElementById('end-call-btn');

  micBtn.addEventListener('click', () => {
    micMuted = !micMuted;
    micBtn.classList.toggle('muted', micMuted);
    micBtn.innerHTML = `<i data-lucide="${micMuted ? 'mic-off' : 'mic'}"></i>`;
    refreshIcons();
    showToast(micMuted ? 'Microphone muted' : 'Microphone unmuted', 'info');
  });

  camBtn.addEventListener('click', () => {
    camOff = !camOff;
    camBtn.classList.toggle('muted', camOff);
    camBtn.innerHTML = `<i data-lucide="${camOff ? 'video-off' : 'video'}"></i>`;
    document.getElementById('patient-pip-img').style.display = camOff ? 'none' : 'block';
    document.getElementById('patient-pip-off').style.display = camOff ? 'flex' : 'none';
    refreshIcons();
    showToast(camOff ? 'Camera turned off' : 'Camera turned on', 'info');
  });

  endBtn.addEventListener('click', () => {
    showConfirmModal({
      title: 'End Online Consultation',
      message: 'Are you sure you want to end this video consultation session?',
      confirmText: 'End Consultation',
      danger: true,
      onConfirm: () => {
        callActive = false;
        clearInterval(timerInterval);
        document.getElementById('consult-status-badge').className = 'badge badge-neutral';
        document.getElementById('consult-status-badge').innerHTML = `<span class="badge-dot"></span>Consultation Ended`;
        document.getElementById('doctor-video-feed').style.filter = 'grayscale(70%) brightness(0.45)';
        showToast('Consultation ended. Returning to dashboard...', 'success');
        setTimeout(() => {
          window.location.href = resolveUrl('/pages/dashboard.html');
        }, 1200);
      },
    });
  });

  // Live Chat Panel
  const chatBox = document.getElementById('chat-messages');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');

  function renderChat() {
    const messages = getData(STORAGE_KEYS.CONSULT_CHAT, []);
    chatBox.innerHTML = messages
      .map(
        (m) => `
        <div class="chat-bubble ${m.sender === 'patient' ? 'patient' : 'doctor'}">
          <div style="font-size:0.72rem;font-weight:700;margin-bottom:2px;opacity:0.8;">${escapeHtml(m.author)}</div>
          <div>${escapeHtml(m.text)}</div>
          <span class="chat-time">${escapeHtml(m.time)}</span>
        </div>
      `
      )
      .join('');
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const messages = getData(STORAGE_KEYS.CONSULT_CHAT, []);
    messages.push({
      id: generateId('MSG'),
      sender: 'patient',
      author: user.fullName,
      text,
      time: nowTime,
    });
    setData(STORAGE_KEYS.CONSULT_CHAT, messages);
    chatInput.value = '';
    renderChat();

    // Simulated doctor acknowledgment
    setTimeout(() => {
      const updated = getData(STORAGE_KEYS.CONSULT_CHAT, []);
      updated.push({
        id: generateId('MSG'),
        sender: 'doctor',
        author: activeApt.doctorName,
        text: 'Thank you for sharing that. I have noted it in your consultation summary and will update your care plan.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      setData(STORAGE_KEYS.CONSULT_CHAT, updated);
      renderChat();
    }, 900);
  });

  renderChat();
  refreshIcons();
}
