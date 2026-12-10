# NALAM (நலம்) - Smart Assisted Telemedicine Platform

> **Vision**: Bridge the rural healthcare gap in India through a **Health Worker Assisted Telemedicine System**, serving both smartphone-equipped patients and digitally illiterate/elderly rural patients without smartphones.

---

## 🌟 Key Innovations

1. **Dual Patient Model Support**:
   - **Type 1 (Smartphone Users)**: Direct OTP registration, instant symptom-based doctor recommendation, hardware pre-consultation check, video studio, EHR, digital prescriptions, and PDF downloads.
   - **Type 2 (Hub Assisted / Non-Smartphone Users)**: Telehealth Hub registration, helpline `1800-425-NALAM` call & SMS queue, health worker vitals logger (BP, Temp, SpO2, Heart Rate, Weight, Glucose), and assisted video consultation bridge.
2. **Automated Continuous Follow-up System (Main Innovation)**:
   - Automated IVR voice call & SMS check-in simulator based on prescribed treatment duration (3, 5, 15, 30 days).
   - Auto-resolves recovered cases or dispatches alerts to Health Workers for symptoms that persist.
3. **Pre-Consultation Diagnostics Studio**:
   - Automated WebRTC network speed, camera, and microphone test with intelligent fallback advice (Audio consultation, Reschedule, or Visit Telehealth Hub).
4. **1-Click Emergency Referral Matrix**:
   - Immediate critical escalation to apex tertiary hospitals (Salem GH, JIPMER, Madurai GRH) with 108 Rural Express Ambulance dispatch.
5. **Bilingual Accessibility**:
   - Seamless English & Tamil (தமிழ்) UI toggle, high-contrast accessible layout (`#2E8B57` Emerald Green & `#4DB6AC` Teal), large touch targets.

---

## 🛠️ Project Structure

```
nalam_telemedicine/
├── client/                     # Vite + React + Tailwind CSS Frontend
│   ├── src/
│   │   ├── components/         # PreConsultationCheck, VideoConsultationRoom, IVRCallSimulator, VitalsLogger, EmergencyReferral
│   │   ├── context/            # AuthContext (Role Switcher & Tamil/English Dictionary)
│   │   ├── pages/              # PatientDashboard, DoctorDashboard, HealthWorkerDashboard
│   │   ├── App.jsx             # Main router
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js      # Brand colors (#2E8B57, #4DB6AC)
│
├── server/                     # Node.js + Express Backend
│   ├── models/
│   │   └── Schemas.js          # MongoDB Mongoose Schemas
│   ├── routes/
│   │   └── api.js              # REST APIs & In-Memory Fallback Engine
│   ├── package.json
│   └── server.js
└── README.md
```

---

## 🚀 Quick Start Instructions

### 1. Start Backend Server
```bash
cd server
npm install
npm run dev
# Server will run on http://localhost:5000
```

### 2. Start Frontend Client
```bash
cd client
npm install
npm run dev
# Frontend will run on http://localhost:3000
```

---

## 🌐 Production Deployment Guide

- **Frontend Deployment**: Deploy `client` folder to **Vercel** or **Netlify** using `npm run build`.
- **Backend Deployment**: Deploy `server` folder to **Render** or **Railway**.
- **Database**: Connect to **MongoDB Atlas** by supplying `MONGODB_URI` environment variable.
