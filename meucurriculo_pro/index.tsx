// Fix: Import React and ReactDOM to resolve errors related to their usage.
import React from 'react';
import ReactDOM from 'react-dom/client';

// Manually bundled application for in-browser transpilation.
// All imports and exports have been removed.
// React and ReactDOM are expected to be on the window object.

const { useState, useEffect, useRef } = React;

// Shared classes from various components
const commonInputClasses = "w-full p-3 bg-gray-900/50 border border-white/10 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-colors";

// --- from types.ts ---
interface PersonalData {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: string;
  objective: string;
}

interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
}

interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface ResumeData {
  id: string;
  personalData: PersonalData;
  education: Education[];
  experience: Experience[];
  skills: string[];
  languages: string[];
  courses: string[];
  createdAt: string;
}

type User = {
  id: number;
  email: string;
  name: string;
  photoUrl?: string;
};

type AppView = 'home' | 'form' | 'preview' | 'history' | 'payment' | 'login' | 'register' | 'plans' | 'profile';


// --- from hooks/useLocalStorage.ts ---
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

// --- from apiConfig.ts ---
// Changed from localhost to a relative path for deployment.
// You will need to configure a proxy/rewrite rule on your hosting provider (e.g., Netlify).
const API_BASE_URL = '/api_curriculo';


// --- from api.ts ---
async function handleResponse(response) {
  const responseText = await response.text();
  
  console.log(`Response from ${response.url}:`, {
    status: response.status,
    statusText: response.statusText,
    headers: Object.fromEntries(response.headers.entries()),
    body: responseText,
  });

  if (!response.ok) {
    try {
      const errorData = JSON.parse(responseText);
      const errorMessage = errorData.message || `Erro ${response.status}: ${response.statusText}`;
      throw new Error(errorMessage);
    } catch (e) {
      throw new Error(`Erro no servidor: ${response.status} ${response.statusText}. A resposta não foi um JSON válido, o que geralmente indica um erro no PHP. Verifique o log no console acima para ver o corpo da resposta e os logs de erro do XAMPP/Apache.`);
    }
  }

  try {
    return JSON.parse(responseText);
  } catch (e) {
    throw new Error('A resposta do servidor foi bem-sucedida, mas o formato não é um JSON válido. Verifique o log do console.');
  }
}

const login = async (email, password_sent) => {
  const response = await fetch(`${API_BASE_URL}/login.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: password_sent }),
  });
  return handleResponse(response);
};

const register = async (name, email, password_sent) => {
  const response = await fetch(`${API_BASE_URL}/register.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password: password_sent }),
  });
  return handleResponse(response);
};

const getResumes = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/get_resumes.php?userId=${userId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await handleResponse(response);
  return data.resumes || [];
};

const saveResume = async (resume, userId) => {
  const response = await fetch(`${API_BASE_URL}/save_resume.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resume, userId }),
  });
  return handleResponse(response);
};

const deleteResume = async (id, userId) => {
  const response = await fetch(`${API_BASE_URL}/delete_resume.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resumeId: id, userId }),
  });
  return handleResponse(response);
};

// --- Icon Components ---
const UserIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const BriefcaseIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const AcademicCapIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path d="M12 14l9-5-9-5-9 5 9 5z" />
    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" />
  </svg>
);
const SparklesIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L10 16l-4 4 4-4 3.293-3.293a1 1 0 011.414 0l2.293 2.293m-3.586 3.586l1.414-1.414" />
  </svg>
);
const TrashIcon = ({ className = 'w-5 h-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);
const ListIcon = ({ className = 'w-5 h-5' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);
const ArrowRightIcon = ({ className = 'w-5 h-5' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
);
const LockIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);
const CreditCardIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);
const CheckCircleIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const DownloadIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);
const ShieldCheckIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.917l9-3.75 9 3.75c-1.036-.833-2.008-1.878-2.882-3.043A11.952 11.952 0 0112 10c0-1.217.223-2.403.618-3.516z" />
  </svg>
);
const PencilSquareIcon = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
);
// Fix: Add React.FC type to allow `key` prop when mapping.
const StarIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24" strokeWidth={0}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
  </svg>
);
const UserCircleIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const ArrowLeftOnRectangleIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
  </svg>
);
const LogoIcon = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className={className}>
        <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#3b82f6', stopOpacity: 1}} />
            </linearGradient>
        </defs>
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="url(#logoGradient)"/>
        <path d="M12 12.5C11.33 12.5 10.74 12.23 10.32 11.78L7.5 8.5L8.91 7.09L11.5 9.97C11.79 10.29 12.21 10.29 12.5 9.97L15.09 7.09L16.5 8.5L13.68 11.78C13.26 12.23 12.67 12.5 12 12.5Z" fill="white"/>
        <path d="M12 17.5C11.33 17.5 10.74 17.23 10.32 16.78L7.5 13.5L8.91 12.09L11.5 14.97C11.79 15.29 12.21 15.29 12.5 14.97L15.09 12.09L16.5 13.5L13.68 16.78C13.26 17.23 12.67 17.5 12 17.5Z" fill="white"/>
    </svg>
);
const DocumentDuplicateIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);
const UsersIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const ChartBarIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);
const EnvelopeIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const PhoneIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const MapPinIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const TemplateIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 5v14a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H6a2 2 0 00-2 2zm0 0L12 12l8-7" />
  </svg>
);
const BrainIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6M9 12h6m-6 4h6m2 4H7a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1.5a.5.5 0 00.5.5h1.5a2 2 0 012 2v10a2 2 0 01-2 2h-1.5a.5.5 0 00-.5.5V20a2 2 0 01-2 2zM9 8a3 3 0 013-3h0a3 3 0 013 3v0m-6 8a3 3 0 003 3h0a3 3 0 003-3v0" />
  </svg>
);
const UserCheckIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l2 2 4-4" />
  </svg>
);
const DocumentTextIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);
const CameraIcon = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);


// --- Main Components ---

const ProgressBar = ({ currentStep }) => {
  const steps = [
    { name: 'Dados Pessoais', icon: UserIcon },
    { name: 'Experiência', icon: BriefcaseIcon },
    { name: 'Formação', icon: AcademicCapIcon },
    { name: 'Habilidades', icon: SparklesIcon },
  ];

  return (
    <div className="w-full px-4 sm:px-0">
      <div className="relative flex justify-between items-center" role="navigation" aria-label="Progresso do formulário">
        <div className="absolute left-0 top-1/2 w-full h-0.5 bg-gray-700 transform -translate-y-1/2" aria-hidden="true"></div>
        <div 
            className="absolute left-0 top-1/2 h-0.5 bg-white transform -translate-y-1/2 transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            aria-hidden="true"
        ></div>
        {steps.map((step, index) => {
          const stepIndex = index + 1;
          const isCompleted = stepIndex < currentStep;
          const isCurrent = stepIndex === currentStep;
          return (
            <div key={step.name} className="z-10 flex flex-col items-center">
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300
                  ${isCurrent ? 'bg-white text-black scale-110 shadow-lg shadow-white/20' : ''}
                  ${isCompleted ? 'bg-gray-600 text-white' : ''}
                  ${!isCurrent && !isCompleted ? 'bg-gray-800 border-2 border-gray-700 text-gray-500' : ''}
                `}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <step.icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <p className={`mt-2 text-xs sm:text-sm text-center font-medium ${isCurrent ? 'text-white font-semibold' : 'text-gray-400'}`}>
                {step.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Header = ({ onNavigate, currentUser, onLogout }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="absolute top-0 left-0 right-0 z-20 print:hidden bg-black/30 backdrop-blur-lg border-b border-white/5">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-3 group">
            <div className="w-10 h-10 flex items-center justify-center">
                <LogoIcon className="w-10 h-10 text-white" />
            </div>
            <div className="pt-1">
                <span className="text-xl font-bold text-white text-left">MeuCurrículo Pro</span>
                <p className="text-xs text-gray-400 text-left">O currículo que abre portas.</p>
            </div>
          </button>
          
          <div className="flex items-center gap-4">
             <button
              onClick={() => onNavigate('plans')}
              className="group relative hidden sm:inline-flex h-10 items-center justify-center overflow-hidden rounded-md bg-white/5 px-4 font-medium text-white/80 transition-all duration-300 hover:text-white hover:bg-white/10"
            >
                <span>Planos</span>
            </button>
            <button
              onClick={() => onNavigate('history')}
              className="group relative hidden sm:inline-flex h-10 items-center justify-center overflow-hidden rounded-md bg-white/5 px-4 font-medium text-white/80 transition-all duration-300 hover:text-white hover:bg-white/10"
            >
                <div className='flex items-center gap-2'>
                    <ListIcon className="w-5 h-5" />
                    <span>Meus Currículos</span>
                </div>
            </button>
            {currentUser ? (
              <div className="relative" ref={dropdownRef}>
                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center gap-2 p-1 rounded-full hover:bg-white/10 transition-colors">
                    {currentUser.photoUrl ? (
                      <img src={currentUser.photoUrl} alt="Foto do perfil" className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <UserCircleIcon className="w-8 h-8 text-gray-400" />
                    )}
                    <span className="hidden md:inline text-sm font-medium text-white">{currentUser.name}</span>
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-900/80 backdrop-blur-lg border border-white/10 rounded-lg shadow-xl animate-fade-in py-1">
                    <button 
                      onClick={() => { onNavigate('profile'); setIsDropdownOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-white/10 transition-colors"
                    >
                      Meu Perfil
                    </button>
                    <button 
                      onClick={() => { onLogout(); setIsDropdownOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/10 transition-colors flex items-center gap-2"
                    >
                      <ArrowLeftOnRectangleIcon className="w-5 h-5" />
                      Sair
                    </button>
                  </div>
                )}
              </div>
            ) : (
                 <button
                    onClick={() => onNavigate('login')}
                    className="group relative inline-flex h-10 items-center justify-center overflow-hidden rounded-md bg-white px-5 font-medium text-black transition-all duration-300 hover:scale-105"
                    >
                    <span>Entrar</span>
                </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

const HomeScreen = ({ onStart, onShowHistory }) => {
  const testimonials = [
    { name: 'Juliana S.', role: 'Desenvolvedora Front-end', text: '“Consegui meu primeiro emprego na área de TI com um currículo feito aqui. A aparência profissional fez toda a diferença na entrevista!”', rating: 5 },
    { name: 'Marcos R.', role: 'Gerente de Projetos', text: '“Plataforma intuitiva e rápida. Em menos de 15 minutos, meu currículo estava pronto, atualizado e com um visual incrível. Recomendo!”', rating: 5 },
    { name: 'Carla M.', role: 'Designer UX/UI', text: '“Finalmente um app que entende de design. O modelo é limpo, moderno e destaca as informações mais importantes. Vale muito a pena.”', rating: 5 }
  ];

  return (
    <div className="relative isolate overflow-hidden">
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 pt-28 pb-16">
            <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 bg-gray-800/30 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 text-sm font-medium text-gray-300 mb-6 shadow-sm">
                    <SparklesIcon className="w-4 h-4 text-fuchsia-400" />
                    O currículo que abre portas para seu futuro
                </div>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white">
                    Impressione recrutadores{' '}
                    <span className="bg-gradient-to-r from-fuchsia-500 to-blue-500 text-transparent bg-clip-text">com um currículo</span>
                    <br className="sm:hidden" />{' '}de impacto
                </h1>
                <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
                    Nossa plataforma cria um documento profissional e elegante, projetado para destacar suas qualidades e garantir que você seja notado.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
                    <button onClick={onStart} className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-white text-gray-900 font-bold py-3 px-6 rounded-lg shadow-lg hover:scale-105 hover:shadow-white/20 transition-all focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50 glow-on-hover">
                        Criar Meu Currículo
                        <ArrowRightIcon className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button onClick={onShowHistory} className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-white/5 backdrop-blur-sm text-gray-300 font-bold py-3 px-6 rounded-lg shadow-lg border border-white/10 hover:bg-white/10 hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-opacity-50">
                       <ListIcon className="w-5 h-5" />
                        Ver Meus Currículos
                    </button>
                </div>
            </div>
        </div>
        
        <section className="pb-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                <div className="bg-gray-900/30 backdrop-blur-lg border border-white/10 rounded-xl p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                        <div className="flex flex-col items-center p-4">
                            <DocumentDuplicateIcon className="w-8 h-8 text-fuchsia-400 mb-2" />
                            <p className="text-3xl font-bold text-white">50.000+</p>
                            <p className="text-sm text-gray-400">Currículos Criados</p>
                        </div>
                        <div className="flex flex-col items-center p-4">
                            <UsersIcon className="w-8 h-8 text-fuchsia-400 mb-2" />
                            <p className="text-3xl font-bold text-white">15.000+</p>
                            <p className="text-sm text-gray-400">Usuários Satisfeitos</p>
                        </div>
                        <div className="flex flex-col items-center p-4">
                            <ChartBarIcon className="w-8 h-8 text-fuchsia-400 mb-2" />
                            <p className="text-3xl font-bold text-white">98%</p>
                            <p className="text-sm text-gray-400">Índice de Sucesso</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="py-16 bg-black/20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center group">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-fuchsia-600/20 to-blue-600/20 rounded-xl border border-white/10 transition-transform group-hover:scale-110">
                            <PencilSquareIcon className="w-8 h-8 text-fuchsia-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Fácil e Rápido</h3>
                        <p className="text-gray-400 mt-2">Preencha suas informações em um formulário intuitivo e veja a mágica acontecer.</p>
                    </div>
                    <div className="flex flex-col items-center group">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-fuchsia-600/20 to-blue-600/20 rounded-xl border border-white/10 transition-transform group-hover:scale-110">
                            <CheckCircleIcon className="w-8 h-8 text-fuchsia-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Design Profissional</h3>
                        <p className="text-gray-400 mt-2">Layouts modernos e aprovados por recrutadores para causar a melhor primeira impressão.</p>
                    </div>
                    <div className="flex flex-col items-center group">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-fuchsia-600/20 to-blue-600/20 rounded-xl border border-white/10 transition-transform group-hover:scale-110">
                            <DownloadIcon className="w-8 h-8 text-fuchsia-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Pronto para Download</h3>
                        <p className="text-gray-400 mt-2">Exporte seu currículo em PDF de alta qualidade, pronto para enviar e conquistar.</p>
                    </div>
                </div>
            </div>
        </section>

        <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-10">O que nossos usuários dizem</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-gray-900/50 border border-white/10 rounded-xl p-6 flex flex-col">
                            <div className="flex items-center mb-2">
                                {[...Array(testimonial.rating)].map((_, i) => <StarIcon key={i} className="w-5 h-5 text-yellow-400" />)}
                            </div>
                            <p className="text-gray-300 flex-grow">{testimonial.text}</p>
                            <div className="mt-4">
                                <p className="font-bold text-white">{testimonial.name}</p>
                                <p className="text-sm text-gray-500">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </div>
  );
};

const ResumeForm = ({ data, onDataChange, onSave, onCancel }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  const itemsContainerRef = useRef(null);
  
  useEffect(() => {
    if (itemsContainerRef.current) {
        const lastChild = itemsContainerRef.current.lastElementChild;
        if(lastChild) {
            lastChild.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }
    }
  }, [data.experience.length, data.education.length]);

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    onDataChange({ ...data, personalData: { ...data.personalData, [name]: value } });
  };
  
  const handleDynamicChange = (e, index, field) => {
    const { name, value } = e.target;
    const list = [...data[field]];
    list[index] = { ...list[index], [name]: value };
    onDataChange({ ...data, [field]: list });
  };

  const addDynamicItem = (field, newItem) => {
    onDataChange({ ...data, [field]: [...data[field], newItem] });
  };

  const removeDynamicItem = (index, field) => {
    onDataChange({ ...data, [field]: data[field].filter((_, i) => i !== index) });
  };
  
  const handleCommaSeparatedChange = (e, field) => {
     onDataChange({ ...data, [field]: e.target.value.split(',').map(s => s.trim()) });
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));
  
  const renderStep = () => {
    switch(currentStep) {
      case 1: return (
          <div className="space-y-4 animate-fade-in">
            <h3 className="text-2xl font-semibold text-gray-100">Dados Pessoais e Objetivo</h3>
            <input type="text" name="name" placeholder="Nome Completo" value={data.personalData.name} onChange={handlePersonalChange} className={commonInputClasses} required />
            <input type="email" name="email" placeholder="E-mail" value={data.personalData.email} onChange={handlePersonalChange} className={commonInputClasses} required />
            <input type="tel" name="phone" placeholder="Telefone" value={data.personalData.phone} onChange={handlePersonalChange} className={commonInputClasses} required />
            <input type="text" name="address" placeholder="Endereço (Opcional)" value={data.personalData.address} onChange={handlePersonalChange} className={commonInputClasses} />
            <input type="text" name="role" placeholder="Cargo Desejado" value={data.personalData.role} onChange={handlePersonalChange} className={commonInputClasses} required />
            <textarea name="objective" placeholder="Objetivo Profissional" value={data.personalData.objective} onChange={handlePersonalChange} className={commonInputClasses} rows={4} required></textarea>
          </div>
        );
      case 2: return (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-semibold text-gray-100 mb-4">Experiência Profissional</h3>
            <div ref={itemsContainerRef}>
            {data.experience.map((exp, index) => (
              <div key={exp.id} className="p-4 border border-white/10 rounded-lg mb-4 space-y-3 bg-white/5 relative">
                <button type="button" onClick={() => removeDynamicItem(index, 'experience')} className="absolute top-3 right-3 text-red-500 hover:text-red-400 p-1 rounded-full hover:bg-red-500/10"><TrashIcon /></button>
                <input type="text" name="company" placeholder="Empresa" value={exp.company} onChange={e => handleDynamicChange(e, index, 'experience')} className={commonInputClasses} />
                <input type="text" name="role" placeholder="Cargo" value={exp.role} onChange={e => handleDynamicChange(e, index, 'experience')} className={commonInputClasses} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" name="startDate" placeholder="Data de Início (ex: Jan 2020)" value={exp.startDate} onChange={e => handleDynamicChange(e, index, 'experience')} className={commonInputClasses} />
                  <input type="text" name="endDate" placeholder="Data de Fim (ex: Dez 2022)" value={exp.endDate} onChange={e => handleDynamicChange(e, index, 'experience')} className={commonInputClasses} />
                </div>
                <textarea name="description" placeholder="Descrição das atividades" value={exp.description} onChange={e => handleDynamicChange(e, index, 'experience')} className={commonInputClasses} rows={3}></textarea>
              </div>
            ))}
            </div>
            <button type="button" onClick={() => addDynamicItem('experience', { id: Date.now().toString(), company: '', role: '', startDate: '', endDate: '', description: '' })} className="mt-2 text-fuchsia-400 font-semibold hover:text-fuchsia-300 transition-colors">+ Adicionar Experiência</button>
          </div>
        );
      case 3: return (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-semibold text-gray-100 mb-4">Formação Acadêmica</h3>
            <div ref={itemsContainerRef}>
            {data.education.map((edu, index) => (
              <div key={edu.id} className="p-4 border border-white/10 rounded-lg mb-4 space-y-3 bg-white/5 relative">
                 <button type="button" onClick={() => removeDynamicItem(index, 'education')} className="absolute top-3 right-3 text-red-500 hover:text-red-400 p-1 rounded-full hover:bg-red-500/10"><TrashIcon /></button>
                 <input type="text" name="institution" placeholder="Instituição" value={edu.institution} onChange={e => handleDynamicChange(e, index, 'education')} className={commonInputClasses} />
                 <input type="text" name="degree" placeholder="Curso/Grau" value={edu.degree} onChange={e => handleDynamicChange(e, index, 'education')} className={commonInputClasses} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" name="startDate" placeholder="Data de Início" value={edu.startDate} onChange={e => handleDynamicChange(e, index, 'education')} className={commonInputClasses} />
                  <input type="text" name="endDate" placeholder="Data de Fim" value={edu.endDate} onChange={e => handleDynamicChange(e, index, 'education')} className={commonInputClasses} />
                </div>
              </div>
            ))}
            </div>
            <button type="button" onClick={() => addDynamicItem('education', { id: Date.now().toString(), institution: '', degree: '', startDate: '', endDate: '' })} className="mt-2 text-fuchsia-400 font-semibold hover:text-fuchsia-300 transition-colors">+ Adicionar Formação</button>
          </div>
        );
      case 4: return (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-2xl font-semibold text-gray-100">Habilidades, Idiomas e Cursos</h3>
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Habilidades (separadas por vírgula)</label>
                <input type="text" name="skills" placeholder="Ex: React, Node.js, Liderança" value={data.skills.join(', ')} onChange={e => handleCommaSeparatedChange(e, 'skills')} className={commonInputClasses} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Idiomas (separados por vírgula)</label>
                <input type="text" name="languages" placeholder="Ex: Inglês Fluente, Espanhol Básico" value={data.languages.join(', ')} onChange={e => handleCommaSeparatedChange(e, 'languages')} className={commonInputClasses} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Cursos Complementares (separados por vírgula)</label>
                <input type="text" name="courses" placeholder="Ex: Scrum Master, AWS Certified Developer" value={data.courses.join(', ')} onChange={e => handleCommaSeparatedChange(e, 'courses')} className={commonInputClasses} />
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4">
      <div className="mb-12">
        <ProgressBar currentStep={currentStep} />
      </div>
      <div className="bg-gray-900/50 backdrop-blur-lg border border-white/10 p-6 sm:p-8 rounded-xl shadow-2xl shadow-black/20">
        <form onSubmit={(e) => { e.preventDefault(); onSave(); }}>
          {renderStep()}
          <div className="mt-8 flex justify-between items-center">
            {currentStep > 1 ? (
                <button type="button" onClick={prevStep} className="bg-white/10 border border-white/10 text-gray-300 font-bold py-2 px-6 rounded-lg hover:bg-white/20 transition-colors">Voltar</button>
             ) : (
                <button type="button" onClick={onCancel} className="bg-transparent border border-white/20 text-gray-300 font-bold py-2 px-6 rounded-lg hover:bg-white/10 transition-colors">Cancelar</button>
             )}
            
            {currentStep < totalSteps && <button type="button" onClick={nextStep} className="bg-white text-black font-bold py-2 px-6 rounded-lg hover:bg-gray-200 transition-colors">Próximo</button>}
            {currentStep === totalSteps && <button type="submit" className="bg-white text-black font-bold py-2 px-6 rounded-lg hover:bg-gray-200 transition-colors">Gerar Currículo</button>}
          </div>
        </form>
      </div>
    </div>
  );
};

const PreviewScreen = ({ resumeData, isUnlocked, onUnlock, onSaveAndFinish }) => {
  const { personalData, experience, education, skills, languages, courses } = resumeData;
  const handlePrint = () => window.print();

  // Fix: Add explicit types to local components to avoid issues with `children` prop.
  const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h3 className="text-sm font-bold text-blue-800 uppercase tracking-wider mb-3 border-b-2 border-blue-200 pb-1">{children}</h3>
  );
  // Fix: Add explicit types to local components to avoid issues with `children` prop.
  const SidebarSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-100 mb-2 border-b border-gray-600 pb-1">{title}</h4>
        {children}
    </div>
  );
  const LockedOverlay = () => (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-lg flex flex-col items-center justify-center z-10 p-4 text-center transition-all duration-300">
        <div className="p-8 bg-gray-900/50 border border-white/10 rounded-xl shadow-2xl flex flex-col items-center max-w-lg animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-fuchsia-500/20 flex items-center justify-center mb-4 border border-fuchsia-500/50">
                <LockIcon className="w-6 h-6 text-fuchsia-300" />
            </div>
            <h3 className="text-2xl font-bold text-white">Desbloqueie seu futuro profissional</h3>
            <p className="text-gray-400 mt-2">Seu currículo está pronto para impressionar. Faça um pagamento único e tenha acesso total.</p>
            <div className="text-left w-full my-6 space-y-2">
                <div className="flex items-center gap-3"><CheckCircleIcon className="w-5 h-5 text-green-400" /><span className="text-gray-300">Download em PDF de alta resolução</span></div>
                <div className="flex items-center gap-3"><CheckCircleIcon className="w-5 h-5 text-green-400" /><span className="text-gray-300">Salvar e editar quando quiser</span></div>
                <div className="flex items-center gap-3"><CheckCircleIcon className="w-5 h-5 text-green-400" /><span className="text-gray-300">Acesso vitalício ao seu currículo</span></div>
            </div>
            <button onClick={onUnlock} className="w-full bg-gradient-to-r from-fuchsia-500 to-blue-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:scale-105 hover:shadow-fuchsia-500/20 transition-all glow-on-hover">Desbloquear por R$ 2,99</button>
        </div>
    </div>
  );

  return (
    <div className="bg-black min-h-screen py-10 print:bg-white print:py-0">
      <div className="container mx-auto max-w-4xl px-4">
        {isUnlocked && (
           <div className="flex justify-center gap-4 mb-8 print:hidden animate-fade-in">
            <button onClick={handlePrint} className="bg-white text-black font-bold py-2 px-6 rounded-lg shadow-md hover:bg-gray-200 transition-all">Baixar como PDF</button>
            <button onClick={onSaveAndFinish} className="bg-gray-700 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-gray-600 transition-all">Salvar e Concluir</button>
          </div>
        )}
        <div className="relative">
            {!isUnlocked && <LockedOverlay />}
            <div id="resume-preview" className={`bg-white shadow-2xl print:shadow-none aspect-[1/1.414] w-full transition-all duration-300 flex ${!isUnlocked ? 'blur-md' : ''}`}>
                <aside className="w-1/3 bg-gray-800 text-white p-6 print:bg-gray-800">
                    <div className="space-y-6">
                        <SidebarSection title="Contato">
                            <div className="space-y-2 text-xs">
                                <div className="flex items-center gap-2"><EnvelopeIcon className="w-4 h-4 text-gray-400" /><span>{personalData.email || 'seu@email.com'}</span></div>
                                <div className="flex items-center gap-2"><PhoneIcon className="w-4 h-4 text-gray-400" /><span>{personalData.phone || '(00) 12345-6789'}</span></div>
                                {personalData.address && <div className="flex items-start gap-2"><MapPinIcon className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" /><span>{personalData.address}</span></div>}
                            </div>
                        </SidebarSection>
                        {skills.filter(s => s.trim()).length > 0 && <SidebarSection title="Habilidades"><ul className="space-y-1 text-xs list-inside">{skills.map((skill, i) => <li key={i}>{skill}</li>)}</ul></SidebarSection>}
                        {languages.filter(l => l.trim()).length > 0 && <SidebarSection title="Idiomas"><ul className="space-y-1 text-xs">{languages.map((lang, i) => <li key={i}>{lang}</li>)}</ul></SidebarSection>}
                        {courses.filter(c => c.trim()).length > 0 && <SidebarSection title="Cursos"><ul className="space-y-1 text-xs">{courses.map((course, i) => <li key={i}>{course}</li>)}</ul></SidebarSection>}
                    </div>
                </aside>
                <main className="w-2/3 p-8">
                    <header className="text-left mb-6">
                        <h1 className="text-4xl font-bold text-gray-800">{personalData.name || 'Nome Completo'}</h1>
                        <h2 className="text-xl font-light text-blue-700 mt-1">{personalData.role || 'Cargo Desejado'}</h2>
                    </header>
                    <section><SectionTitle>Objetivo</SectionTitle><p className="text-gray-700 text-sm">{personalData.objective || 'Seu objetivo profissional...'}</p></section>
                    {experience.length > 0 && <section className="mt-6"><SectionTitle>Experiência Profissional</SectionTitle>{experience.map(exp => (<div key={exp.id} className="mb-4"><div className="flex justify-between items-baseline"><h4 className="font-semibold text-gray-800">{exp.role}</h4><p className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</p></div><p className="text-sm text-gray-600 italic">{exp.company}</p><p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{exp.description}</p></div>))}</section>}
                    {education.length > 0 && <section className="mt-6"><SectionTitle>Formação Acadêmica</SectionTitle>{education.map(edu => (<div key={edu.id} className="mb-3"><div className="flex justify-between items-baseline"><h4 className="font-semibold text-gray-800">{edu.degree}</h4><p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</p></div><p className="text-sm text-gray-600 italic">{edu.institution}</p></div>))}</section>}
                </main>
            </div>
        </div>
      </div>
    </div>
  );
};

const MyResumesScreen = ({ resumes, user, onView, onDelete, onAddNew }) => (
    <div className="container mx-auto max-w-4xl py-8 px-4">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
            <h1 className="text-3xl font-bold text-gray-100">Meus Currículos</h1>
            <button onClick={onAddNew} className="bg-white text-black font-bold py-2 px-5 rounded-lg shadow-md hover:bg-gray-200 transition-colors">Criar Novo</button>
        </div>
        <p className="text-gray-400">Olá, <span className="font-semibold text-gray-300">{user.email}</span>! Aqui estão seus documentos salvos.</p>
      </div>
      {resumes.length === 0 ? (
        <div className="text-center bg-gray-900/50 border border-white/10 p-10 rounded-lg shadow-md">
          <p className="text-gray-400">Você ainda não tem nenhum currículo salvo.</p>
          <p className="text-gray-500 text-sm mt-2">Clique em "Criar Novo" para começar.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {resumes.map(resume => (
            <div key={resume.id} className="bg-gray-900/50 border border-white/10 backdrop-blur-sm p-5 rounded-lg shadow-lg flex justify-between items-center transition-all hover:border-white/20">
              <div>
                <h2 className="font-semibold text-lg text-gray-100">{resume.personalData.name || 'Currículo sem nome'}</h2>
                <p className="text-sm text-gray-400">{resume.personalData.role || 'Cargo não definido'}</p>
                <p className="text-xs text-gray-500 mt-1">Salvo em: {new Date(resume.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-4">
                <button onClick={() => onView(resume.id)} className="text-white font-medium hover:underline">Visualizar</button>
                <button onClick={() => onDelete(resume.id)} className="text-red-500 hover:text-red-400 p-2 rounded-full hover:bg-red-500/10 transition-colors"><TrashIcon /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
);

const PaymentScreen = ({ onPaymentSuccess, onBack }) => {
    const handlePayment = (e) => {
        e.preventDefault();
        onPaymentSuccess();
    };
    return (
        <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in">
            <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-2xl shadow-black/20">
                <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold text-white">Pagamento Seguro</h2>
                    <p className="text-gray-400 mt-2">Você está a um passo de seu novo currículo.</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-lg mb-6">
                    <div className="flex justify-between items-center"><span className="text-gray-300">MeuCurrículo Pro - Acesso Total</span><span className="font-bold text-white">R$ 2,99</span></div>
                    <p className="text-xs text-gray-500 mt-1">Pagamento único. Acesso vitalício.</p>
                </div>
                <form onSubmit={handlePayment}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Número do Cartão</label>
                            <div className="relative"><input type="text" placeholder="**** **** **** 1234" className={`${commonInputClasses} pl-10`} required pattern="[\d ]{16,22}" maxLength={19} inputMode="numeric" /><CreditCardIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" /></div>
                        </div>
                        <div><label className="block text-sm font-medium text-gray-400 mb-2">Nome no Cartão</label><input type="text" placeholder="Seu Nome Completo" className={commonInputClasses} required /></div>
                        <div className="grid grid-cols-2 gap-4">
                            <div><label className="block text-sm font-medium text-gray-400 mb-2">Validade (MM/AA)</label><input type="text" placeholder="MM/AA" className={commonInputClasses} required pattern="\d{2}/\d{2}" maxLength={5} /></div>
                            <div><label className="block text-sm font-medium text-gray-400 mb-2">CVC</label><input type="text" placeholder="123" className={commonInputClasses} required pattern="\d{3,4}" maxLength={4} inputMode="numeric" /></div>
                        </div>
                    </div>
                    <div className="mt-8"><button type="submit" className="w-full bg-gradient-to-r from-fuchsia-500 to-blue-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:scale-105 hover:shadow-fuchsia-500/20 transition-all glow-on-hover">Pagar e Desbloquear Currículo</button></div>
                    <div className="text-center mt-4"><button type="button" onClick={onBack} className="text-gray-500 hover:text-gray-400 text-sm font-medium transition-colors">Voltar</button></div>
                </form>
                <div className="flex items-center justify-center gap-2 mt-6 text-sm text-green-400/80"><ShieldCheckIcon className="w-5 h-5" /><span>Pagamento 100% Seguro</span></div>
            </div>
        </div>
    );
};

const LoginScreen = ({ onLoginSuccess, onNavigateToRegister }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        const trimmedEmail = email.trim();
        const trimmedPassword = password.trim();
        if (!/\S+@\S+\.\S+/.test(trimmedEmail)) {
            setError("Por favor, insira um e-mail válido.");
            setIsLoading(false);
            return;
        }
        try {
            const user = await login(trimmedEmail, trimmedPassword);
            onLoginSuccess(user);
        } catch (err) {
            setError(err.message || "Ocorreu um erro ao tentar fazer login. Verifique o console para mais detalhes.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in">
            <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-2xl shadow-black/20">
                <div className="text-center mb-8"><h2 className="text-3xl font-bold text-white">Bem-vindo de volta!</h2><p className="text-gray-400 mt-2">Acesse sua conta para continuar.</p></div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div><label className="block text-sm font-medium text-gray-400 mb-2">E-mail</label><input type="email" placeholder="seu@email.com" className={commonInputClasses} value={email} onChange={(e) => setEmail(e.target.value)} required disabled={isLoading} /></div>
                    <div><label className="block text-sm font-medium text-gray-400 mb-2">Senha</label><input type="password" placeholder="••••••••" className={commonInputClasses} value={password} onChange={(e) => setPassword(e.target.value)} required disabled={isLoading} /></div>
                    {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                    <div><button type="submit" className="w-full bg-white text-black font-bold py-3 px-8 rounded-lg shadow-lg hover:scale-105 transition-all glow-on-hover mt-2 disabled:opacity-50 disabled:cursor-not-allowed" disabled={isLoading}>{isLoading ? 'Entrando...' : 'Entrar'}</button></div>
                </form>
                <div className="text-center mt-6"><p className="text-gray-500">Não tem uma conta?{' '}<button onClick={onNavigateToRegister} className="font-semibold text-fuchsia-400 hover:text-fuchsia-300 transition-colors">Cadastre-se</button></p></div>
            </div>
        </div>
    );
};

const RegisterScreen = ({ onRegisterSuccess, onNavigateToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedPassword = password.trim();
        const trimmedConfirmPassword = confirmPassword.trim();
        if (trimmedName.length < 2) { setError("Por favor, insira seu nome completo."); setIsLoading(false); return; }
        if (!/\S+@\S+\.\S+/.test(trimmedEmail)) { setError("Por favor, insira um e-mail válido."); setIsLoading(false); return; }
        if (trimmedPassword.length < 6) { setError("A senha deve ter pelo menos 6 caracteres."); setIsLoading(false); return; }
        if (trimmedPassword !== trimmedConfirmPassword) { setError("As senhas não coincidem."); setIsLoading(false); return; }
        
        try {
            const data = await register(trimmedName, trimmedEmail, trimmedPassword);
            if (data.success) onRegisterSuccess({ email: trimmedEmail });
            else setError(data.message || "Ocorreu um erro no cadastro.");
        } catch (err) {
            setError(err.message || "Ocorreu um erro ao tentar se cadastrar. Verifique o console para mais detalhes.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in">
            <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-2xl shadow-black/20">
                <div className="text-center mb-8"><h2 className="text-3xl font-bold text-white">Crie sua Conta</h2><p className="text-gray-400 mt-2">Salve seus currículos e acesse de qualquer lugar.</p></div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div><label className="block text-sm font-medium text-gray-400 mb-2">Nome Completo</label><input type="text" placeholder="Seu nome" className={commonInputClasses} value={name} onChange={(e) => setName(e.target.value)} required disabled={isLoading} /></div>
                    <div><label className="block text-sm font-medium text-gray-400 mb-2">E-mail</label><input type="email" placeholder="seu@email.com" className={commonInputClasses} value={email} onChange={(e) => setEmail(e.target.value)} required disabled={isLoading} /></div>
                    <div><label className="block text-sm font-medium text-gray-400 mb-2">Senha</label><input type="password" placeholder="Mínimo 6 caracteres" className={commonInputClasses} value={password} onChange={(e) => setPassword(e.target.value)} required disabled={isLoading} /></div>
                    <div><label className="block text-sm font-medium text-gray-400 mb-2">Confirme a Senha</label><input type="password" placeholder="Repita a senha" className={commonInputClasses} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required disabled={isLoading} /></div>
                    {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                    <div><button type="submit" className="w-full bg-white text-black font-bold py-3 px-8 rounded-lg shadow-lg hover:scale-105 transition-all glow-on-hover mt-2 disabled:opacity-50 disabled:cursor-not-allowed" disabled={isLoading}>{isLoading ? 'Criando conta...' : 'Criar Conta'}</button></div>
                </form>
                <div className="text-center mt-6"><p className="text-gray-500">Já tem uma conta?{' '}<button onClick={onNavigateToLogin} className="font-semibold text-fuchsia-400 hover:text-fuchsia-300 transition-colors">Faça login</button></p></div>
            </div>
        </div>
    );
};

const ProfileScreen = ({ user, onUpdateProfile, onBack }) => {
  const [name, setName] = useState(user.name);
  const [photoPreview, setPhotoPreview] = useState(user.photoUrl || null);
  
  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateProfile({ ...user, name, photoUrl: photoPreview || undefined });
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in">
      <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-2xl shadow-black/20">
        <div className="text-center mb-8"><h2 className="text-3xl font-bold text-white">Meu Perfil</h2><p className="text-gray-400 mt-2">Atualize suas informações.</p></div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center">
            <div className="relative w-32 h-32 mb-4">
              {photoPreview ? <img src={photoPreview} alt="Prévia do perfil" className="w-full h-full rounded-full object-cover" /> : <UserCircleIcon className="w-full h-full text-gray-600" />}
              <label htmlFor="photo-upload" className="absolute bottom-0 right-0 bg-fuchsia-500 text-white p-2 rounded-full cursor-pointer hover:bg-fuchsia-600 transition-colors">
                <CameraIcon className="w-5 h-5" />
                <input id="photo-upload" type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
              </label>
            </div>
          </div>
          <div><label className="block text-sm font-medium text-gray-400 mb-2">Nome</label><input type="text" placeholder="Seu nome" className={commonInputClasses} value={name} onChange={(e) => setName(e.target.value)} required /></div>
          <div><label className="block text-sm font-medium text-gray-400 mb-2">E-mail</label><input type="email" value={user.email} className={`${commonInputClasses} bg-gray-800/60 cursor-not-allowed`} disabled /></div>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button type="button" onClick={onBack} className="w-full bg-white/10 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-white/20 transition-all">Voltar</button>
            <button type="submit" className="w-full bg-white text-black font-bold py-3 px-8 rounded-lg shadow-lg hover:scale-105 transition-all glow-on-hover">Salvar Alterações</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Fix: Add React.FC type to allow `key` prop when mapping.
const PlanCard: React.FC<{ plan: any; onSelect: () => void }> = ({ plan, onSelect }) => (
    <div className={`relative bg-gray-900/50 backdrop-blur-lg border ${plan.isPopular ? 'border-fuchsia-500' : 'border-white/10'} p-8 rounded-2xl shadow-2xl flex flex-col transition-transform hover:scale-105`}>
      {plan.isPopular && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-fuchsia-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase">Mais Popular</div>}
      <h3 className="text-2xl font-bold text-white text-center">{plan.name}</h3>
      <p className="text-center text-gray-400 mt-2">{plan.description}</p>
      <div className="text-center my-6"><span className="text-5xl font-extrabold text-white">{plan.price}</span><span className="text-gray-400">{plan.period || ''}</span></div>
      <ul className="space-y-4 flex-grow mb-8">{plan.features.map((feature, index) => (<li key={index} className="flex items-center gap-3"><feature.icon className="w-5 h-5 text-green-400" /><span>{feature.text}</span></li>))}</ul>
      <button onClick={onSelect} className={`w-full mt-auto font-bold py-3 px-8 rounded-lg shadow-lg transition-all glow-on-hover ${plan.isPopular ? 'bg-gradient-to-r from-fuchsia-500 to-blue-500 text-white hover:scale-105' : 'bg-white/10 text-white hover:bg-white/20'}`}>Selecionar Plano</button>
    </div>
);

const PlansScreen = ({ onSelectPlan }) => {
    const plans = [
        { name: 'Essencial', price: 'R$ 2,99', period: '/ Pagamento Único', description: 'O pontapé inicial para sua carreira.', features: [{ text: 'Currículo Profissional', icon: CheckCircleIcon }, { text: 'Download em PDF', icon: DownloadIcon }, { text: 'Salvar 1 Currículo', icon: CheckCircleIcon }], isPopular: false },
        { name: 'Avançado', price: 'R$ 9,99', period: '/mês', description: 'Para quem busca se destacar no mercado.', features: [{ text: 'Tudo do Essencial', icon: CheckCircleIcon }, { text: 'Múltiplos Modelos de Currículo', icon: TemplateIcon }, { text: 'Salvar até 10 Currículos', icon: CheckCircleIcon }, { text: 'Análise de currículo com IA', icon: BrainIcon }, { text: 'Suporte Prioritário', icon: CheckCircleIcon }], isPopular: true },
        { name: 'Executivo', price: 'R$ 19,99', period: '/mês', description: 'A solução completa para profissionais exigentes.', features: [{ text: 'Tudo do Avançado', icon: CheckCircleIcon }, { text: 'Currículos Ilimitados', icon: CheckCircleIcon }, { text: 'Revisão por Especialista (1/mês)', icon: UserCheckIcon }, { text: 'Gerador de Carta de Apresentação', icon: DocumentTextIcon }, { text: 'Consultoria de carreira (Beta)', icon: CheckCircleIcon }], isPopular: false }
    ];
    return (
        <div className="container mx-auto max-w-5xl py-8 px-4 animate-fade-in">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Escolha o plano que <span className="bg-gradient-to-r from-fuchsia-500 to-blue-500 text-transparent bg-clip-text">impulsiona</span> sua carreira</h1>
            <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Temos opções flexíveis para cada etapa da sua jornada profissional.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">{plans.map(plan => <PlanCard key={plan.name} plan={plan} onSelect={() => onSelectPlan(plan.name)} />)}</div>
        </div>
    );
};

// --- App.tsx ---
const createNewResume = () => ({
  id: '',
  personalData: { id: 'pd-' + Date.now(), name: '', email: '', phone: '', address: '', role: '', objective: '' },
  education: [],
  experience: [],
  skills: [],
  languages: [],
  courses: [],
  createdAt: new Date().toISOString(),
});

function App() {
  const [view, setView] = useState('home');
  const [activeResume, setActiveResume] = useState(null);
  const [initialFormState, setInitialFormState] = useState(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => {
    const fetchResumes = async () => {
      if (currentUser) {
        try {
          const data = await getResumes(currentUser.id);
          setResumes(data);
        } catch (error) {
          alert(`Erro ao buscar currículos: ${error.message}. Veja o console para detalhes.`);
          console.error('Erro ao buscar currículos:', error);
          setResumes([]);
        }
      } else {
        setResumes([]);
      }
    };
    fetchResumes();
  }, [currentUser]);

  const handleStartNew = () => {
    const newResume = createNewResume();
    setActiveResume(newResume);
    setInitialFormState(newResume);
    setIsUnlocked(false);
    setView('form');
  };
  
  const handleNavigation = (targetView) => {
    if (view === 'form' && activeResume && initialFormState) {
        if (JSON.stringify(activeResume) !== JSON.stringify(initialFormState)) {
            if(!window.confirm("Você tem certeza que quer sair? Todo o progresso não salvo será perdido.")) return;
        }
    }
    setActiveResume(null);
    setInitialFormState(null);
    if ((targetView === 'history' || targetView === 'profile') && !currentUser) {
        alert("Por favor, faça login para acessar esta área.");
        setView('login');
        return;
    }
    setView(targetView);
  }
  
  const handleCancelForm = () => handleNavigation('home');
  const handleSaveForm = () => setView('preview');
  const handleDataChange = (data) => setActiveResume(data);
  const handleGoToPayment = () => setView('payment');
  const handlePaymentSuccess = () => {
    setIsUnlocked(true);
    setView('preview');
  }

  const handleSaveAndFinish = async () => {
    if (!currentUser) {
        alert("Crie uma conta ou faça login para salvar seu currículo!");
        setPendingAction(() => () => handleSaveAndFinish());
        setView('login');
        return;
    }
    if (activeResume) {
        try {
            await saveResume(activeResume, currentUser.id);
            const updatedResumes = await getResumes(currentUser.id);
            setResumes(updatedResumes);
        } catch (error) {
            alert(`Erro ao salvar currículo: ${error.message}. Veja o console para detalhes.`);
            console.error(error);
            return;
        }
    }
    setActiveResume(null);
    setInitialFormState(null);
    setIsUnlocked(false);
    setView('history');
  };
  
  const handleViewResume = (id) => {
    const resumeToView = resumes.find(r => r.id === id);
    if (resumeToView) {
        setActiveResume(resumeToView);
        setIsUnlocked(true); 
        setView('preview');
    }
  }

  const handleDeleteResume = async (id) => {
      if (!currentUser) return;
      if(window.confirm("Tem certeza que deseja excluir este currículo?")) {
          try {
            const result = await deleteResume(id, currentUser.id);
            if (result.success) setResumes(resumes.filter(r => r.id !== id));
            else throw new Error('Erro ao excluir o currículo.');
          } catch(error) {
              alert(`Erro ao excluir: ${error.message}. Veja o console para detalhes.`);
              console.error(error);
          }
      }
  }
  
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    if (pendingAction) {
        pendingAction();
        setPendingAction(null);
    } else {
        setView('history');
    }
  };

  const handleRegisterSuccess = (user) => {
    alert("Cadastro realizado com sucesso! Faça o login para continuar.");
    setView('login');
  }

  const handleLogout = () => {
    setCurrentUser(null);
    setView('home');
  }

  const handleUpdateProfile = (updatedUser) => {
      setCurrentUser(updatedUser);
      alert("Perfil atualizado com sucesso!");
      setView('history');
  }

  const renderContent = () => {
    switch (view) {
      case 'home': return <HomeScreen onStart={handleStartNew} onShowHistory={() => handleNavigation('history')}/>;
      case 'form': return activeResume && <div className="pt-28 pb-16"><ResumeForm data={activeResume} onDataChange={handleDataChange} onSave={handleSaveForm} onCancel={handleCancelForm} /></div>;
      case 'preview': return activeResume && <PreviewScreen resumeData={activeResume} onSaveAndFinish={handleSaveAndFinish} isUnlocked={isUnlocked} onUnlock={handleGoToPayment} />;
      case 'payment': return <PaymentScreen onPaymentSuccess={handlePaymentSuccess} onBack={() => setView('preview')} />;
      case 'plans': return <div className="pt-28 pb-16"><PlansScreen onSelectPlan={() => alert('Plano selecionado!')} /></div>;
      case 'history': return currentUser && <div className="pt-28 pb-16"><MyResumesScreen user={currentUser} resumes={resumes} onView={handleViewResume} onDelete={handleDeleteResume} onAddNew={handleStartNew}/></div>
      case 'login': return <LoginScreen onLoginSuccess={handleLoginSuccess} onNavigateToRegister={() => setView('register')} />
      case 'register': return <RegisterScreen onRegisterSuccess={handleRegisterSuccess} onNavigateToLogin={() => setView('login')} />
      case 'profile': return currentUser && <div className="pt-28 pb-16"><ProfileScreen user={currentUser} onUpdateProfile={handleUpdateProfile} onBack={() => handleNavigation('history')} /></div>;
      default: return <HomeScreen onStart={handleStartNew} onShowHistory={() => handleNavigation('history')} />;
    }
  };

  return (
    <div className="min-h-screen font-sans bg-black text-gray-300">
       <div className="absolute top-0 left-0 w-full h-full bg-black -z-20"></div>
        <div className="aurora-bg absolute inset-0 overflow-hidden -z-10">
          <div className="absolute top-0 left-[-20%] w-[60%] h-[80%] rounded-full bg-fuchsia-600/30 blur-[150px]"></div>
          <div className="absolute bottom-0 right-[-20%] w-[60%] h-[80%] rounded-full bg-blue-600/30 blur-[150px]"></div>
        </div>
      <Header onNavigate={handleNavigation} currentUser={currentUser} onLogout={handleLogout} />
      <main>
        {renderContent()}
      </main>
    </div>
  );
}

// --- index.tsx (original content) ---
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
