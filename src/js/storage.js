// ==========================================================================
// HealthConnect - LocalStorage Persistence & Demo Data Seeding
// ==========================================================================

export const STORAGE_KEYS = {
  USERS: 'hc_users',
  SESSION: 'hc_session',
  REMEMBER_EMAIL: 'hc_remember_email',
  DOCTORS: 'hc_doctors',
  APPOINTMENTS: 'hc_appointments',
  RECORDS: 'hc_records',
  PRESCRIPTIONS: 'hc_prescriptions',
  VITALS: 'hc_vitals',
  NOTIFICATIONS: 'hc_notifications',
  CONSULT_CHAT: 'hc_consult_chat',
  PREFS: 'hc_prefs',
  SIDEBAR_COLLAPSED: 'hc_sidebar_collapsed',
};

function offsetDate(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}

export const DEFAULT_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Sarah Jenkins',
    specialization: 'Cardiologist',
    experience: 14,
    hospital: 'Apollo Heart Institute',
    rating: 4.9,
    reviews: 284,
    fee: 650,
    availability: 'Available Today',
    nextSlot: 'Today, 03:30 PM',
    image: '/images/doctor-4.jpg',
    education: 'MD, DM (Cardiology) - AIIMS',
    languages: ['English', 'Hindi'],
    about: 'Senior interventional and preventive cardiologist specializing in hypertension, lipid management, and telemedicine cardiac follow-ups.',
  },
  {
    id: 'doc-2',
    name: 'Dr. Rajesh Verma',
    specialization: 'General Physician',
    experience: 12,
    hospital: 'CityCare Medical Center',
    rating: 4.8,
    reviews: 412,
    fee: 400,
    availability: 'Available Today',
    nextSlot: 'Today, 04:15 PM',
    image: '/images/doctor-2.jpg',
    education: 'MBBS, MD (Internal Medicine)',
    languages: ['English', 'Hindi', 'Kannada'],
    about: 'Primary care physician focused on acute fever, viral infections, preventive health checkups, and chronic lifestyle conditions.',
  },
  {
    id: 'doc-3',
    name: 'Dr. Elena Vance',
    specialization: 'Dermatologist',
    experience: 10,
    hospital: 'Skin & Aesthetics Clinic',
    rating: 4.9,
    reviews: 196,
    fee: 550,
    availability: 'Available Today',
    nextSlot: 'Today, 05:00 PM',
    image: '/images/doctor-3.jpg',
    education: 'MD (Dermatology, Venereology)',
    languages: ['English'],
    about: 'Board-certified dermatologist treating acne, eczema, allergies, hair loss, and offering high-resolution video skin assessments.',
  },
  {
    id: 'doc-4',
    name: 'Dr. Aris Thorne',
    specialization: 'Neurologist',
    experience: 16,
    hospital: 'Medanta Neuro Sciences',
    rating: 4.9,
    reviews: 175,
    fee: 850,
    availability: 'Tomorrow',
    nextSlot: 'Tomorrow, 10:30 AM',
    image: '/images/doctor-1.jpg',
    education: 'MD, DM (Neurology)',
    languages: ['English', 'Hindi'],
    about: 'Specialist in migraine, sleep disorders, neuropathy, and headache management with structured long-term care plans.',
  },
  {
    id: 'doc-5',
    name: 'Dr. Robert Chen',
    specialization: 'Pediatrician',
    experience: 11,
    hospital: 'Rainbow Children’s Hospital',
    rating: 4.7,
    reviews: 329,
    fee: 450,
    availability: 'Available Today',
    nextSlot: 'Today, 06:00 PM',
    image: '/images/doctor-5.jpg',
    education: 'MBBS, MD (Pediatrics)',
    languages: ['English', 'Mandarin'],
    about: 'Dedicated pediatrician providing child growth monitoring, immunization guidance, and gentle virtual consultations for parents.',
  },
  {
    id: 'doc-6',
    name: 'Dr. Priya Nair',
    specialization: 'Gynecologist',
    experience: 13,
    hospital: 'Cloudnine Wellness Hospital',
    rating: 4.8,
    reviews: 248,
    fee: 600,
    availability: 'Tomorrow',
    nextSlot: 'Tomorrow, 11:15 AM',
    image: '/images/doctor-6.jpg',
    education: 'MBBS, MS (OBG)',
    languages: ['English', 'Malayalam', 'Hindi'],
    about: 'Experienced obstetrician and gynecologist specializing in PCOS care, prenatal guidance, and women’s preventive wellness.',
  },
  {
    id: 'doc-7',
    name: 'Dr. Vikram Mehta',
    specialization: 'Orthopedic',
    experience: 15,
    hospital: 'Fortis Bone & Joint Center',
    rating: 4.6,
    reviews: 154,
    fee: 700,
    availability: 'This Week',
    nextSlot: 'In 2 days, 02:00 PM',
    image: '/images/doctor-7.jpg',
    education: 'MS (Orthopedics), Fellowship in Sports Med',
    languages: ['English', 'Hindi', 'Gujarati'],
    about: 'Sports injury and joint specialist helping patients with back pain, posture ergonomics, and post-injury physiotherapy.',
  },
  {
    id: 'doc-8',
    name: 'Dr. Ananya Rao',
    specialization: 'Psychiatrist',
    experience: 9,
    hospital: 'MindBridge Wellness Clinic',
    rating: 4.9,
    reviews: 210,
    fee: 750,
    availability: 'Available Today',
    nextSlot: 'Today, 07:30 PM',
    image: '/images/doctor-8.jpg',
    education: 'MBBS, MD (Psychiatry)',
    languages: ['English', 'Hindi', 'Telugu'],
    about: 'Compassionate mental health specialist offering confidential video sessions for stress, anxiety, burnout, and sleep hygiene.',
  },
];

const DEFAULT_USERS = [
  {
    id: 'usr-demo-1',
    fullName: 'Aarav Sharma',
    email: 'patient@healthconnect.com',
    password: 'patient123',
    phone: '+91 98765 43210',
    dob: '1999-05-14',
    gender: 'Male',
    bloodGroup: 'O+',
    address: '42 Green Park Avenue, Indiranagar, Bengaluru 560038',
    emergencyContact: 'Priya Sharma (+91 98765 01234)',
    allergies: 'Penicillin, Dust Mites',
    conditions: 'Mild Seasonal Asthma',
    avatar: '/images/patient-avatar.jpg',
    patientCode: '#HC-88219',
    heightCm: 175,
  },
];

function getDefaultAppointments() {
  return [
    {
      id: 'APT-9042',
      userId: 'usr-demo-1',
      doctorId: 'doc-1',
      doctorName: 'Dr. Sarah Jenkins',
      specialization: 'Cardiologist',
      hospital: 'Apollo Heart Institute',
      doctorImage: '/images/doctor-4.jpg',
      date: offsetDate(0),
      time: '02:30 PM',
      type: 'Video Consultation',
      status: 'Upcoming',
      symptoms: 'Occasional mild fatigue and routine blood pressure review',
      notes: 'Vitals synced prior to consultation.',
    },
    {
      id: 'APT-9048',
      userId: 'usr-demo-1',
      doctorId: 'doc-3',
      doctorName: 'Dr. Elena Vance',
      specialization: 'Dermatologist',
      hospital: 'Skin & Aesthetics Clinic',
      doctorImage: '/images/doctor-3.jpg',
      date: offsetDate(3),
      time: '11:00 AM',
      type: 'In-Person Visit',
      status: 'Upcoming',
      symptoms: 'Seasonal skin dryness and mild rash on forearm',
      notes: 'Bring previous topical cream prescription.',
    },
    {
      id: 'APT-8910',
      userId: 'usr-demo-1',
      doctorId: 'doc-2',
      doctorName: 'Dr. Rajesh Verma',
      specialization: 'General Physician',
      hospital: 'CityCare Medical Center',
      doctorImage: '/images/doctor-2.jpg',
      date: offsetDate(-8),
      time: '10:15 AM',
      type: 'Video Consultation',
      status: 'Completed',
      symptoms: 'Mild sore throat and low-grade fever',
      notes: 'Prescribed symptomatic relief and 3-day hydration plan.',
    },
    {
      id: 'APT-8854',
      userId: 'usr-demo-1',
      doctorId: 'doc-5',
      doctorName: 'Dr. Robert Chen',
      specialization: 'Pediatrician',
      hospital: 'Rainbow Children’s Hospital',
      doctorImage: '/images/doctor-5.jpg',
      date: offsetDate(-18),
      time: '04:00 PM',
      type: 'Video Consultation',
      status: 'Cancelled',
      symptoms: 'General wellness consultation',
      notes: 'Rescheduled by patient.',
    },
  ];
}

function getDefaultRecords() {
  return [
    {
      id: 'REC-401',
      userId: 'usr-demo-1',
      title: 'Complete Blood Count (CBC)',
      category: 'Lab Report',
      doctorOrLab: 'Apollo Diagnostics Lab',
      date: offsetDate(-2),
      status: 'Normal',
      summary: 'Hemoglobin 14.6 g/dL, WBC 6,400 /uL, Platelets 245,000 /uL. All values within normal clinical reference ranges.',
      fileName: 'CBC_Report_Aarav.pdf',
      fileSize: '1.2 MB',
    },
    {
      id: 'REC-398',
      userId: 'usr-demo-1',
      title: '12-Lead Resting ECG',
      category: 'Diagnostic Report',
      doctorOrLab: 'Apollo Heart Institute',
      date: offsetDate(-9),
      status: 'Optimal',
      summary: 'Normal sinus rhythm at 72 bpm. No ST-T abnormalities or conduction delays noted.',
      fileName: 'ECG_12Lead_Summary.pdf',
      fileSize: '840 KB',
    },
    {
      id: 'REC-392',
      userId: 'usr-demo-1',
      title: 'Fasting Lipid & Glucose Panel',
      category: 'Lab Report',
      doctorOrLab: 'CityCare Diagnostics',
      date: offsetDate(-25),
      status: 'Normal',
      summary: 'Fasting Glucose 94 mg/dL, Total Cholesterol 172 mg/dL, LDL 96 mg/dL, HDL 52 mg/dL.',
      fileName: 'Lipid_Glucose_Panel.pdf',
      fileSize: '960 KB',
    },
    {
      id: 'REC-380',
      userId: 'usr-demo-1',
      title: 'Annual Chest X-Ray PA View',
      category: 'Uploaded Document',
      doctorOrLab: 'MedScan Imaging Center',
      date: offsetDate(-60),
      status: 'Reviewed',
      summary: 'Clear lung fields, normal cardiothoracic ratio, no acute pulmonary pathology.',
      fileName: 'Chest_XRay_Report.pdf',
      fileSize: '2.1 MB',
    },
  ];
}

function getDefaultPrescriptions() {
  return [
    {
      id: 'RX-7021',
      userId: 'usr-demo-1',
      doctorName: 'Dr. Sarah Jenkins',
      specialization: 'Cardiologist',
      medicine: 'Atorvastatin 10mg',
      dosage: '10 mg (1 Tablet)',
      frequency: 'Once daily at bedtime',
      duration: '30 Days',
      instructions: 'Take after dinner with water. Avoid grapefruit juice.',
      date: offsetDate(-5),
      status: 'Active',
    },
    {
      id: 'RX-7014',
      userId: 'usr-demo-1',
      doctorName: 'Dr. Rajesh Verma',
      specialization: 'General Physician',
      medicine: 'Vitamin D3 60,000 IU',
      dosage: '1 Softgel Capsule',
      frequency: 'Once weekly (Sunday morning)',
      duration: '8 Weeks',
      instructions: 'Take immediately after a healthy breakfast for optimal absorption.',
      date: offsetDate(-8),
      status: 'Active',
    },
    {
      id: 'RX-6990',
      userId: 'usr-demo-1',
      doctorName: 'Dr. Rajesh Verma',
      specialization: 'General Physician',
      medicine: 'Paracetamol 650mg',
      dosage: '650 mg (1 Tablet)',
      frequency: 'SOS (Every 6–8 hrs if fever > 100°F)',
      duration: '5 Days',
      instructions: 'Do not exceed 3 tablets in 24 hours. Take after meals.',
      date: offsetDate(-8),
      status: 'Previous',
    },
    {
      id: 'RX-6942',
      userId: 'usr-demo-1',
      doctorName: 'Dr. Elena Vance',
      specialization: 'Dermatologist',
      medicine: 'Cetaphil Moisturizing Lotion + Hydrocortisone 1%',
      dosage: 'Topical thin layer',
      frequency: 'Twice daily (Morning & Night)',
      duration: '14 Days',
      instructions: 'Apply gentle cleanser before moisturizer; use hydrocortisone only on affected patch.',
      date: offsetDate(-32),
      status: 'Previous',
    },
  ];
}

function getDefaultVitals() {
  return [
    { id: 'VIT-1', date: offsetDate(-24), heartRate: 76, systolic: 122, diastolic: 80, glucose: 98, weight: 69.5, steps: 6400, notes: 'Morning baseline' },
    { id: 'VIT-2', date: offsetDate(-18), heartRate: 74, systolic: 120, diastolic: 78, glucose: 96, weight: 69.2, steps: 7200, notes: 'Evening walk' },
    { id: 'VIT-3', date: offsetDate(-12), heartRate: 73, systolic: 119, diastolic: 78, glucose: 95, weight: 69.0, steps: 8100, notes: 'Fasting reading' },
    { id: 'VIT-4', date: offsetDate(-6), heartRate: 71, systolic: 118, diastolic: 76, glucose: 93, weight: 68.8, steps: 7850, notes: 'Post-yoga' },
    { id: 'VIT-5', date: offsetDate(-4), heartRate: 74, systolic: 120, diastolic: 77, glucose: 96, weight: 68.7, steps: 8600, notes: 'Morning check' },
    { id: 'VIT-6', date: offsetDate(-2), heartRate: 70, systolic: 117, diastolic: 75, glucose: 92, weight: 68.6, steps: 9100, notes: 'Resting average' },
    { id: 'VIT-7', date: offsetDate(0), heartRate: 72, systolic: 118, diastolic: 76, glucose: 94, weight: 68.5, steps: 8420, notes: 'Synced today 8:00 AM' },
  ];
}

function getDefaultNotifications() {
  return [
    {
      id: 'N-1',
      title: 'Upcoming Video Consultation',
      message: 'Dr. Sarah Jenkins is scheduled today at 02:30 PM.',
      time: '15 mins ago',
      unread: true,
      link: '/pages/consultation.html',
    },
    {
      id: 'N-2',
      title: 'Lab Report Ready',
      message: 'Your Complete Blood Count (CBC) report is ready to view.',
      time: '2 hours ago',
      unread: true,
      link: '/pages/medical-records.html',
    },
    {
      id: 'N-3',
      title: 'Prescription Reminder',
      message: 'Remember your daily Atorvastatin 10mg after dinner.',
      time: 'Yesterday',
      unread: false,
      link: '/pages/prescriptions.html',
    },
  ];
}

function getDefaultChat() {
  return [
    {
      id: 'MSG-1',
      sender: 'doctor',
      author: 'Dr. Sarah Jenkins',
      text: 'Hello! I have reviewed your latest CBC and 12-Lead ECG reports. How are you feeling today?',
      time: '02:28 PM',
    },
    {
      id: 'MSG-2',
      sender: 'patient',
      author: 'You',
      text: 'Good afternoon Dr. Jenkins. My resting heart rate has been steady around 72 bpm, just wanted to review my blood pressure trend.',
      time: '02:29 PM',
    },
    {
      id: 'MSG-3',
      sender: 'doctor',
      author: 'Dr. Sarah Jenkins',
      text: 'Your blood pressure of 118/76 mmHg is right in the optimal range. Let us go over your weekly tracker together.',
      time: '02:30 PM',
    },
  ];
}

export function getData(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function setData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function generateId(prefix = 'ID') {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function initDemoData() {
  if (!getData(STORAGE_KEYS.USERS)) setData(STORAGE_KEYS.USERS, DEFAULT_USERS);
  if (!getData(STORAGE_KEYS.DOCTORS)) setData(STORAGE_KEYS.DOCTORS, DEFAULT_DOCTORS);
  if (!getData(STORAGE_KEYS.APPOINTMENTS)) setData(STORAGE_KEYS.APPOINTMENTS, getDefaultAppointments());
  if (!getData(STORAGE_KEYS.RECORDS)) setData(STORAGE_KEYS.RECORDS, getDefaultRecords());
  if (!getData(STORAGE_KEYS.PRESCRIPTIONS)) setData(STORAGE_KEYS.PRESCRIPTIONS, getDefaultPrescriptions());
  if (!getData(STORAGE_KEYS.VITALS)) setData(STORAGE_KEYS.VITALS, getDefaultVitals());
  if (!getData(STORAGE_KEYS.NOTIFICATIONS)) setData(STORAGE_KEYS.NOTIFICATIONS, getDefaultNotifications());
  if (!getData(STORAGE_KEYS.CONSULT_CHAT)) setData(STORAGE_KEYS.CONSULT_CHAT, getDefaultChat());
  if (!getData(STORAGE_KEYS.PREFS)) {
    setData(STORAGE_KEYS.PREFS, {
      emailReminders: true,
      smsAlerts: true,
      labReportAlerts: true,
      healthTips: false,
    });
  }
}

export function getSession() {
  return getData(STORAGE_KEYS.SESSION, null);
}

export function getCurrentUser() {
  initDemoData();
  const session = getSession();
  if (!session) return null;
  const users = getData(STORAGE_KEYS.USERS, []);
  const user = users.find((u) => u.id === session.userId || u.email === session.email);
  return user || null;
}

export function updateCurrentUser(updates) {
  const users = getData(STORAGE_KEYS.USERS, []);
  const session = getSession();
  if (!session) return null;
  const idx = users.findIndex((u) => u.id === session.userId || u.email === session.email);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...updates };
  setData(STORAGE_KEYS.USERS, users);
  setData(STORAGE_KEYS.SESSION, {
    ...session,
    fullName: users[idx].fullName,
    email: users[idx].email,
  });
  return users[idx];
}

export function resolveUrl(path) {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  const prefix = window.location.pathname.includes('/pages/') ? '..' : '.';
  return `${prefix}/${clean}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

// Initialize demo data immediately when module loads
initDemoData();
