// server/routes/api.js
// NALAM (நலம்) Telemedicine Platform API Controller & Mock Database Provider

const express = require('express');
const router = express.Router();

// Mock initial data store (used if MongoDB is offline or for instant out-of-box demo execution)
const mockDb = {
  users: [
    {
      _id: "pat_001",
      name: "M. Murugan (முருகன்)",
      phone: "9876543210",
      role: "patient",
      gender: "Male",
      age: 64,
      village: "Omalur Village",
      district: "Salem",
      state: "Tamil Nadu",
      preferredLanguage: "ta"
    },
    {
      _id: "pat_002",
      name: "K. Lakshmi (லக்ஷ்மி)",
      phone: "9876543211",
      role: "patient",
      gender: "Female",
      age: 58,
      village: "Karisalppatti",
      district: "Salem",
      state: "Tamil Nadu",
      preferredLanguage: "ta"
    },
    {
      _id: "doc_001",
      name: "Dr. A. Sundaram, MD (டாக்டர் சுந்தரம்)",
      phone: "9944001122",
      role: "doctor",
      specialty: "General Physician",
      hospital: "Salem Government Head Hospital",
      qualification: "MD (General Medicine), Madras Medical College",
      isAvailable: true,
      rating: 4.9
    },
    {
      _id: "doc_002",
      name: "Dr. R. Priya, MS (டாக்டர் பிரியா)",
      phone: "9944001123",
      role: "doctor",
      specialty: "Cardiology",
      hospital: "Coimbatore Medical Center",
      qualification: "DM (Cardiology), JIPMER",
      isAvailable: true,
      rating: 4.95
    },
    {
      _id: "doc_003",
      name: "Dr. S. Karthik, MD (டாக்டர் கார்த்திக்)",
      phone: "9944001124",
      role: "doctor",
      specialty: "Dermatology",
      hospital: "Madurai Rajaji Hospital",
      qualification: "MD (Dermatology), Stanley College",
      isAvailable: true,
      rating: 4.85
    },
    {
      _id: "hw_001",
      name: "Anitha R. (அனிதா - செவிலியர்)",
      phone: "9123456789",
      role: "health_worker",
      telehealthHubId: "HUB-SALEM-01",
      hubLocation: "Omalur Primary Health Center",
      village: "Omalur Sector"
    }
  ],
  vitals: [
    {
      _id: "vit_101",
      patientId: "pat_001",
      patientName: "M. Murugan",
      healthWorkerId: "hw_001",
      bloodPressureSystolic: 138,
      bloodPressureDiastolic: 88,
      temperature: 100.4,
      pulseRate: 84,
      spo2: 97,
      weight: 68,
      bloodGlucose: 142,
      recordedAt: new Date(Date.now() - 3600000 * 4).toISOString()
    }
  ],
  appointments: [
    {
      _id: "apt_201",
      patientId: "pat_001",
      patientName: "M. Murugan",
      doctorId: "doc_001",
      doctorName: "Dr. A. Sundaram, MD",
      healthWorkerId: "hw_001",
      healthWorkerName: "Anitha R.",
      consultationType: "instant",
      symptomCategory: "Fever",
      specialty: "General Physician",
      hospital: "Salem Government Head Hospital",
      appointmentDate: new Date().toISOString().split('T')[0],
      appointmentTime: "10:30 AM",
      status: "confirmed",
      isAssistedByHealthWorker: true,
      preCheckStatus: { internetSpeed: "High (18 Mbps)", cameraOk: true, micOk: true, recommendedMode: "video" },
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
    }
  ],
  prescriptions: [
    {
      _id: "rx_301",
      appointmentId: "apt_201",
      patientId: "pat_001",
      patientName: "M. Murugan",
      doctorId: "doc_001",
      doctorName: "Dr. A. Sundaram, MD",
      diagnosis: "Acute Viral Pyrexia with Mild Dehydration",
      consultationNotes: "Patient presenting with high fever for 2 days. Rest, plenty of fluids, and oral paracetamol prescribed. Recheck after 3 days.",
      medications: [
        { name: "Paracetamol 650mg", dosage: "1 Tablet", frequency: "1-0-1 (After Food)", durationDays: 3, instructions: "Take with warm water if temp > 99°F" },
        { name: "ORS Hydration Powder", dosage: "1 Sachet in 1L Water", frequency: "Sip throughout day", durationDays: 3, instructions: "Finished within 24 hrs of mixing" },
        { name: "Vitamin C 500mg", dosage: "1 Tablet", frequency: "0-1-0 (After Lunch)", durationDays: 5, instructions: "Chewable tablet" }
      ],
      recommendedTests: ["Complete Blood Count (CBC) if fever persists beyond Day 3"],
      followUpDays: 3,
      followUpDueDate: new Date(Date.now() + 86400000 * 3).toISOString(),
      issuedAt: new Date(Date.now() - 3600000 * 24).toISOString()
    }
  ],
  followUps: [
    {
      _id: "fol_401",
      prescriptionId: "rx_301",
      patientId: "pat_001",
      patientName: "M. Murugan",
      doctorId: "doc_001",
      dueDate: new Date(Date.now() + 86400000 * 3).toISOString(),
      status: "pending", // pending, ivr_sent, recovered, symptoms_persist, escalated_to_hub
      ivrCallHistory: [
        { callDate: new Date().toISOString(), patientResponse: "Scheduled for Day 3 Call", notes: "Automated IVR call scheduled" }
      ],
      updatedAt: new Date().toISOString()
    }
  ],
  reports: [
    {
      _id: "rep_501",
      patientId: "pat_001",
      title: "Full Blood Count & Dengue NS1 Antigen",
      reportType: "Blood Test",
      fileUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80",
      uploadedByRole: "health_worker",
      uploadedAt: new Date(Date.now() - 86400000 * 2).toISOString()
    }
  ],
  helplineRequests: [
    {
      _id: "hlp_601",
      patientName: "V. Karuppasamy (கருப்பசாமி - 72 yrs)",
      phone: "9443322110",
      village: "Karisalppatti Rural Hamlet",
      requestChannel: "Helpline Call",
      symptomSummary: "Elderly patient calling with severe joint swelling & dizziness. Does not possess smartphone.",
      assignedHubId: "HUB-SALEM-01",
      status: "pending",
      receivedAt: new Date(Date.now() - 3600000 * 3).toISOString()
    },
    {
      _id: "hlp_602",
      patientName: "S. Valli (வள்ளி - 52 yrs)",
      phone: "9443322111",
      village: "Omalur East",
      requestChannel: "Helpline SMS",
      symptomSummary: "SMS received: 'Need BP checkup and prescription renewal for diabetes.'",
      assignedHubId: "HUB-SALEM-01",
      status: "health_worker_assigned",
      receivedAt: new Date(Date.now() - 3600000 * 5).toISOString()
    }
  ],
  hospitals: [
    {
      _id: "hosp_01",
      name: "Government Mohan Kumaramangalam Medical College & Hospital (Salem GH)",
      district: "Salem",
      type: "Apex Government Hospital",
      distanceKm: "8.5 km",
      icubeds: 24,
      emergencyContact: "0427-2416101 / 108",
      ambulanceService: "108 Emergency Rural Express",
      address: "Steel Plant Road, Salem, Tamil Nadu 636030"
    },
    {
      _id: "hosp_02",
      name: "JIPMER Regional Telemedicine Center & Emergency Hub",
      district: "Puducherry / Regional",
      type: "Central Govt Institute of National Importance",
      distanceKm: "Regional Tele-ICU Bridge",
      icubeds: 60,
      emergencyContact: "0413-2296000 / 108",
      ambulanceService: "Advanced Life Support (ALS) Van",
      address: "Gorimedu, Puducherry 605006"
    },
    {
      _id: "hosp_03",
      name: "Coimbatore Government Medical College Hospital",
      district: "Coimbatore",
      type: "Super Specialty Tertiary Center",
      distanceKm: "140 km",
      icubeds: 45,
      emergencyContact: "0422-2301393",
      ambulanceService: "Trauma Care Mobile Ambulance",
      address: "Trichy Rd, Coimbatore, Tamil Nadu 641018"
    }
  ]
};

// ----------------------------------------------------
// AUTH API
// ----------------------------------------------------
router.post('/auth/send-otp', (req, res) => {
  const { phone, role } = req.body;
  if (!phone) return res.status(400).json({ success: false, message: "Phone number required" });
  // Simulating instant OTP generation
  return res.json({ 
    success: true, 
    otp: "123456", 
    message: "OTP sent successfully to +91 " + phone + " (Demo OTP: 123456)" 
  });
});

router.post('/auth/login', (req, res) => {
  const { phone, otp, role } = req.body;
  if (otp !== "123456" && otp !== "000000") {
    return res.status(400).json({ success: false, message: "Invalid OTP code. Please enter 123456" });
  }

  let user = mockDb.users.find(u => u.phone === phone);
  if (!user) {
    // Auto-create demo user for smooth testing
    user = {
      _id: "user_" + Date.now(),
      name: role === 'doctor' ? "Dr. Registered User" : role === 'health_worker' ? "Health Worker User" : "Patient User",
      phone: phone,
      role: role || "patient",
      village: "Salem Rural Hub",
      district: "Salem",
      preferredLanguage: "ta"
    };
    mockDb.users.push(user);
  }

  return res.json({
    success: true,
    token: "mock-jwt-token-" + user._id,
    user: user
  });
});

router.post('/auth/register', (req, res) => {
  const { name, phone, role, age, gender, village } = req.body;
  let existing = mockDb.users.find(u => u.phone === phone);
  if (existing) {
    return res.json({ success: true, user: existing, message: "User already exists. Logged in!" });
  }
  const newUser = {
    _id: "user_" + Date.now(),
    name: name || "New NALAM Member",
    phone,
    role: role || "patient",
    age: age || 45,
    gender: gender || "Male",
    village: village || "Salem District",
    state: "Tamil Nadu",
    preferredLanguage: "ta"
  };
  mockDb.users.push(newUser);
  return res.json({ success: true, user: newUser, token: "mock-jwt-token-" + newUser._id });
});

// Get User Profile
router.get('/users/profile/:id', (req, res) => {
  const user = mockDb.users.find(u => u._id === req.params.id);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  res.json({ success: true, user });
});

// ----------------------------------------------------
// DOCTOR SPECIALTY & RECOMENDER API
// ----------------------------------------------------
router.get('/doctors', (req, res) => {
  const { specialty, symptom } = req.query;
  let list = mockDb.users.filter(u => u.role === 'doctor');
  if (specialty) {
    list = list.filter(d => d.specialty.toLowerCase().includes(specialty.toLowerCase()));
  }
  res.json({ success: true, doctors: list });
});

router.get('/doctors/recommend', (req, res) => {
  const { symptom } = req.query;
  // Symptom to Specialty Mapping Rule Engine
  let specialtyMap = {
    "Fever": "General Physician",
    "Cold": "General Physician",
    "Headache": "General Physician",
    "Chest Pain": "Cardiology",
    "Skin Problem": "Dermatology",
    "Diabetes": "General Physician",
    "Pregnancy": "Gynecology & Obstetrics",
    "Child Care": "Pediatrics",
    "General Consultation": "General Physician"
  };

  const recommendedSpecialty = specialtyMap[symptom] || "General Physician";
  const availableDoctors = mockDb.users.filter(u => u.role === 'doctor');

  res.json({
    success: true,
    symptom,
    recommendedSpecialty,
    doctors: availableDoctors
  });
});

// ----------------------------------------------------
// APPOINTMENT API
// ----------------------------------------------------
router.get('/appointments', (req, res) => {
  const { role, userId } = req.query;
  let list = mockDb.appointments;
  if (role === 'patient') {
    list = list.filter(a => a.patientId === userId);
  } else if (role === 'doctor') {
    list = list.filter(a => a.doctorId === userId);
  } else if (role === 'health_worker') {
    // health worker views all hub appointments
  }
  res.json({ success: true, appointments: list });
});

router.post('/appointments/book', (req, res) => {
  const { patientId, doctorId, symptomCategory, specialty, consultationType, appointmentDate, appointmentTime, isAssistedByHealthWorker, healthWorkerId } = req.body;
  
  const patient = mockDb.users.find(u => u._id === patientId) || mockDb.users[0];
  const doctor = mockDb.users.find(u => u._id === doctorId) || mockDb.users[2];

  const newApt = {
    _id: "apt_" + Date.now(),
    patientId: patient._id,
    patientName: patient.name,
    doctorId: doctor._id,
    doctorName: doctor.name,
    healthWorkerId: healthWorkerId || (isAssistedByHealthWorker ? "hw_001" : null),
    consultationType: consultationType || "instant",
    symptomCategory: symptomCategory || "General Consultation",
    specialty: specialty || "General Physician",
    hospital: doctor.hospital || "Salem Head Hospital",
    appointmentDate: appointmentDate || new Date().toISOString().split('T')[0],
    appointmentTime: appointmentTime || "Immediate Instant Call",
    status: "confirmed",
    isAssistedByHealthWorker: !!isAssistedByHealthWorker,
    preCheckStatus: { internetSpeed: "High (20 Mbps)", cameraOk: true, micOk: true, recommendedMode: "video" },
    createdAt: new Date().toISOString()
  };

  mockDb.appointments.unshift(newApt);
  res.json({ success: true, appointment: newApt, message: "Appointment booked successfully!" });
});

router.patch('/appointments/:id/status', (req, res) => {
  const { status } = req.body;
  const apt = mockDb.appointments.find(a => a._id === req.params.id);
  if (apt) {
    apt.status = status;
    return res.json({ success: true, appointment: apt });
  }
  res.status(404).json({ success: false, message: "Appointment not found" });
});

// ----------------------------------------------------
// VITALS API (Health Worker Assistance)
// ----------------------------------------------------
router.get('/vitals/patient/:patientId', (req, res) => {
  const list = mockDb.vitals.filter(v => v.patientId === req.params.patientId);
  res.json({ success: true, vitals: list });
});

router.post('/vitals/record', (req, res) => {
  const { patientId, healthWorkerId, bloodPressureSystolic, bloodPressureDiastolic, temperature, pulseRate, spo2, weight, bloodGlucose } = req.body;
  
  const patient = mockDb.users.find(u => u._id === patientId) || mockDb.users[0];

  const newVital = {
    _id: "vit_" + Date.now(),
    patientId: patient._id,
    patientName: patient.name,
    healthWorkerId: healthWorkerId || "hw_001",
    bloodPressureSystolic: Number(bloodPressureSystolic) || 120,
    bloodPressureDiastolic: Number(bloodPressureDiastolic) || 80,
    temperature: Number(temperature) || 98.6,
    pulseRate: Number(pulseRate) || 72,
    spo2: Number(spo2) || 98,
    weight: Number(weight) || 65,
    bloodGlucose: Number(bloodGlucose) || 110,
    recordedAt: new Date().toISOString()
  };

  mockDb.vitals.unshift(newVital);
  res.json({ success: true, vitals: newVital, message: "Vitals recorded & synced to patient EHR!" });
});

// ----------------------------------------------------
// PRESCRIPTION & CONSULTATION NOTES API
// ----------------------------------------------------
router.get('/prescriptions', (req, res) => {
  const { patientId } = req.query;
  let list = mockDb.prescriptions;
  if (patientId) {
    list = list.filter(p => p.patientId === patientId);
  }
  res.json({ success: true, prescriptions: list });
});

router.post('/prescriptions/create', (req, res) => {
  const { appointmentId, patientId, doctorId, diagnosis, consultationNotes, medications, recommendedTests, followUpDays } = req.body;

  const patient = mockDb.users.find(u => u._id === patientId) || mockDb.users[0];
  const doctor = mockDb.users.find(u => u._id === doctorId) || mockDb.users[2];

  const days = Number(followUpDays) || 5;
  const followUpDueDate = new Date(Date.now() + 86400000 * days);

  const newRx = {
    _id: "rx_" + Date.now(),
    appointmentId: appointmentId || "apt_201",
    patientId: patient._id,
    patientName: patient.name,
    doctorId: doctor._id,
    doctorName: doctor.name,
    diagnosis: diagnosis || "General Pyrexia",
    consultationNotes: consultationNotes || "Take rest and complete medication course.",
    medications: medications || [],
    recommendedTests: recommendedTests || [],
    followUpDays: days,
    followUpDueDate: followUpDueDate.toISOString(),
    issuedAt: new Date().toISOString()
  };

  mockDb.prescriptions.unshift(newRx);

  // Auto-schedule FollowUp Entry (Main Innovation)
  const newFollowUp = {
    _id: "fol_" + Date.now(),
    prescriptionId: newRx._id,
    patientId: patient._id,
    patientName: patient.name,
    doctorId: doctor._id,
    dueDate: followUpDueDate.toISOString(),
    status: "pending",
    ivrCallHistory: [
      { callDate: new Date().toISOString(), patientResponse: `Follow-up set for ${days} days`, notes: `Automated call scheduled for ${followUpDueDate.toLocaleDateString()}` }
    ],
    updatedAt: new Date().toISOString()
  };
  mockDb.followUps.unshift(newFollowUp);

  // Mark appointment as completed
  const apt = mockDb.appointments.find(a => a._id === appointmentId);
  if (apt) apt.status = 'completed';

  res.json({ 
    success: true, 
    prescription: newRx, 
    followUp: newFollowUp, 
    message: `Prescription issued & ${days}-day automated IVR follow-up scheduled!` 
  });
});

// ----------------------------------------------------
// FOLLOW-UP & IVR CALL SIMULATOR API (MAIN INNOVATION)
// ----------------------------------------------------
router.get('/followups', (req, res) => {
  const { patientId } = req.query;
  let list = mockDb.followUps;
  if (patientId) {
    list = list.filter(f => f.patientId === patientId);
  }
  res.json({ success: true, followUps: list });
});

router.post('/followups/simulate-ivr', (req, res) => {
  const { followUpId, patientResponse, notes } = req.body;
  const item = mockDb.followUps.find(f => f._id === followUpId) || mockDb.followUps[0];
  
  if (item) {
    let newStatus = 'pending';
    if (patientResponse === 'recovered' || patientResponse === 'Feeling Better') {
      newStatus = 'recovered';
    } else if (patientResponse === 'symptoms_persist' || patientResponse === 'Same' || patientResponse === 'Worse') {
      newStatus = 'symptoms_persist';
    }

    item.status = newStatus;
    item.ivrCallHistory.unshift({
      callDate: new Date().toISOString(),
      patientResponse: patientResponse || "Feeling Better",
      notes: notes || "IVR Voice call response logged."
    });
    item.updatedAt = new Date().toISOString();

    return res.json({
      success: true,
      followUp: item,
      message: newStatus === 'recovered' 
        ? "Patient reported recovery! Case closed successfully." 
        : "Patient reported continued symptoms. Alert sent to Health Worker for re-consultation!"
    });
  }

  res.status(404).json({ success: false, message: "FollowUp record not found" });
});

// ----------------------------------------------------
// HELPLINE & HEALTH WORKER ASSISTED QUEUE API (Type 2 Patients)
// ----------------------------------------------------
router.get('/helpline/requests', (req, res) => {
  res.json({ success: true, requests: mockDb.helplineRequests });
});

router.post('/helpline/create-request', (req, res) => {
  const { patientName, phone, village, requestChannel, symptomSummary } = req.body;
  const newReq = {
    _id: "hlp_" + Date.now(),
    patientName: patientName || "Rural Resident",
    phone: phone || "9000000000",
    village: village || "Rural Village, Salem",
    requestChannel: requestChannel || "Helpline Call",
    symptomSummary: symptomSummary || "Requires doctor consultation",
    assignedHubId: "HUB-SALEM-01",
    status: "pending",
    receivedAt: new Date().toISOString()
  };
  mockDb.helplineRequests.unshift(newReq);
  res.json({ success: true, request: newReq, message: "Helpline request received at Telehealth Hub!" });
});

// ----------------------------------------------------
// EMERGENCY REFERRAL API
// ----------------------------------------------------
router.get('/emergency/hospitals', (req, res) => {
  res.json({ success: true, hospitals: mockDb.hospitals });
});

router.post('/emergency/refer', (req, res) => {
  const { appointmentId, patientId, hospitalId, emergencyReason } = req.body;
  const apt = mockDb.appointments.find(a => a._id === appointmentId);
  if (apt) {
    apt.status = 'referred_emergency';
  }
  res.json({
    success: true,
    message: "Emergency Referral Alert Broadcasted to Hospital Network & 108 Ambulance Dispatch!",
    referralDetails: {
      referralId: "EMG-" + Math.floor(100000 + Math.random() * 900000),
      hospitalId,
      emergencyReason: emergencyReason || "Acute Respiratory / Cardiac Distress",
      timestamp: new Date().toISOString()
    }
  });
});

module.exports = router;
