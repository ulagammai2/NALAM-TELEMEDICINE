// server/models/Schemas.js
// NALAM (நலம்) Database Schemas for MongoDB / Mongoose

const mongoose = require('mongoose');

// User Schema (Patient, Doctor, Health Worker)
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  role: { 
    type: String, 
    enum: ['patient', 'doctor', 'health_worker'], 
    required: true 
  },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  age: { type: Number },
  village: { type: String, default: 'Salem Rural Hub' },
  district: { type: String, default: 'Salem' },
  state: { type: String, default: 'Tamil Nadu' },
  preferredLanguage: { type: String, default: 'ta' }, // 'ta' for Tamil, 'en' for English
  // Doctor specific fields
  specialty: { type: String },
  hospital: { type: String },
  qualification: { type: String },
  isAvailable: { type: Boolean, default: true },
  rating: { type: Number, default: 4.9 },
  // Health Worker specific fields
  telehealthHubId: { type: String, default: 'HUB-SALEM-01' },
  hubLocation: { type: String, default: 'Primary Health Center, Omalur' },
  createdAt: { type: Date, default: Date.now }
});

// Vitals Schema (Recorded by Health Worker or Patient)
const VitalsSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  healthWorkerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  bloodPressureSystolic: { type: Number, required: true },
  bloodPressureDiastolic: { type: Number, required: true },
  temperature: { type: Number, required: true }, // in Fahrenheit
  pulseRate: { type: Number, required: true }, // bpm
  spo2: { type: Number, required: true }, // %
  weight: { type: Number }, // kg
  bloodGlucose: { type: Number }, // mg/dL
  recordedAt: { type: Date, default: Date.now }
});

// Appointment Schema
const AppointmentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  healthWorkerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // present if assisted
  consultationType: { 
    type: String, 
    enum: ['instant', 'scheduled'], 
    required: true 
  },
  symptomCategory: { type: String, required: true }, // e.g. Fever, Chest Pain, Skin, Diabetes
  specialty: { type: String, required: true },
  hospital: { type: String, default: 'NALAM Telehealth Hub Network' },
  appointmentDate: { type: String }, // YYYY-MM-DD
  appointmentTime: { type: String }, // e.g. "10:30 AM"
  status: { 
    type: String, 
    enum: ['requested', 'confirmed', 'in_progress', 'completed', 'cancelled', 'referred_emergency'], 
    default: 'requested' 
  },
  isAssistedByHealthWorker: { type: Boolean, default: false },
  preCheckStatus: {
    internetSpeed: { type: String, default: 'Good' },
    cameraOk: { type: Boolean, default: true },
    micOk: { type: Boolean, default: true },
    recommendedMode: { type: String, default: 'video' } // video, audio, hub_visit
  },
  createdAt: { type: Date, default: Date.now }
});

// Consultation & Prescription Schema
const PrescriptionSchema = new mongoose.Schema({
  appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment', required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  diagnosis: { type: String, required: true },
  consultationNotes: { type: String },
  medications: [{
    name: { type: String, required: true },
    dosage: { type: String, required: true }, // e.g. "500 mg"
    frequency: { type: String, required: true }, // e.g. "1-0-1 (After Food)"
    durationDays: { type: Number, required: true },
    instructions: { type: String }
  }],
  recommendedTests: [{ type: String }],
  followUpDays: { type: Number, default: 5 }, // 3, 5, 15, 30 days
  followUpDueDate: { type: Date },
  pdfUrl: { type: String },
  issuedAt: { type: Date, default: Date.now }
});

// Follow-up Tracking Schema (Main Innovation)
const FollowUpSchema = new mongoose.Schema({
  prescriptionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Prescription', required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  dueDate: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'ivr_sent', 'recovered', 'symptoms_persist', 'escalated_to_hub'], 
    default: 'pending' 
  },
  ivrCallHistory: [{
    callDate: { type: Date, default: Date.now },
    patientResponse: { type: String }, // "Feeling Better", "Same", "Worse"
    notes: { type: String }
  }],
  healthWorkerNotes: { type: String },
  updatedAt: { type: Date, default: Date.now }
});

// Medical Report Schema
const MedicalReportSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  reportType: { type: String, enum: ['Blood Test', 'X-Ray', 'ECG', 'Ultrasound', 'Prescription', 'Other'] },
  fileUrl: { type: String, required: true },
  uploadedByRole: { type: String, enum: ['patient', 'health_worker', 'doctor'] },
  uploadedAt: { type: Date, default: Date.now }
});

// Offline Helpline / Hub Assistance Schema (Type 2 Patients)
const HelplineRequestSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  phone: { type: String, required: true },
  village: { type: String, default: 'Rural Village' },
  requestChannel: { type: String, enum: ['Helpline Call', 'Helpline SMS', 'Hub Walk-in'], default: 'Helpline Call' },
  symptomSummary: { type: String, required: true },
  assignedHubId: { type: String, default: 'HUB-SALEM-01' },
  status: { type: String, enum: ['pending', 'health_worker_assigned', 'hub_visit_scheduled', 'resolved'], default: 'pending' },
  receivedAt: { type: Date, default: Date.now }
});

module.exports = {
  User: mongoose.model('User', UserSchema),
  Vitals: mongoose.model('Vitals', VitalsSchema),
  Appointment: mongoose.model('Appointment', AppointmentSchema),
  Prescription: mongoose.model('Prescription', PrescriptionSchema),
  FollowUp: mongoose.model('FollowUp', FollowUpSchema),
  MedicalReport: mongoose.model('MedicalReport', MedicalReportSchema),
  HelplineRequest: mongoose.model('HelplineRequest', HelplineRequestSchema)
};
