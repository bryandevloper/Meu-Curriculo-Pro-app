import React from 'react';
import type { ResumeData } from '../types';
import { LockIcon } from './icons/LockIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { EnvelopeIcon } from './icons/EnvelopeIcon';
import { PhoneIcon } from './icons/PhoneIcon';
import { MapPinIcon } from './icons/MapPinIcon';

interface PreviewScreenProps {
  resumeData: ResumeData;
  isUnlocked: boolean;
  onUnlock: () => void;
  onSaveAndFinish: () => void;
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h3 className="text-sm font-bold text-blue-800 uppercase tracking-wider mb-3 border-b-2 border-blue-200 pb-1">{children}</h3>
);

const SidebarSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-100 mb-2 border-b border-gray-600 pb-1">{title}</h4>
        {children}
    </div>
);

export const PreviewScreen: React.FC<PreviewScreenProps> = ({ resumeData, isUnlocked, onUnlock, onSaveAndFinish }) => {
  const { personalData, experience, education, skills, languages, courses } = resumeData;
  
  const handlePrint = () => {
    window.print();
  };

  const LockedOverlay = () => (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-lg flex flex-col items-center justify-center z-10 p-4 text-center transition-all duration-300">
        <div className="p-8 bg-gray-900/50 border border-white/10 rounded-xl shadow-2xl flex flex-col items-center max-w-lg animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-fuchsia-500/20 flex items-center justify-center mb-4 border border-fuchsia-500/50">
                <LockIcon className="w-6 h-6 text-fuchsia-300" />
            </div>
            <h3 className="text-2xl font-bold text-white">Desbloqueie seu futuro profissional</h3>
            <p className="text-gray-400 mt-2">
                Seu currículo está pronto para impressionar. Faça um pagamento único e tenha acesso total.
            </p>
            
            <div className="text-left w-full my-6 space-y-2">
                <div className="flex items-center gap-3">
                    <CheckCircleIcon className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Download em PDF de alta resolução</span>
                </div>
                 <div className="flex items-center gap-3">
                    <CheckCircleIcon className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Salvar e editar quando quiser</span>
                </div>
                 <div className="flex items-center gap-3">
                    <CheckCircleIcon className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Acesso vitalício ao seu currículo</span>
                </div>
            </div>

            <button
                onClick={onUnlock}
                className="w-full bg-gradient-to-r from-fuchsia-500 to-blue-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:scale-105 hover:shadow-fuchsia-500/20 transition-all glow-on-hover"
            >
                Desbloquear por R$ 2,99
            </button>
        </div>
    </div>
  );

  return (
    <div className="bg-black min-h-screen py-10 print:bg-white print:py-0">
      <div className="container mx-auto max-w-4xl px-4">
        {isUnlocked && (
           <div className="flex justify-center gap-4 mb-8 print:hidden animate-fade-in">
            <button
              onClick={handlePrint}
              className="bg-white text-black font-bold py-2 px-6 rounded-lg shadow-md hover:bg-gray-200 transition-all"
            >
              Baixar como PDF
            </button>
            <button
              onClick={onSaveAndFinish}
              className="bg-gray-700 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-gray-600 transition-all"
            >
              Salvar e Concluir
            </button>
          </div>
        )}
        
        <div className="relative">
            {!isUnlocked && <LockedOverlay />}
            <div id="resume-preview" className={`bg-white shadow-2xl print:shadow-none aspect-[1/1.414] w-full transition-all duration-300 flex ${!isUnlocked ? 'blur-md' : ''}`}>
                {/* Sidebar */}
                <aside className="w-1/3 bg-gray-800 text-white p-6 print:bg-gray-800">
                    <div className="space-y-6">
                        <SidebarSection title="Contato">
                            <div className="space-y-2 text-xs">
                                <div className="flex items-center gap-2">
                                    <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                                    <span>{personalData.email || 'seu@email.com'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <PhoneIcon className="w-4 h-4 text-gray-400" />
                                    <span>{personalData.phone || '(00) 12345-6789'}</span>
                                </div>
                                {personalData.address && (
                                    <div className="flex items-start gap-2">
                                        <MapPinIcon className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                                        <span>{personalData.address}</span>
                                    </div>
                                )}
                            </div>
                        </SidebarSection>
                        
                        {skills.filter(s => s.trim()).length > 0 && (
                             <SidebarSection title="Habilidades">
                                <ul className="space-y-1 text-xs list-inside">
                                    {skills.map((skill, i) => <li key={i}>{skill}</li>)}
                                </ul>
                            </SidebarSection>
                        )}
                        
                        {languages.filter(l => l.trim()).length > 0 && (
                            <SidebarSection title="Idiomas">
                                <ul className="space-y-1 text-xs">
                                    {languages.map((lang, i) => <li key={i}>{lang}</li>)}
                                </ul>
                            </SidebarSection>
                        )}
                        
                        {courses.filter(c => c.trim()).length > 0 && (
                            <SidebarSection title="Cursos">
                                <ul className="space-y-1 text-xs">
                                    {courses.map((course, i) => <li key={i}>{course}</li>)}
                                </ul>
                            </SidebarSection>
                        )}
                    </div>
                </aside>

                {/* Main Content */}
                <main className="w-2/3 p-8">
                    <header className="text-left mb-6">
                        <h1 className="text-4xl font-bold text-gray-800">{personalData.name || 'Nome Completo'}</h1>
                        <h2 className="text-xl font-light text-blue-700 mt-1">{personalData.role || 'Cargo Desejado'}</h2>
                    </header>

                    <section>
                        <SectionTitle>Objetivo</SectionTitle>
                        <p className="text-gray-700 text-sm">{personalData.objective || 'Seu objetivo profissional...'}</p>
                    </section>
                    
                    {experience.length > 0 && (
                        <section className="mt-6">
                            <SectionTitle>Experiência Profissional</SectionTitle>
                            {experience.map(exp => (
                                <div key={exp.id} className="mb-4">
                                    <div className="flex justify-between items-baseline">
                                        <h4 className="font-semibold text-gray-800">{exp.role}</h4>
                                        <p className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</p>
                                    </div>
                                    <p className="text-sm text-gray-600 italic">{exp.company}</p>
                                    <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{exp.description}</p>
                                </div>
                            ))}
                        </section>
                    )}

                    {education.length > 0 && (
                        <section className="mt-6">
                            <SectionTitle>Formação Acadêmica</SectionTitle>
                            {education.map(edu => (
                                <div key={edu.id} className="mb-3">
                                    <div className="flex justify-between items-baseline">
                                        <h4 className="font-semibold text-gray-800">{edu.degree}</h4>
                                        <p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</p>
                                    </div>
                                    <p className="text-sm text-gray-600 italic">{edu.institution}</p>
                                </div>
                            ))}
                        </section>
                    )}
                </main>
            </div>
        </div>
      </div>
    </div>
  );
};