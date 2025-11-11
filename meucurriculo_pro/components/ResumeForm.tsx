import React, { useState, useRef, useEffect } from 'react';
import type { ResumeData, Education, Experience } from '../types';
import { ProgressBar } from './ProgressBar';
import { TrashIcon } from './icons/TrashIcon';

interface ResumeFormProps {
  data: ResumeData;
  onDataChange: (data: ResumeData) => void;
  onSave: () => void;
  onCancel: () => void;
}

export const ResumeForm: React.FC<ResumeFormProps> = ({ data, onDataChange, onSave, onCancel }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const itemsContainerRef = useRef<HTMLDivElement>(null);
  
  const commonInputClasses = "w-full p-3 bg-gray-900/50 border border-white/10 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-colors";

  useEffect(() => {
    // Scroll to the bottom of the list when a new item is added
    if (itemsContainerRef.current) {
        const lastChild = itemsContainerRef.current.lastElementChild;
        if(lastChild) {
            lastChild.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }
    }
  }, [data.experience.length, data.education.length]);


  const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onDataChange({
      ...data,
      personalData: { ...data.personalData, [name]: value },
    });
  };
  
  const handleDynamicChange = <T extends Education | Experience>(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, 
    index: number, 
    field: 'experience' | 'education'
  ) => {
    const { name, value } = e.target;
    const list = [...data[field] as T[]] as T[];
    list[index] = { ...list[index], [name]: value };
    onDataChange({ ...data, [field]: list });
  };

  const addDynamicItem = <T extends Education | Experience>(field: 'experience' | 'education', newItem: T) => {
    onDataChange({
      ...data,
      [field]: [...data[field] as T[], newItem]
    });
  };

  const removeDynamicItem = (index: number, field: 'experience' | 'education') => {
    onDataChange({
      ...data,
      [field]: (data[field] as any[]).filter((_, i) => i !== index)
    });
  };
  
  const handleCommaSeparatedChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'skills' | 'languages' | 'courses') => {
     onDataChange({ ...data, [field]: e.target.value.split(',').map(s => s.trim()) });
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));
  
  const renderStep = () => {
    switch(currentStep) {
      case 1:
        return (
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
      case 2:
        return (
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
      case 3:
        return (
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
      case 4:
        return (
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