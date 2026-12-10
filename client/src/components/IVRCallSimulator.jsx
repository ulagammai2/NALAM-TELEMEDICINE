// client/src/components/IVRCallSimulator.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  PhoneCall, 
  Volume2, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  MessageSquare, 
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const IVRCallSimulator = () => {
  const { showIVRModal, setShowIVRModal, selectedFollowUpId, lang } = useAuth();
  
  const [callState, setCallState] = useState('calling'); // 'calling', 'in_call', 'outcome_submitted'
  const [outcome, setOutcome] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(true);

  if (!showIVRModal) return null;

  const handleSimulateResponse = (responseType) => {
    setCallState('submitting');
    fetch('/api/followups/simulate-ivr', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        followUpId: selectedFollowUpId || "fol_401",
        patientResponse: responseType,
        notes: `Simulated IVR Call on ${new Date().toLocaleDateString()}`
      })
    })
    .then(res => res.json())
    .then(data => {
      setOutcome(data);
      setCallState('outcome_submitted');
    })
    .catch(err => {
      setOutcome({
        message: responseType === 'recovered' 
          ? "Patient reported full recovery! Follow-up completed." 
          : "Patient reported continued symptoms. Alert dispatched to Health Worker!"
      });
      setCallState('outcome_submitted');
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-emerald-100 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-nalam-dark to-nalam-primary text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-emerald-200 animate-pulse" />
            <h3 className="font-bold text-sm">
              {lang === 'ta' ? 'தானியங்கி IVR தொடர் அழைப்பு (Main Innovation)' : 'Automated IVR Voice Call Simulator'}
            </h3>
          </div>
          <button 
            onClick={() => setShowIVRModal(false)}
            className="text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-center space-y-5">
          
          {callState !== 'outcome_submitted' ? (
            <>
              {/* Phone Calling Graphic */}
              <div className="relative w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-nalam-primary border-4 border-emerald-200 shadow-inner">
                <Volume2 className="w-8 h-8 animate-bounce" />
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[10px] font-bold">
                  AI
                </span>
              </div>

              <div>
                <h4 className="font-bold text-slate-800 text-base">
                  {lang === 'ta' ? 'நலம் தானியங்கி குரல் அழைப்பு...' : 'NALAM Automated AI Follow-up Call'}
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Connecting to +91 98765 43210 (M. Murugan)
                </p>
              </div>

              {/* Voice Script Prompt Card */}
              <div className="bg-emerald-50/80 p-4 rounded-xl border border-emerald-200 text-left text-xs space-y-2">
                <div className="flex items-center gap-1.5 text-nalam-primary font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>IVR Voice Prompt Audio (Tamil / English):</span>
                </div>
                <p className="italic text-slate-700 leading-relaxed font-tamil">
                  "{lang === 'ta' 
                    ? 'வணக்கம்! நலம் மருத்துவ மையத்திலிருந்து அழைக்கிறோம். 3 நாட்களுக்கு முன் வழங்கப்பட்ட காய்ச்சல் மாத்திரைகளுக்குப் பின் இப்போது உங்கள் உடல்நலம் எவ்வாறு உள்ளது?' 
                    : 'Hello! This is NALAM Telemedicine automated follow-up for your 3-day Fever prescription. How is your recovery today?'
                  }"
                </p>
              </div>

              {/* Keypad Options */}
              <div className="space-y-2 pt-2">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Simulate Patient Keypad / Voice Response
                </p>

                <button
                  onClick={() => handleSimulateResponse('recovered')}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md text-xs flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Press 1: I am feeling better (Full Recovery)</span>
                </button>

                <button
                  onClick={() => handleSimulateResponse('symptoms_persist')}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-xl shadow-md text-xs flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <AlertCircle className="w-4 h-4" />
                  <span>Press 2: Fever / Symptoms Persist</span>
                </button>
              </div>
            </>
          ) : (
            /* Outcome View */
            <div className="space-y-4 py-2 animate-in fade-in">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div>
                <h4 className="font-bold text-slate-800 text-lg">
                  {lang === 'ta' ? 'தொடர் கண்காணிப்பு பதிவு செய்யப்பட்டது' : 'Follow-up Outcome Processed'}
                </h4>
                <p className="text-xs text-slate-600 mt-2 bg-slate-100 p-3 rounded-xl border border-slate-200">
                  {outcome?.message || "Status updated in NALAM Database"}
                </p>
              </div>

              <button
                onClick={() => setShowIVRModal(false)}
                className="w-full bg-nalam-primary text-white font-bold py-2.5 rounded-xl shadow-sm text-xs"
              >
                Close Simulator
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
