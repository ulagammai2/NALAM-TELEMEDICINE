// client/src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// English and Tamil Dictionary for Rural Indian Accessibility
const translations = {
  en: {
    appName: "NALAM",
    tagline: "Smart Telemedicine for Rural India",
    subtitle: "Health Worker Assisted Healthcare System",
    patientRole: "Patient",
    doctorRole: "Doctor",
    healthWorkerRole: "Health Worker",
    switchRole: "Switch User Role",
    instantConsult: "Instant Consultation",
    scheduledConsult: "Scheduled Consultation",
    telehealthHub: "Telehealth Hub",
    helpline: "Helpline 1800-425-NALAM",
    vitals: "Vitals",
    prescriptions: "Prescriptions",
    medicalReports: "Medical Reports",
    followUp: "Follow-up System",
    emergency: "Emergency 108",
    login: "Login with Mobile",
    logout: "Logout",
    welcome: "Welcome",
    type1Label: "Smartphone Patient Portal",
    type2Label: "Rural Assisted Hub & Helpline",
    selectSymptom: "Select Your Primary Symptom",
    chooseDoctor: "Choose Doctor",
    preCallCheck: "Pre-Consultation System Check",
    conductVideo: "Start Video Consultation",
    writeRx: "Write Digital Prescription",
    followUpCare: "Automated Follow-up Check-in"
  },
  ta: {
    appName: "நலம்",
    tagline: "கிராமப்புற மக்களுக்கான நவீன தொலைபேசி மருத்துவ சேவை",
    subtitle: "சுகாதாரப் பணியாளர் உதவிபெற்ற மருத்துவ அமைப்பு",
    patientRole: "நோயாளி",
    doctorRole: "மருத்துவர்",
    healthWorkerRole: "சுகாதாரப் பணியாளர் (செவிலியர்)",
    switchRole: "பயனாளர் மாற்றுக",
    instantConsult: "உடனடி மருத்துவ ஆலோசனை",
    scheduledConsult: "முன்பதிவு ஆலோசனை",
    telehealthHub: "கிராமப்புற நலம் மையம்",
    helpline: "உதவி எண் 1800-425-NALAM",
    vitals: "உடலளவீடுகள் (Vitals)",
    prescriptions: "மருந்துச் சீட்டுகள்",
    medicalReports: "மருத்துவ அறிக்கைகள்",
    followUp: "தொடர் கண்காணிப்பு (Follow-up)",
    emergency: "அவசர உதவி 108",
    login: "கைப்பேசி எண் உள்நுழைவு",
    logout: "வெளியேறு",
    welcome: "வணக்கம்",
    type1Label: "ஸ்மார்ட்போன் பயனாளர் தளம்",
    type2Label: "மைய உதவி பெறுகிற பயனாளர் தளம்",
    selectSymptom: "உங்களின் முதன்மை அறிகுறியைத் தேர்ந்தெடுக்கவும்",
    chooseDoctor: "மருத்துவரைத் தேர்ந்தெடுக்கவும்",
    preCallCheck: "அழைப்புக்கு முந்தைய உபகரண பரிசோதனை",
    conductVideo: "வீடியோ ஆலோசனையைத் தொடங்குக",
    writeRx: "டிஜிட்டல் மருந்துச்சீட்டு எழுதுக",
    followUpCare: "தானியங்கி தொடர் கண்காணிப்பு (IVR Call)"
  }
};

export const AuthProvider = ({ children }) => {
  const [lang, setLang] = useState('ta'); // Default Tamil for Tamil Nadu rural focus
  const [user, setUser] = useState({
    _id: "pat_001",
    name: "M. Murugan (முருகன்)",
    phone: "9876543210",
    role: "patient",
    gender: "Male",
    age: 64,
    village: "Omalur Village, Salem"
  });

  const [activeRole, setActiveRole] = useState('patient'); // patient, doctor, health_worker
  const [activeAppointmentForCall, setActiveAppointmentForCall] = useState(null);
  const [showPreCheck, setShowPreCheck] = useState(false);
  const [showVideoRoom, setShowVideoRoom] = useState(false);
  const [showIVRModal, setShowIVRModal] = useState(false);
  const [selectedFollowUpId, setSelectedFollowUpId] = useState(null);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [showVitalsModal, setShowVitalsModal] = useState(false);

  // Switch demo roles instantly
  const switchRole = (newRole) => {
    setActiveRole(newRole);
    if (newRole === 'patient') {
      setUser({
        _id: "pat_001",
        name: "M. Murugan (முருகன்)",
        phone: "9876543210",
        role: "patient",
        gender: "Male",
        age: 64,
        village: "Omalur Village, Salem"
      });
    } else if (newRole === 'doctor') {
      setUser({
        _id: "doc_001",
        name: "Dr. A. Sundaram, MD",
        phone: "9944001122",
        role: "doctor",
        specialty: "General Physician",
        hospital: "Salem Government Head Hospital"
      });
    } else if (newRole === 'health_worker') {
      setUser({
        _id: "hw_001",
        name: "Anitha R. (செவிலியர் அனிதா)",
        phone: "9123456789",
        role: "health_worker",
        telehealthHubId: "HUB-SALEM-01",
        hubLocation: "Omalur Primary Health Center"
      });
    }
  };

  const t = translations[lang] || translations.en;

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'ta' : 'en');
  };

  return (
    <AuthContext.Provider value={{
      user,
      setUser,
      activeRole,
      switchRole,
      lang,
      setLang,
      toggleLanguage,
      t,
      activeAppointmentForCall,
      setActiveAppointmentForCall,
      showPreCheck,
      setShowPreCheck,
      showVideoRoom,
      setShowVideoRoom,
      showIVRModal,
      setShowIVRModal,
      selectedFollowUpId,
      setSelectedFollowUpId,
      showEmergencyModal,
      setShowEmergencyModal,
      showVitalsModal,
      setShowVitalsModal
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
