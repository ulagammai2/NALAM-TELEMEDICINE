// client/src/pages/HealthWorkerDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, 
  UserPlus, 
  PhoneCall, 
  Activity, 
  Video, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle, 
  Plus, 
  FileText,
  Search
} from 'lucide-react';

export const HealthWorkerDashboard = () => {
  const { 
    user, 
    lang, 
    setShowPreCheck, 
    setActiveAppointmentForCall, 
    setShowVitalsModal, 
    setShowIVRModal, 
    setSelectedFollowUpId 
  } = useAuth();

  const [helplineRequests, setHelplineRequests] = useState([]);
  const [showRegModal, setShowRegModal] = useState(false);
  
  // Registration Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [symptoms, setSymptoms] = useState('Fever & Bodyache');
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/helpline/requests')
      .then(res => res.json())
      .then(data => setHelplineRequests(data.requests || []))
      .catch(err => console.log(err));
  }, []);

  const handleRegisterType2Patient = (e) => {
    e.preventDefault();
    fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        phone,
        role: 'patient',
        age: Number(age) || 68,
        gender,
        village: 'Omalur Hamlet'
      })
    })
    .then(res => res.json())
    .then(data => {
      setRegisteredSuccess(true);
      setTimeout(() => {
        setRegisteredSuccess(false);
        setShowRegModal(false);
      }, 1500);
    });
  };

  const handleAssistedCallLaunch = () => {
    setActiveAppointmentForCall({
      _id: "apt_201",
      patientId: "pat_001",
      patientName: "M. Murugan (Assisted Hub Visit)",
      doctorId: "doc_001",
      doctorName: "Dr. A. Sundaram, MD",
      isAssistedByHealthWorker: true
    });
    setShowPreCheck(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Hub Hero Header */}
      <div className="bg-gradient-to-r from-teal-900 via-nalam-primary to-nalam-dark text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-100">
            <Building2 className="w-4 h-4 text-teal-200" />
            <span>Type 2 Assisted Telehealth Hub Desk</span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight">
            Omalur Primary Health Center Telehealth Hub
          </h2>
          <p className="text-xs text-emerald-100">
            Assigned Health Worker: <strong>Anitha R. (செவிலியர்)</strong> | Hub Code: <strong>HUB-SALEM-01</strong>
          </p>
        </div>

        {/* Quick Hub Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowRegModal(true)}
            className="bg-white text-nalam-primary hover:bg-emerald-50 font-extrabold px-4 py-2.5 rounded-xl shadow-md text-xs flex items-center gap-2 transition-all hover:scale-105"
          >
            <UserPlus className="w-4 h-4" />
            <span>Register Offline Patient</span>
          </button>

          <button
            onClick={() => setShowVitalsModal(true)}
            className="bg-teal-700 hover:bg-teal-800 text-white font-extrabold px-4 py-2.5 rounded-xl border border-teal-500 shadow-md text-xs flex items-center gap-2 transition-all hover:scale-105"
          >
            <Activity className="w-4 h-4" />
            <span>Record Patient Vitals</span>
          </button>
        </div>
      </div>

      {/* Workflow Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500 block">Today's Hub Walk-ins</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">12 Patients</p>
          <span className="text-[11px] text-emerald-700 font-semibold">Assisted Tele-consultations</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500 block">Pending Helpline Calls/SMS</span>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">2 Requests</p>
          <span className="text-[11px] text-amber-800 font-semibold">Require Hub Callback</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500 block">Scheduled IVR Follow-ups</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">5 Follow-ups</p>
          <span className="text-[11px] text-slate-500">Day 3 & Day 5 Check-ins</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500 block">Medical Equipment Status</span>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">100% Ready</p>
          <span className="text-[11px] text-emerald-800 font-semibold">BP, SpO2, Temp, Glucose</span>
        </div>
      </div>

      {/* Main Workstation 2-Col Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Offline Helpline Request Queue (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-nalam-primary" />
                <span>Helpline & SMS Assistance Queue (Type 2 Patients)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Incoming helpline calls and SMS from non-smartphone rural residents.
              </p>
            </div>

            <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
              Live Queue
            </span>
          </div>

          <div className="space-y-3">
            {helplineRequests.map((req) => (
              <div key={req._id} className="p-4 rounded-xl border border-slate-200 hover:border-emerald-300 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {req.requestChannel}
                    </span>
                    <span className="text-xs text-slate-500 font-bold">{req.phone}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">{req.patientName}</h4>
                  <p className="text-xs text-slate-600">{req.symptomSummary}</p>
                  <p className="text-[11px] text-slate-400">Village: {req.village}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full sm:w-auto">
                  <button
                    onClick={handleAssistedCallLaunch}
                    className="bg-nalam-primary hover:bg-nalam-dark text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Video className="w-4 h-4" />
                    <span>Launch Assisted Call</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Assisted Hub Consultation Launcher & Vitals Quick Pad (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Assisted Video Call launcher card */}
          <div className="bg-gradient-to-br from-emerald-900 to-nalam-dark text-white p-6 rounded-2xl shadow-xl space-y-4 border border-emerald-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-yellow-300" />
              </div>
              <div>
                <h4 className="font-bold text-base">Assisted Video Consultation Bridge</h4>
                <p className="text-xs text-emerald-200">Join consultation alongside patient</p>
              </div>
            </div>

            <p className="text-xs text-emerald-100 leading-relaxed">
              Health Workers assist elderly or non-tech savvy patients during the live video call with qualified doctors, ensuring accurate symptom description and immediate prescription understanding.
            </p>

            <button
              onClick={handleAssistedCallLaunch}
              className="w-full bg-white text-nalam-primary hover:bg-emerald-50 font-extrabold py-3 rounded-xl shadow-lg text-xs flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <Video className="w-4 h-4" />
              <span>Launch Assisted Call for M. Murugan</span>
            </button>
          </div>

          {/* Door-to-Door Follow-up Task List */}
          <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-nalam-primary" />
              <span>Home Visit & Follow-up Task List</span>
            </h4>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>M. Murugan (Omalur)</span>
                  <span className="text-amber-600 font-extrabold">Day 3 Check</span>
                </div>
                <p className="text-slate-500">Paracetamol 3-day course follow-up. Verify fever resolution.</p>
                <button 
                  onClick={() => { setSelectedFollowUpId("fol_401"); setShowIVRModal(true); }}
                  className="text-nalam-primary font-bold hover:underline text-[11px] block pt-1"
                >
                  Trigger Test IVR Call →
                </button>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>K. Lakshmi (Karisalppatti)</span>
                  <span className="text-emerald-700 font-extrabold">Day 15 BP Check</span>
                </div>
                <p className="text-slate-500">Log hypertension vitals & check medication adherence.</p>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Offline Patient Registration Modal */}
      {showRegModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-emerald-100">
            <div className="bg-nalam-primary text-white p-4 flex items-center justify-between">
              <h4 className="font-bold text-sm">Register Offline Patient (Type 2 Hub Patient)</h4>
              <button onClick={() => setShowRegModal(false)} className="text-white">✕</button>
            </div>

            <form onSubmit={handleRegisterType2Patient} className="p-6 space-y-4 text-xs">
              {registeredSuccess && (
                <div className="p-3 bg-emerald-100 text-emerald-800 font-bold rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Patient registered & assigned to Omalur Telehealth Hub!</span>
                </div>
              )}

              <div>
                <label className="font-bold text-slate-600 block mb-1">Patient Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. V. Karuppasamy"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-600 block mb-1">Mobile / Helpline Phone</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="9443322110"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-800"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-600 block mb-1">Age</label>
                  <input 
                    type="number" 
                    required
                    placeholder="72"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-600 block mb-1">Gender</label>
                <select 
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-800"
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-600 block mb-1">Primary Symptoms / Reason for Visit</label>
                <textarea 
                  rows={2}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-800"
                  placeholder="e.g. Joint pain, dizziness"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-nalam-primary hover:bg-nalam-dark text-white font-bold py-3 rounded-xl shadow-md text-xs"
              >
                Register & Book Consultation
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
