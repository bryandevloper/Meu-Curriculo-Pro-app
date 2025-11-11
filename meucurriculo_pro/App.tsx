import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { ResumeForm } from './components/ResumeForm';
import { PreviewScreen } from './components/PreviewScreen';
import { MyResumesScreen } from './components/MyResumesScreen';
import { PaymentScreen } from './components/PaymentScreen';
import { LoginScreen } from './components/LoginScreen';
import { RegisterScreen } from './components/RegisterScreen';
import { PlansScreen } from './components/PlansScreen';
import { ProfileScreen } from './components/ProfileScreen';
import type { AppView, ResumeData, User } from './types';
import { getResumes, saveResume, deleteResume } from './api';

const createNewResume = (): ResumeData => ({
  id: '', // O backend deve gerar um ID ao salvar
  personalData: {
    id: 'pd-' + Date.now(),
    name: '',
    email: '',
    phone: '',
    address: '',
    role: '',
    objective: '',
  },
  education: [],
  experience: [],
  skills: [],
  languages: [],
  courses: [],
  createdAt: new Date().toISOString(),
});

function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeResume, setActiveResume] = useState<ResumeData | null>(null);
  const [initialFormState, setInitialFormState] = useState<ResumeData | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [resumes, setResumes] = useState<ResumeData[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  useEffect(() => {
    const fetchResumes = async () => {
      if (currentUser) {
        try {
          const data = await getResumes(currentUser.id);
          setResumes(data);
        } catch (error) {
          alert(`Erro ao buscar currículos: ${(error as Error).message}. Veja o console para detalhes.`);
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
  
  const handleNavigation = (targetView: AppView) => {
    if (view === 'form' && activeResume && initialFormState) {
        const isDirty = JSON.stringify(activeResume) !== JSON.stringify(initialFormState);
        if (isDirty) {
            if(!window.confirm("Você tem certeza que quer sair? Todo o progresso não salvo será perdido.")) {
                return; // User cancelled navigation
            }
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
  
  const handleCancelForm = () => {
    handleNavigation('home');
  }

  const handleSaveForm = () => {
    setView('preview');
  };

  const handleDataChange = (data: ResumeData) => {
    setActiveResume(data);
  };
  
  const handleGoToPayment = () => {
    setView('payment');
  }
  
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
            // Refetch resumes to update the list
            const updatedResumes = await getResumes(currentUser.id);
            setResumes(updatedResumes);
        } catch (error) {
            alert(`Erro ao salvar currículo: ${(error as Error).message}. Veja o console para detalhes.`);
            console.error(error);
            return;
        }
    }
    setActiveResume(null);
    setInitialFormState(null);
    setIsUnlocked(false);
    setView('history');
  };
  
  const handleViewResume = (id: string) => {
    const resumeToView = resumes.find(r => r.id === id);
    if (resumeToView) {
        setActiveResume(resumeToView);
        setIsUnlocked(true); 
        setView('preview');
    }
  }

  const handleDeleteResume = async (id: string) => {
      if (!currentUser) return;
      if(window.confirm("Tem certeza que deseja excluir este currículo?")) {
          try {
            const result = await deleteResume(id, currentUser.id);
            if (result.success) {
                setResumes(resumes.filter(r => r.id !== id));
            } else {
                throw new Error('Erro ao excluir o currículo.');
            }
          } catch(error) {
              alert(`Erro ao excluir: ${(error as Error).message}. Veja o console para detalhes.`);
              console.error(error);
          }
      }
  }
  
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    if (pendingAction) {
        pendingAction();
        setPendingAction(null);
    } else {
        setView('history');
    }
  };

  const handleRegisterSuccess = (user: {email: string}) => {
    alert("Cadastro realizado com sucesso! Faça o login para continuar.");
    setView('login');
  }

  const handleLogout = () => {
    setCurrentUser(null);
    setView('home');
  }

  const handleUpdateProfile = (updatedUser: User) => {
      // Em um app real, você faria uma chamada a API aqui.
      // Ex: await updateProfileOnApi(updatedUser);
      setCurrentUser(updatedUser);
      alert("Perfil atualizado com sucesso!");
      setView('history');
  }

  const renderContent = () => {
    switch (view) {
      case 'home':
        return <HomeScreen onStart={handleStartNew} onShowHistory={() => handleNavigation('history')}/>;
      case 'form':
        return activeResume && <div className="pt-28 pb-16"><ResumeForm data={activeResume} onDataChange={handleDataChange} onSave={handleSaveForm} onCancel={handleCancelForm} /></div>;
      case 'preview':
        return activeResume && <PreviewScreen resumeData={activeResume} onSaveAndFinish={handleSaveAndFinish} isUnlocked={isUnlocked} onUnlock={handleGoToPayment} />;
      case 'payment':
        return <PaymentScreen onPaymentSuccess={handlePaymentSuccess} onBack={() => setView('preview')} />;
      case 'plans':
        return <div className="pt-28 pb-16"><PlansScreen onSelectPlan={() => alert('Plano selecionado!')} /></div>;
      case 'history':
        return currentUser && <div className="pt-28 pb-16"><MyResumesScreen user={currentUser} resumes={resumes} onView={handleViewResume} onDelete={handleDeleteResume} onAddNew={handleStartNew}/></div>
      case 'login':
        return <LoginScreen onLoginSuccess={handleLoginSuccess} onNavigateToRegister={() => setView('register')} />
      case 'register':
        return <RegisterScreen onRegisterSuccess={handleRegisterSuccess} onNavigateToLogin={() => setView('login')} />
      case 'profile':
        return currentUser && <div className="pt-28 pb-16"><ProfileScreen user={currentUser} onUpdateProfile={handleUpdateProfile} onBack={() => handleNavigation('history')} /></div>;
      default:
        return <HomeScreen onStart={handleStartNew} onShowHistory={() => handleNavigation('history')} />;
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

export default App;