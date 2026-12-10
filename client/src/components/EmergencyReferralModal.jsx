// client/src/components/EmergencyReferralModal.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, Building2, PhoneCall, Truck, AlertTriangle, CheckCircle2, X } from 'lucide-react';

export const EmergencyReferralModal = () => {
  const { showEmergencyModal, setShowEmergencyModal, lang } = useAuth();
  const [dispatchStatus, setDispatchStatus] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState("hosp_01");

  if (!showEmergencyModal) return null;

  const handleTriggerEmergency = () => {
    setDispatchStatus(true);
    fetch('/api/emergency/refer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        appointmentId: "apt_201",
        patientId: "pat_001",
        hospitalId: selectedHospital,
        emergencyReason: "Acute Emergency Escalation"
      })
    }).catch(err => console.log(err));
  };

  return (
    <div className="fixed inset-0 z-50 bg-red-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden border-2 border-red-500 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-red-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center animate-bounce">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg">
                {lang === 'ta' ? 'அவசர சிகிச்சை பரிந்துரை (Emergency Referral System)' : 'Emergency Referral & 108 Dispatch'}
              </h3>
              <p className="text-xs text-red-100 font-medium">
                Immediate Critical Escalation Matrix for Tertiary Hospitals
              </p>
            </div>
          </div>
          <button onClick={() => setShowEmergencyModal(false)} className="text-white/80 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          
          {dispatchStatus ? (
            <div className="bg-red-50 border-2 border-red-500 p-5 rounded-2xl text-center space-y-3 animate-in fade-in">
              <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg animate-pulse">
                <Truck className="w-8 h-8" />
              </div>
              <h4 className="font-extrabold text-red-800 text-xl">
                108 Emergency Dispatch Initiated!
              </h4>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                Emergency Alert broadcasted to <strong>Government Mohan Kumaramangalam Medical College Hospital (Salem GH)</strong>. 108 Ambulance dispatched to Rural Telehealth Hub.
              </p>
              <div className="bg-white p-3 rounded-xl border border-red-200 text-left text-xs space-y-1">
                <div className="flex justify-between font-bold text-red-900">
                  <span>Referral ID: EMG-982104</span>
                  <span>ICU Bed Reserved</span>
                </div>
                <p className="text-slate-600">Patient EHR & Live Vitals transmitted to Casualty Department.</p>
              </div>
              <button 
                onClick={() => { setDispatchStatus(false); setShowEmergencyModal(false); }}
                className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs"
              >
                Close Emergency Monitor
              </button>
            </div>
          ) : (
            <>
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start gap-2.5 text-xs text-amber-900">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  Use this screen to refer critical patients requiring immediate ICU or surgical triage. Patient medical history will be auto-transmitted to the receiving hospital.
                </p>
              </div>

              {/* Hospital Options */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase text-slate-500">Nearest Tertiary Government Hospitals</label>

                {/* Hosp 1 */}
                <div 
                  onClick={() => setSelectedHospital('hosp_01')}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    selectedHospital === 'hosp_01'
                      ? 'border-red-500 bg-red-50/50 ring-2 ring-red-500/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-red-600" />
                      <h5 className="font-bold text-slate-900 text-sm">Government Mohan Kumaramangalam MC Hospital (Salem GH)</h5>
                    </div>
                    <p className="text-xs text-slate-500">Distance: <strong>8.5 km</strong> | Available ICU Beds: <strong className="text-emerald-700">24 Beds</strong></p>
                    <p className="text-xs text-slate-600 flex items-center gap-2 mt-1">
                      <PhoneCall className="w-3.5 h-3.5 text-slate-400" /> 0427-2416101 / 108 Emergency Express
                    </p>
                  </div>
                  <input type="radio" checked={selectedHospital === 'hosp_01'} readOnly className="accent-red-600 w-4 h-4" />
                </div>

                {/* Hosp 2 */}
                <div 
                  onClick={() => setSelectedHospital('hosp_02')}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    selectedHospital === 'hosp_02'
                      ? 'border-red-500 bg-red-50/50 ring-2 ring-red-500/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-red-600" />
                      <h5 className="font-bold text-slate-900 text-sm">JIPMER Regional Telemedicine Emergency Center</h5>
                    </div>
                    <p className="text-xs text-slate-500">Distance: <strong>Tele-ICU Bridge</strong> | Available ICU Beds: <strong className="text-emerald-700">60 Beds</strong></p>
                    <p className="text-xs text-slate-600 flex items-center gap-2 mt-1">
                      <PhoneCall className="w-3.5 h-3.5 text-slate-400" /> 0413-2296000 / ALS Tele-ICU
                    </p>
                  </div>
                  <input type="radio" checked={selectedHospital === 'hosp_02'} readOnly className="accent-red-600 w-4 h-4" />
                </div>

              </div>

              {/* Trigger Button */}
              <button
                onClick={handleTriggerEmergency}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3.5 rounded-xl shadow-lg text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                <Truck className="w-5 h-5 animate-pulse" />
                <span>CONFIRM & DISPATCH 108 AMBULANCE EMERGENCY</span>
              </button>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
