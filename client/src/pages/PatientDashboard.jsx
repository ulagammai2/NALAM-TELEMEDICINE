// client/src/pages/PatientDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Stethoscope, 
  Calendar, 
  Clock, 
  Pill, 
  FileText, 
  Activity, 
  CheckCircle2, 
  ShieldAlert, 
  Sparkles, 
  ArrowRight, 
  UserCheck, 
  Download, 
  Upload, 
  PhoneCall, 
  Building2, 
  ChevronRight,
  Flame,
  Award,
  Video
} from 'lucide-react';

export const PatientDashboard = () => {
  const { 
    user, 
    lang, 
    t, 
    setShowPreCheck, 
    setActiveAppointmentForCall, 
    setShowIVRModal, 
    setSelectedFollowUpId, 
    setShowEmergencyModal 
  } = useAuth();

  const [activeTab, setActiveTab] = useState('instant'); // 'instant', 'scheduled', 'prescriptions', 'reports', 'followup'
  
  // Instant Consultation State
  const [selectedSymptom, setSelectedSymptom] = useState('Fever');
  const [recommendedData, setRecommendedData] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [instantBooked, setInstantBooked] = useState(false);

  // Scheduled Consultation State
  const [scheduleSpecialty, setScheduleSpecialty] = useState('General Physician');
  const [scheduleHospital, setScheduleHospital] = useState('Salem Government Head Hospital');
  const [scheduleDate, setScheduleDate] = useState(new Date().toISOString().split('T')[0]);
  const [scheduleSlot, setScheduleSlot] = useState('10:30 AM');
  const [scheduledBooked, setScheduledBooked] = useState(false);

  // Prescriptions & Reports State
  const [prescriptions, setPrescriptions] = useState([]);
  const [followUps, setFollowUps] = useState([]);

  // Fetch initial data
  useEffect(() => {
    fetch('/api/doctors/recommend?symptom=' + selectedSymptom)
      .then(res => res.json())
      .then(data => setRecommendedData(data))
      .catch(err => console.log(err));

    fetch('/api/prescriptions?patientId=pat_001')
      .then(res => res.json())
      .then(data => setPrescriptions(data.prescriptions || []))
      .catch(err => console.log(err));

    fetch('/api/followups?patientId=pat_001')
      .then(res => res.json())
      .then(data => setFollowUps(data.followUps || []))
      .catch(err => console.log(err));
  }, [selectedSymptom]);

  const handleSymptomSelect = (symptom) => {
    setSelectedSymptom(symptom);
  };

  const handleBookInstant = (doctorObj) => {
    fetch('/api/appointments/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patientId: user._id || "pat_001",
        doctorId: doctorObj?._id || "doc_001",
        symptomCategory: selectedSymptom,
        specialty: recommendedData?.recommendedSpecialty || "General Physician",
        consultationType: "instant"
      })
    })
    .then(res => res.json())
    .then(data => {
      setInstantBooked(true);
      setActiveAppointmentForCall(data.appointment);
    });
  };

  const handleBookScheduled = () => {
    fetch('/api/appointments/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patientId: user._id || "pat_001",
        doctorId: "doc_001",
        symptomCategory: "Scheduled Checkup",
        specialty: scheduleSpecialty,
        consultationType: "scheduled",
        appointmentDate: scheduleDate,
        appointmentTime: scheduleSlot
      })
    })
    .then(res => res.json())
    .then(data => {
      setScheduledBooked(true);
    });
  };

  const symptomsList = [
    { name: "Fever", icon: "🌡️", category: "General Physician" },
    { name: "Cold", icon: "🤧", category: "General Physician" },
    { name: "Headache", icon: "🤕", category: "General Physician" },
    { name: "Chest Pain", icon: "❤️", category: "Cardiology" },
    { name: "Skin Problem", icon: "🩺", category: "Dermatology" },
    { name: "Diabetes", icon: "🩸", category: "General Physician" },
    { name: "Pregnancy", icon: "🤰", category: "Gynecology" },
    { name: "Child Care", icon: "👶", category: "Pediatrics" },
    { name: "General Consultation", icon: "🏥", category: "General Physician" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Patient Welcome Hero */}
      <div className="bg-gradient-to-r from-nalam-dark via-nalam-primary to-nalam-secondary text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-100">
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>Type 1 Smartphone Direct Patient Portal</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {lang === 'ta' ? `வணக்கம், ${user.name}!` : `Welcome back, ${user.name}!`}
          </h2>
          
          <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed max-w-2xl">
            {lang === 'ta'
              ? 'உங்கள் சுகாதார விபரங்கள், உடனடி மருத்துவ ஆலோசனை மற்றும் தானியங்கி தொடர் கண்காணிப்பு தளம் ஆயத்தமாக உள்ளது.'
              : 'Connect with qualified doctors instantly, view digital prescriptions, and receive automated follow-up care right from your home.'
            }
          </p>

          {/* Quick Health Summary Bar */}
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-white">
            <div className="bg-white/10 px-3 py-1.5 rounded-xl border border-white/20 flex items-center gap-2">
              <span>Village: <strong>{user.village}</strong></span>
            </div>
            <div className="bg-white/10 px-3 py-1.5 rounded-xl border border-white/20 flex items-center gap-2">
              <span>Primary Hub: <strong>Omalur PHC Hub</strong></span>
            </div>
            <div className="bg-white/10 px-3 py-1.5 rounded-xl border border-white/20 flex items-center gap-2">
              <span>Follow-up Status: <strong className="text-yellow-300">Day 3 Check-in Pending</strong></span>
            </div>
          </div>
        </div>

        {/* Decorative Circle */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      </div>

      {/* Main Tab Navigation */}
      <div className="flex border-b border-slate-200 overflow-x-auto gap-2 scrollbar-none pb-2">
        <button
          onClick={() => setActiveTab('instant')}
          className={`px-5 py-3 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all shrink-0 ${
            activeTab === 'instant'
              ? 'bg-nalam-primary text-white shadow-md shadow-emerald-200'
              : 'bg-white text-slate-600 hover:bg-emerald-50 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <Flame className="w-4 h-4 text-amber-300" />
          <span>{lang === 'ta' ? 'உடனடி ஆலோசனை (Instant)' : 'Instant Consultation'}</span>
        </button>

        <button
          onClick={() => setActiveTab('scheduled')}
          className={`px-5 py-3 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all shrink-0 ${
            activeTab === 'scheduled'
              ? 'bg-nalam-primary text-white shadow-md shadow-emerald-200'
              : 'bg-white text-slate-600 hover:bg-emerald-50 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>{lang === 'ta' ? 'முன்பதிவு (Scheduled)' : 'Scheduled Appointment'}</span>
        </button>

        <button
          onClick={() => setActiveTab('prescriptions')}
          className={`px-5 py-3 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all shrink-0 ${
            activeTab === 'prescriptions'
              ? 'bg-nalam-primary text-white shadow-md shadow-emerald-200'
              : 'bg-white text-slate-600 hover:bg-emerald-50 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <Pill className="w-4 h-4" />
          <span>{lang === 'ta' ? 'மருந்துச் சீட்டுகள் (Rx)' : 'Prescriptions'}</span>
        </button>

        <button
          onClick={() => setActiveTab('followup')}
          className={`px-5 py-3 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all shrink-0 ${
            activeTab === 'followup'
              ? 'bg-nalam-primary text-white shadow-md shadow-emerald-200'
              : 'bg-white text-slate-600 hover:bg-emerald-50 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>{lang === 'ta' ? 'தொடர் கண்காணிப்பு (IVR)' : 'Follow-up Care'}</span>
        </button>
      </div>

      {/* TAB 1: INSTANT CONSULTATION FLOW */}
      {activeTab === 'instant' && (
        <div className="space-y-6">
          
          {instantBooked && (
            <div className="bg-emerald-600 text-white p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white">
                  <Video className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-extrabold text-base">Instant Consultation Ready with Dr. A. Sundaram</h4>
                  <p className="text-xs text-emerald-100">Perform hardware check before entering video room.</p>
                </div>
              </div>

              <button
                onClick={() => setShowPreCheck(true)}
                className="bg-white text-nalam-primary hover:bg-emerald-50 font-extrabold px-6 py-3 rounded-xl shadow-md text-xs flex items-center gap-2 shrink-0 transition-all hover:scale-105"
              >
                <span>Start Hardware Check & Enter Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Symptom Selection Grid */}
          <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-nalam-primary" />
                <span>{lang === 'ta' ? '1. உங்களின் முதன்மை அறிகுறிகளைத் தேர்ந்தெடுக்கவும்' : '1. Select Your Primary Symptom'}</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                System automatically recommends specialty based on symptoms.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {symptomsList.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleSymptomSelect(item.name)}
                  className={`p-4 rounded-xl border text-center transition-all flex flex-col items-center gap-2 ${
                    selectedSymptom === item.name
                      ? 'border-nalam-primary bg-emerald-50/80 shadow-md ring-2 ring-emerald-500/20'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-xs font-bold text-slate-800">{item.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recommended Doctors Panel */}
          {recommendedData && (
            <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-emerald-50 p-4 rounded-xl border border-emerald-200">
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-800 tracking-wider">Automated Specialty Match</span>
                  <h4 className="font-extrabold text-slate-900 text-lg">
                    Recommended Specialty: <span className="text-nalam-primary">{recommendedData.recommendedSpecialty}</span>
                  </h4>
                </div>

                <button
                  onClick={() => handleBookInstant(recommendedData.doctors[0])}
                  className="bg-nalam-primary hover:bg-nalam-dark text-white font-bold px-6 py-2.5 rounded-xl shadow-md text-xs flex items-center gap-2 transition-all hover:scale-105"
                >
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                  <span>Connect First Available Doctor</span>
                </button>
              </div>

              {/* Doctors List */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase text-slate-500">Currently Available Online Doctors</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recommendedData.doctors.map((doc) => (
                    <div key={doc._id} className="p-4 rounded-xl border border-slate-200 hover:border-emerald-300 bg-slate-50/50 flex flex-col justify-between space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-nalam-primary flex items-center justify-center font-bold text-xl">
                            👨‍⚕️
                          </div>
                          <div>
                            <h5 className="font-bold text-slate-900 text-sm">{doc.name}</h5>
                            <p className="text-xs text-nalam-primary font-semibold">{doc.specialty}</p>
                            <p className="text-[11px] text-slate-500">{doc.hospital}</p>
                          </div>
                        </div>

                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                          Online
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
                        <span className="font-semibold text-slate-600">Rating: ⭐ {doc.rating}</span>
                        <button
                          onClick={() => handleBookInstant(doc)}
                          className="bg-slate-900 hover:bg-nalam-primary text-white font-bold px-4 py-1.5 rounded-lg text-xs transition-colors"
                        >
                          Select This Doctor
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>
      )}

      {/* TAB 2: SCHEDULED CONSULTATION */}
      {activeTab === 'scheduled' && (
        <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm max-w-2xl mx-auto space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Book Scheduled Consultation</h3>
            <p className="text-xs text-slate-500">Select preferred hospital, doctor and date slot.</p>
          </div>

          {scheduledBooked && (
            <div className="p-4 bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Appointment Scheduled & Confirmed for {scheduleDate} at {scheduleSlot}!</span>
            </div>
          )}

          <div className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Choose Specialty</label>
              <select 
                value={scheduleSpecialty}
                onChange={(e) => setScheduleSpecialty(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-slate-800 font-semibold"
              >
                <option>General Physician</option>
                <option>Cardiology</option>
                <option>Dermatology</option>
                <option>Pediatrics</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Choose Hospital / Hub</label>
              <select 
                value={scheduleHospital}
                onChange={(e) => setScheduleHospital(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-slate-800 font-semibold"
              >
                <option>Salem Government Head Hospital</option>
                <option>Omalur Primary Health Center Telehealth Hub</option>
                <option>Coimbatore Medical Center</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Date</label>
                <input 
                  type="date" 
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-slate-800 font-semibold"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Time Slot</label>
                <select 
                  value={scheduleSlot}
                  onChange={(e) => setScheduleSlot(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-slate-800 font-semibold"
                >
                  <option>10:30 AM</option>
                  <option>02:00 PM</option>
                  <option>04:30 PM</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleBookScheduled}
              className="w-full bg-nalam-primary hover:bg-nalam-dark text-white font-bold py-3 rounded-xl shadow-md text-xs mt-2"
            >
              Confirm Scheduled Appointment
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: PRESCRIPTIONS & PDF EXPORT */}
      {activeTab === 'prescriptions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Digital Health Record & Prescriptions</h3>
            <span className="text-xs text-slate-500">PDF Printable Format Ready</span>
          </div>

          {prescriptions.map((rx) => (
            <div key={rx._id} id="printable-prescription" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap justify-between items-start gap-2 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase text-nalam-primary tracking-wider">NALAM Official Digital Prescription</span>
                  <h4 className="font-extrabold text-slate-900 text-lg">{rx.diagnosis}</h4>
                  <p className="text-xs text-slate-500">Issued by: <strong>{rx.doctorName}</strong> | {new Date(rx.issuedAt).toLocaleDateString()}</p>
                </div>

                <button
                  onClick={() => window.print()}
                  className="bg-emerald-50 hover:bg-emerald-100 text-nalam-primary border border-emerald-300 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Prescription</span>
                </button>
              </div>

              {/* Medications Table */}
              <div>
                <h5 className="text-xs font-bold uppercase text-slate-500 mb-2">Prescribed Medications</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 border-y border-slate-200">
                        <th className="py-2.5 px-3">Medicine Name</th>
                        <th className="py-2.5 px-3">Dosage</th>
                        <th className="py-2.5 px-3">Frequency</th>
                        <th className="py-2.5 px-3">Duration</th>
                        <th className="py-2.5 px-3">Instructions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-800">
                      {rx.medications.map((m, idx) => (
                        <tr key={idx}>
                          <td className="py-2.5 px-3 font-bold">{m.name}</td>
                          <td className="py-2.5 px-3">{m.dosage}</td>
                          <td className="py-2.5 px-3 font-semibold text-emerald-800">{m.frequency}</td>
                          <td className="py-2.5 px-3">{m.durationDays} Days</td>
                          <td className="py-2.5 px-3 text-slate-500">{m.instructions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Follow-up Note */}
              <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-xs flex items-center justify-between">
                <span className="font-semibold text-emerald-900">Automated IVR Follow-up Scheduled in: <strong>{rx.followUpDays} Days</strong></span>
                <span className="text-slate-500 text-[11px]">Due: {new Date(rx.followUpDueDate).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: FOLLOW-UP CARE & IVR SIMULATION */}
      {activeTab === 'followup' && (
        <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-nalam-primary" />
              <span>NALAM Continuous Follow-up System (Main Innovation)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Automated IVR call loop checks recovery status on scheduled dates.
            </p>
          </div>

          <div className="space-y-4">
            {followUps.map((fol) => (
              <div key={fol._id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                      Status: {fol.status}
                    </span>
                    <span className="text-xs text-slate-500">Due Date: {new Date(fol.dueDate).toLocaleDateString()}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">3-Day Fever Medication Follow-up Check</h4>
                  <p className="text-xs text-slate-600">Assigned Patient: <strong>{fol.patientName}</strong></p>
                </div>

                <button
                  onClick={() => {
                    setSelectedFollowUpId(fol._id);
                    setShowIVRModal(true);
                  }}
                  className="bg-nalam-primary hover:bg-nalam-dark text-white font-bold px-5 py-2.5 rounded-xl shadow-md text-xs flex items-center gap-2 shrink-0 transition-all hover:scale-105"
                >
                  <PhoneCall className="w-4 h-4 animate-bounce" />
                  <span>Test Automated IVR Call Call Simulator</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
