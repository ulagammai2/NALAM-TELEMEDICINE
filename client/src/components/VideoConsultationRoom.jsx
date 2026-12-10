// client/src/components/VideoConsultationRoom.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Video, 
  Mic, 
  MicOff, 
  VideoOff, 
  PhoneOff, 
  FileText, 
  Pill, 
  Activity, 
  ShieldAlert, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  User, 
  Building2, 
  Download, 
  MessageSquare,
  Sparkles
} from 'lucide-react';

export const VideoConsultationRoom = () => {
  const { 
    showVideoRoom, 
    setShowVideoRoom, 
    activeAppointmentForCall, 
    activeRole, 
    lang, 
    setShowEmergencyModal 
  } = useAuth();

  const [micMuted, setMicMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [activeTab, setActiveTab] = useState('prescription'); // 'prescription', 'history', 'vitals'
  
  // Prescription Form State (For Doctor Role)
  const [diagnosis, setDiagnosis] = useState("Acute Viral Fever & Upper Respiratory Track Infection");
  const [consultationNotes, setConsultationNotes] = useState("Patient presenting with 2 days of fever, mild cough and body ache. Hydration advised.");
  const [medications, setMedications] = useState([
    { name: "Paracetamol 650mg", dosage: "1 Tablet", frequency: "1-0-1 (After Food)", durationDays: 3, instructions: "Take if temp > 99°F" },
    { name: "ORS Hydration Powder", dosage: "1 Sachet", frequency: "Sip throughout day", durationDays: 3, instructions: "Mix in 1L clean water" }
  ]);
  const [recommendedTests, setRecommendedTests] = useState(["Complete Blood Count (CBC)"]);
  const [newTestInput, setNewTestInput] = useState("");
  const [followUpDays, setFollowUpDays] = useState(3);
  const [rxSaved, setRxSaved] = useState(false);

  if (!showVideoRoom) return null;

  const handleAddMedication = () => {
    setMedications([...medications, { name: "", dosage: "1 Tablet", frequency: "1-0-1", durationDays: 3, instructions: "After Food" }]);
  };

  const handleRemoveMedication = (index) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const handleMedChange = (index, field, value) => {
    const updated = [...medications];
    updated[index][field] = value;
    setMedications(updated);
  };

  const handleAddTest = () => {
    if (newTestInput.trim()) {
      setRecommendedTests([...recommendedTests, newTestInput.trim()]);
      setNewTestInput("");
    }
  };

  const handleIssuePrescription = () => {
    setRxSaved(true);
    // Send API request
    fetch('/api/prescriptions/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        appointmentId: activeAppointmentForCall?._id || "apt_201",
        patientId: activeAppointmentForCall?.patientId || "pat_001",
        doctorId: activeAppointmentForCall?.doctorId || "doc_001",
        diagnosis,
        consultationNotes,
        medications,
        recommendedTests,
        followUpDays
      })
    }).catch(err => console.log(err));

    setTimeout(() => {
      setRxSaved(false);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col overflow-hidden">
      
      {/* Top Consultation Room Header */}
      <div className="h-16 bg-slate-900 border-b border-slate-800 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
          <div>
            <h2 className="font-bold text-sm flex items-center gap-2">
              <span>NALAM Assisted Tele-Consultation Studio</span>
              <span className="bg-emerald-900/80 text-emerald-300 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                Encrypted WebRTC HD
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Patient: <strong className="text-white">M. Murugan (64y, Male)</strong> | Doctor: <strong className="text-white">Dr. A. Sundaram, MD</strong>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowEmergencyModal(true)}
            className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 animate-pulse shadow-md"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>1-Click Emergency Referral</span>
          </button>

          <button
            onClick={() => setShowVideoRoom(false)}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-3 py-1.5 rounded-lg border border-slate-700"
          >
            Leave Room
          </button>
        </div>
      </div>

      {/* Main Studio Viewport split */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
        
        {/* Left Side: Video Canvas & Call Controls (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-950 p-4 flex flex-col justify-between relative border-r border-slate-800">
          
          {/* Main Video Viewport */}
          <div className="relative flex-1 bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center">
            
            {/* Simulated Remote Feed (Doctor or Patient) */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950/40 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-24 h-24 rounded-full bg-emerald-800/50 border-2 border-emerald-400 flex items-center justify-center text-4xl mb-4 shadow-xl shadow-emerald-950">
                {activeRole === 'doctor' ? '👴' : '👨‍⚕️'}
              </div>
              <h3 className="text-lg font-bold text-white">
                {activeRole === 'doctor' ? 'M. Murugan (Patient - Assisted at Hub)' : 'Dr. A. Sundaram, MD (Senior Physician)'}
              </h3>
              <p className="text-xs text-emerald-300 font-medium flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Live 720p HD Stream (Audio & Video Synchronized)
              </p>
            </div>

            {/* PIP Self Feed Overlay */}
            <div className="absolute bottom-4 right-4 w-40 h-28 bg-slate-950 rounded-xl overflow-hidden border-2 border-slate-700 shadow-2xl flex items-center justify-center">
              <div className="text-center p-2">
                <div className="text-2xl mb-1">{activeRole === 'doctor' ? '👨‍⚕️' : '👴'}</div>
                <p className="text-[10px] text-slate-400 font-semibold">You ({activeRole})</p>
              </div>
            </div>

            {/* Floating Assisted Banner */}
            <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-xs flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Assisted by Health Worker: <strong>Anitha R. (PHC Omalur Hub)</strong></span>
            </div>

          </div>

          {/* Bottom Floating Control Bar */}
          <div className="mt-4 flex items-center justify-center gap-4 py-2 bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-800 px-6 max-w-md mx-auto">
            <button
              onClick={() => setMicMuted(!micMuted)}
              className={`p-3 rounded-full transition-all ${
                micMuted ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
              title="Toggle Microphone"
            >
              {micMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setVideoOff(!videoOff)}
              className={`p-3 rounded-full transition-all ${
                videoOff ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
              title="Toggle Camera"
            >
              {videoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setShowVideoRoom(false)}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold text-xs flex items-center gap-2 transition-all hover:scale-105"
            >
              <PhoneOff className="w-4 h-4" />
              <span>End Consultation</span>
            </button>
          </div>

        </div>

        {/* Right Side: EHR Workspace, Prescription & Follow-up Scheduler (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900 flex flex-col h-full border-l border-slate-800">
          
          {/* Tab Navigation */}
          <div className="flex border-b border-slate-800 bg-slate-950/50 p-2 gap-1">
            <button
              onClick={() => setActiveTab('prescription')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'prescription' ? 'bg-nalam-primary text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Pill className="w-4 h-4" />
              <span>Digital Rx & Notes</span>
            </button>

            <button
              onClick={() => setActiveTab('vitals')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'vitals' ? 'bg-nalam-primary text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Vitals & EHR</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'history' ? 'bg-nalam-primary text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Previous History</span>
            </button>
          </div>

          {/* Tab 1: Prescription & Follow-up Builder */}
          {activeTab === 'prescription' && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-slate-200">
              
              {rxSaved && (
                <div className="p-3 bg-emerald-950 border border-emerald-500/50 text-emerald-200 text-xs rounded-xl flex items-center gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <div>
                    <strong className="block font-bold">Prescription Saved & Synced!</strong>
                    <span>Automated {followUpDays}-day IVR Follow-up scheduled for patient.</span>
                  </div>
                </div>
              )}

              {/* Diagnosis Field */}
              <div>
                <label className="text-xs font-bold uppercase text-slate-400 block mb-1">Diagnosis</label>
                <input 
                  type="text" 
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-nalam-primary"
                  placeholder="e.g. Acute Viral Fever"
                />
              </div>

              {/* Consultation Notes */}
              <div>
                <label className="text-xs font-bold uppercase text-slate-400 block mb-1">Doctor Notes</label>
                <textarea 
                  rows={2}
                  value={consultationNotes}
                  onChange={(e) => setConsultationNotes(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-nalam-primary"
                  placeholder="Clinical observations & rest advice"
                />
              </div>

              {/* Medications List */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase text-slate-400">Prescribed Medications</label>
                  <button 
                    onClick={handleAddMedication}
                    className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Drug
                  </button>
                </div>

                <div className="space-y-2">
                  {medications.map((med, idx) => (
                    <div key={idx} className="bg-slate-800 p-3 rounded-xl border border-slate-700/80 space-y-2">
                      <div className="flex items-center gap-2">
                        <input 
                          type="text" 
                          placeholder="Medicine Name" 
                          value={med.name}
                          onChange={(e) => handleMedChange(idx, 'name', e.target.value)}
                          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white"
                        />
                        <button 
                          onClick={() => handleRemoveMedication(idx)}
                          className="text-red-400 hover:text-red-300 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <input 
                          type="text" 
                          placeholder="Dosage (500mg)" 
                          value={med.dosage}
                          onChange={(e) => handleMedChange(idx, 'dosage', e.target.value)}
                          className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-white"
                        />
                        <input 
                          type="text" 
                          placeholder="Freq (1-0-1)" 
                          value={med.frequency}
                          onChange={(e) => handleMedChange(idx, 'frequency', e.target.value)}
                          className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-white"
                        />
                        <input 
                          type="number" 
                          placeholder="Days" 
                          value={med.durationDays}
                          onChange={(e) => handleMedChange(idx, 'durationDays', e.target.value)}
                          className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Follow-up Period Picker (Main Innovation) */}
              <div className="bg-slate-800 p-3.5 rounded-xl border border-slate-700">
                <label className="text-xs font-bold uppercase text-emerald-400 block mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  Follow-up Period (Automated IVR Trigger)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 5, 15, 30].map((days) => (
                    <button
                      key={days}
                      onClick={() => setFollowUpDays(days)}
                      className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                        followUpDays === days 
                          ? 'bg-nalam-primary text-white shadow-sm ring-1 ring-emerald-400' 
                          : 'bg-slate-900 text-slate-400 hover:text-white'
                      }`}
                    >
                      {days} Days
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 mt-2">
                  System will automatically place IVR call to patient in {followUpDays} days to verify recovery.
                </p>
              </div>

              {/* Issue Button */}
              <button
                onClick={handleIssuePrescription}
                className="w-full bg-nalam-primary hover:bg-nalam-dark text-white font-bold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Issue & Save Digital Prescription</span>
              </button>

            </div>
          )}

          {/* Tab 2: Vitals & EHR View */}
          {activeTab === 'vitals' && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <h4 className="text-xs font-bold uppercase text-slate-400">Hub Recorded Vitals (Omalur PHC)</h4>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] uppercase text-slate-400 font-bold block">Blood Pressure</span>
                  <span className="text-lg font-bold text-emerald-400">138 / 88 <small className="text-xs text-slate-400">mmHg</small></span>
                </div>

                <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] uppercase text-slate-400 font-bold block">Temperature</span>
                  <span className="text-lg font-bold text-amber-400">100.4 <small className="text-xs text-slate-400">°F</small></span>
                </div>

                <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] uppercase text-slate-400 font-bold block">Oxygen SpO2</span>
                  <span className="text-lg font-bold text-cyan-400">97 <small className="text-xs text-slate-400">%</small></span>
                </div>

                <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] uppercase text-slate-400 font-bold block">Pulse Rate</span>
                  <span className="text-lg font-bold text-rose-400">84 <small className="text-xs text-slate-400">bpm</small></span>
                </div>
              </div>

              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <span className="text-xs font-bold uppercase text-slate-400 block mb-1">Random Blood Sugar</span>
                <span className="text-base font-bold text-white">142 mg/dL <span className="text-xs text-emerald-400 font-normal">(Post-meal)</span></span>
              </div>
            </div>
          )}

          {/* Tab 3: Previous Medical History */}
          {activeTab === 'history' && (
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 text-xs space-y-1">
                <div className="flex justify-between font-bold text-white">
                  <span>Prescription #RX-301</span>
                  <span className="text-slate-400">2 Weeks Ago</span>
                </div>
                <p className="text-slate-300">Diagnosis: Hypertension & Seasonal Allergy</p>
                <p className="text-slate-400">Dr. A. Sundaram, MD | Salem GH</p>
              </div>

              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 text-xs space-y-1">
                <div className="flex justify-between font-bold text-white">
                  <span>Blood Test Report</span>
                  <span className="text-slate-400">1 Month Ago</span>
                </div>
                <p className="text-slate-300">CBC & Lipid Profile (Uploaded by Health Worker)</p>
                <a href="#" className="text-emerald-400 underline font-semibold">View Attachment</a>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
