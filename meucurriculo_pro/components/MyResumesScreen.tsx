import React from 'react';
import type { ResumeData, User } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface MyResumesScreenProps {
  resumes: ResumeData[];
  user: User;
  onView: (id: string) => void;
  onDelete: (id: string) => void;
  onAddNew: () => void;
}

export const MyResumesScreen: React.FC<MyResumesScreenProps> = ({ resumes, user, onView, onDelete, onAddNew }) => {
  return (
    <div className="container mx-auto max-w-4xl py-8 px-4">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
            <h1 className="text-3xl font-bold text-gray-100">Meus Currículos</h1>
            <button
            onClick={onAddNew}
            className="bg-white text-black font-bold py-2 px-5 rounded-lg shadow-md hover:bg-gray-200 transition-colors"
            >
            Criar Novo
            </button>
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
                <button
                  onClick={() => onView(resume.id)}
                  className="text-white font-medium hover:underline"
                >
                  Visualizar
                </button>
                <button
                  onClick={() => onDelete(resume.id)}
                  className="text-red-500 hover:text-red-400 p-2 rounded-full hover:bg-red-500/10 transition-colors"
                >
                  <TrashIcon />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};