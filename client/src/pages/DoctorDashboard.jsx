// client/src/pages/DoctorDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Stethoscope, 
  Video, 
  Users, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Activity, 
  ShieldAlert, 
  FileText, 
  Pill,
  Sparkles,
  PhoneCall
} from 'lucide-react';

export const DoctorDashboard = () => {
  const { 
    user, 
    lang, 
    setShowPreCheck, 
    setActiveAppointmentForCall, 
    setShowEmergencyModal 
  } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [isAvailable, setIsAvailable] = useState(true);

  useEffect(() => {
    fetch('/api/appointments?role=doctor&userId=doc_001')
      .then(res => res.json())
      .then(data => setAppointments(data.appointments || []))
      .catch(err => console.log(err));
  }, []);

  const handleStartConsultation = (apt) => {
    setActiveAppointmentForCall(apt);
    setShowPreCheck(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Doctor Header Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-emerald-900/80 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full">
            <Stethoscope className="w-4 h-4 text-emerald-400" />
            <span>Doctor Workstation Portal</span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight">
            Dr. A. Sundaram, MD (General Physician)
          </h2>
          <p className="text-xs text-slate-400">
            Salem Government Head Hospital | NALAM Telehealth Network Panel Doctor
          </p>
        </div>

        {/* Availability Toggle */}
        <div className="flex items-center gap-4 bg-slate-800 p-3 rounded-2xl border border-slate-700">
          <div className="text-right text-xs">
            <span className="font-bold block text-white">Status: {isAvailable ? 'Online & Ready' : 'Offline'}</span>
            <span className="text-slate-400 text-[10px]">Instant Consultation Requests Enabled</span>
          </div>

          <button
            onClick={() => setIsAvailable(!isAvailable)}
            className={`w-12 h-6 rounded-full p-1 transition-colors ${
              isAvailable ? 'bg-emerald-500' : 'bg-slate-600'
            }`}
          >
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
              isAvailable ? 'translate-x-6' : 'translate-x-0'
            }`} />
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500 block">Today's Appointments</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">6 Patients</p>
          <span className="text-[11px] text-emerald-700 font-semibold">2 Instant, 4 Scheduled</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500 block">Assisted Hub Calls</span>
          <p className="text-2xl font-extrabold text-nalam-primary mt-1">4 Patients</p>
          <span className="text-[11px] text-slate-500">PHC Omalur Telehealth Hub</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500 block">Prescriptions Issued</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">14 Digital Rx</p>
          <span className="text-[11px] text-slate-500">Auto IVR Scheduled</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500 block">Follow-up Recovery Rate</span>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">92.4%</p>
          <span className="text-[11px] text-emerald-800 font-semibold">Based on 3-day IVR calls</span>
        </div>
      </div>

      {/* Main Queue Table */}
      <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Today's Patient Consultation Queue</h3>
            <p className="text-xs text-slate-500">Click to start video consultation, view EHR & issue digital prescription.</p>
          </div>

          <button
            onClick={() => setShowEmergencyModal(true)}
            className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Emergency Referral</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-y border-slate-200">
                <th className="py-3 px-4">Patient Name & Age</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Symptom</th>
                <th className="py-3 px-4">Assisted Hub</th>
                <th className="py-3 px-4">Pre-Check</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {appointments.map((apt) => (
                <tr key={apt._id} className="hover:bg-slate-50/80">
                  <td className="py-3.5 px-4">
                    <strong className="block text-slate-900 font-bold">{apt.patientName}</strong>
                    <span className="text-[11px] text-slate-500">64 yrs, Male | Salem Rural</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="bg-emerald-100 text-emerald-800 font-extrabold px-2.5 py-0.5 rounded-full text-[10px] uppercase">
                      {apt.consultationType}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-700">
                    {apt.symptomCategory}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {apt.isAssistedByHealthWorker ? (
                      <span className="text-teal-700 font-bold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-teal-500" />
                        PHC Omalur Hub (Anitha R.)
                      </span>
                    ) : (
                      <span className="text-slate-400">Direct Mobile</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="text-emerald-700 font-bold text-[11px] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      HD Video Ready
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleStartConsultation(apt)}
                      className="bg-nalam-primary hover:bg-nalam-dark text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 ml-auto shadow-sm"
                    >
                      <Video className="w-4 h-4" />
                      <span>Start Consultation Studio</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
