// client/src/components/Navbar.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  HeartHandshake, 
  Globe, 
  ShieldAlert, 
  UserCheck, 
  Stethoscope, 
  Activity, 
  PhoneCall, 
  Sparkles,
  HelpCircle
} from 'lucide-react';

export const Navbar = () => {
  const { user, activeRole, switchRole, lang, toggleLanguage, t, setShowEmergencyModal } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-sm">
      {/* Top Emergency & Helpline Banner */}
      <div className="bg-gradient-to-r from-nalam-dark via-nalam-primary to-nalam-dark text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="bg-emerald-800 text-emerald-100 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-yellow-300" />
              Assisted Rural Telehealth Network
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">Rural Telehealth Hubs Active in Salem, Erode & Dharmapuri</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="tel:18004256252" className="flex items-center gap-1 hover:text-emerald-200 transition-colors">
              <PhoneCall className="w-3 h-3 text-emerald-300" />
              <span>{t.helpline}</span>
            </a>
            <button 
              onClick={() => setShowEmergencyModal(true)}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-2.5 py-0.5 rounded flex items-center gap-1 animate-pulse shadow-sm"
            >
              <ShieldAlert className="w-3 h-3" />
              <span>{t.emergency}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-nalam-primary to-nalam-secondary flex items-center justify-center text-white shadow-md shadow-emerald-200">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">
                NALAM <span className="text-nalam-primary font-tamil text-xl font-bold">(நலம்)</span>
              </h1>
              <span className="hidden md:inline text-[10px] font-semibold tracking-wide bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full uppercase">
                Smart Telemedicine
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              {t.tagline}
            </p>
          </div>
        </div>

        {/* Right Nav Actions & Role Switcher */}
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 text-xs font-semibold transition-all shadow-xs"
            title="Switch Language / மொழியை மாற்றுக"
          >
            <Globe className="w-4 h-4 text-nalam-primary" />
            <span>{lang === 'en' ? 'தமிழ் (TN)' : 'English'}</span>
          </button>

          {/* Role Switcher Toolbar (Crucial for Demoing) */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200">
            <button
              onClick={() => switchRole('patient')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeRole === 'patient'
                  ? 'bg-nalam-primary text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>{t.patientRole}</span>
            </button>

            <button
              onClick={() => switchRole('doctor')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeRole === 'doctor'
                  ? 'bg-nalam-primary text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>{t.doctorRole}</span>
            </button>

            <button
              onClick={() => switchRole('health_worker')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeRole === 'health_worker'
                  ? 'bg-nalam-primary text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.healthWorkerRole}</span>
              <span className="sm:hidden">Hub</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
