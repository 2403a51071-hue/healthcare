# HealthConnect — Smart Healthcare Portal with Online Doctor Consultation

A complete, responsive frontend web application built for a B.Tech college project demonstration using **HTML5**, **CSS3**, **Vanilla JavaScript (ES Modules)**, **Node.js**, **Express.js**, and **Vite**.

> **Disclaimer:** This is a frontend college project demonstration. It uses browser `localStorage` for mock authentication and sample medical data. Do not store real patient data or sensitive personal medical records.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6 Modules)
- **Icons & Charts:** Lucide Icons (CDN), Chart.js (CDN)
- **Build & Dev Tooling:** Vite (`v6`)
- **Server:** Node.js + Express.js (`server.js`)

---

## Demo Login Credentials

Use the pre-seeded demo patient account on `login.html`, or create a brand-new account via `register.html`:

- **Email:** `patient@healthconnect.com`
- **Password:** `patient123`

---

## Installation & How to Run

1. Open a terminal inside the `smart-healthcare-portal/` folder:
   ```bash
   cd smart-healthcare-portal
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server (starts both Express on port `3000` and Vite on port `5173`):
   ```bash
   npm run dev
   ```
4. Open your browser to:
   - **Frontend App (Vite):** `http://localhost:5173`
   - **Express Health API:** `http://localhost:3000/api/health`

### Production Build & Serve via Express
```bash
npm run build
npm start
```
Then open `http://localhost:3000`.

---

## Project Folder Structure

```text
smart-healthcare-portal/
  public/
    images/
      logo.svg
      hero-telehealth.jpg
      patient-avatar.jpg
      consult-doctor.jpg
      consult-patient.jpg
      doctor-1.jpg ... doctor-8.jpg
  src/
    css/
      style.css
      dashboard.css
      responsive.css
    js/
      app.js
      auth.js
      dashboard.js
      doctors.js
      appointments.js
      consultation.js
      records.js
      prescriptions.js
      health-tracker.js
      profile.js
      storage.js
    pages/
      dashboard.html
      doctors.html
      appointments.html
      consultation.html
      medical-records.html
      prescriptions.html
      health-tracker.html
      profile.html
    index.html
    login.html
    register.html
  server.js
  package.json
  vite.config.js
  README.md
```

---

## Implemented Frontend Features

1. **Homepage (`index.html`):** Modern responsive landing page with hero section, doctor search bar, services, featured doctors, workflow steps, trust highlights, patient testimonials, and footer.
2. **Authentication (`login.html`, `register.html`):** Full client-side validation, password visibility toggle, remember me, forgot password modal UI, demo credential auto-fill, LocalStorage session protection on all portal pages, and logout confirmation modal.
3. **Patient Dashboard (`pages/dashboard.html`):** Personalized greeting, upcoming consultation card, 4 vital summary cards, quick actions, interactive Chart.js health activity chart, recent appointments, and recent prescriptions.
4. **Find Doctors (`pages/doctors.html`):** 8 verified mock doctor profiles with live search and filters (specialization, availability, rating, fee), doctor profile modal, and instant appointment booking.
5. **Appointments (`pages/appointments.html`):** Filter tabs (`All`, `Upcoming`, `Completed`, `Cancelled`), appointment details modal, cancellation confirmation, and new appointment booking form saved in LocalStorage.
6. **Online Consultation (`pages/consultation.html`):** Telemedicine consultation UI with placeholder doctor video feed, live call timer, patient PiP camera preview, mic/camera mute toggles, end-call confirmation, and interactive live chat panel.
7. **Medical Records (`pages/medical-records.html`):** Allergies and conditions summary, searchable/filterable lab & diagnostic reports table, upload report modal, view modal, delete confirmation, and downloadable report summaries.
8. **Prescriptions (`pages/prescriptions.html`):** Active and previous prescriptions with dosage/frequency/instructions, detailed Rx modal, downloadable Rx file, and follow-up booking link.
9. **Health Tracker (`pages/health-tracker.html`):** Heart rate, blood pressure, glucose, weight, auto-calculated BMI, daily steps, weekly/monthly Chart.js visualizations, measurement entry form, and vitals history table.
10. **Patient Profile (`pages/profile.html`):** Editable personal & medical profile fields persisted in LocalStorage, change password form, and notification preference toggles.
