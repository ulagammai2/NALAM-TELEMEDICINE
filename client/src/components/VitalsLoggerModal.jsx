// client/src/components/VitalsLoggerModal.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Activity, Heart, Thermometer, Droplet, Scale, CheckCircle2, X } from 'lucide-react';

export const VitalsLoggerModal = () => {
  const { showVitalsModal, setShowVitalsModal, lang } = useAuth();
  
  const [systolic, setSystolic] = useState(135);
  const [diastolic, setDiastolic] = useState(85);
  const [temp, setTemp] = useState(99.8);
  const [spo2, setSpo2] = useState(98);
  const [pulse, setPulse] = useState(78);
  const [weight, setWeight] = useState(66);
  const [glucose, setGlucose] = useState(130);
  const [saved, setSaved] = useState(false);

  if (!showVitalsModal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    fetch('/api/vitals/record', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patientId: "pat_001",
        healthWorkerId: "hw_001",
        bloodPressureSystolic: systolic,
        bloodPressureDiastolic: diastolic,
        temperature: temp,
        pulseRate: pulse,
        spo2: spo2,
        weight: weight,
        bloodGlucose: glucose
      })
    }).catch(err => console.log(err));

    setTimeout(() => {
      setSaved(false);
      setShowVitalsModal(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-emerald-100 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-nalam-dark to-nalam-primary text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-200" />
            <h3 className="font-bold text-sm">
              {lang === 'ta' ? 'நோயாளி உடலளவீடுகள் பதிவு (Health Worker Vitals Logger)' : 'Record Patient Vitals at Hub'}
            </h3>
          </div>
          <button 
            onClick={() => setShowVitalsModal(false)}
            className="text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {saved && (
            <div className="p-3 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Vitals recorded & synced to Doctor EHR!</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Blood Pressure (Systolic)</label>
              <input 
                type="number" 
                value={systolic}
                onChange={(e) => setSystolic(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-nalam-primary"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Blood Pressure (Diastolic)</label>
              <input 
                type="number" 
                value={diastolic}
                onChange={(e) => setDiastolic(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-nalam-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Temperature (°F)</label>
              <input 
                type="number" 
                step="0.1"
                value={temp}
                onChange={(e) => setTemp(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-nalam-primary"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Oxygen Saturation SpO2 (%)</label>
              <input 
                type="number" 
                value={spo2}
                onChange={(e) => setSpo2(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-nalam-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Pulse Rate (bpm)</label>
              <input 
                type="number" 
                value={pulse}
                onChange={(e) => setPulse(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-800"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Weight (kg)</label>
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-800"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Blood Sugar (mg/dL)</label>
              <input 
                type="number" 
                value={glucose}
                onChange={(e) => setGlucose(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-800"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-nalam-primary hover:bg-nalam-dark text-white font-bold py-3 rounded-xl shadow-md text-xs mt-2"
          >
            Save Vitals to Patient Record
          </button>
        </form>

      </div>
    </div>
  );
};
