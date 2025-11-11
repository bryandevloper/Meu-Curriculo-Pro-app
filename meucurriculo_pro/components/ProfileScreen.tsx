import React, { useState } from 'react';
import type { User } from '../types';
import { UserCircleIcon } from './icons/UserCircleIcon';
import { CameraIcon } from './icons/CameraIcon';

interface ProfileScreenProps {
  user: User;
  onUpdateProfile: (user: User) => void;
  onBack: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onUpdateProfile, onBack }) => {
  const [name, setName] = useState(user.name);
  const [photoPreview, setPhotoPreview] = useState<string | null>(user.photoUrl || null);
  
  const commonInputClasses = "w-full p-3 bg-gray-900/50 border border-white/10 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-colors";

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ ...user, name, photoUrl: photoPreview || undefined });
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in">
      <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-2xl shadow-black/20">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white">Meu Perfil</h2>
          <p className="text-gray-400 mt-2">Atualize suas informações.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center">
            <div className="relative w-32 h-32 mb-4">
              {photoPreview ? (
                <img src={photoPreview} alt="Prévia do perfil" className="w-full h-full rounded-full object-cover" />
              ) : (
                <UserCircleIcon className="w-full h-full text-gray-600" />
              )}
              <label htmlFor="photo-upload" className="absolute bottom-0 right-0 bg-fuchsia-500 text-white p-2 rounded-full cursor-pointer hover:bg-fuchsia-600 transition-colors">
                <CameraIcon className="w-5 h-5" />
                <input id="photo-upload" type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
              </label>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Nome</label>
            <input 
              type="text" 
              placeholder="Seu nome" 
              className={commonInputClasses} 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">E-mail</label>
            <input 
              type="email" 
              value={user.email}
              className={`${commonInputClasses} bg-gray-800/60 cursor-not-allowed`} 
              disabled 
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="button"
              onClick={onBack}
              className="w-full bg-white/10 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-white/20 transition-all"
            >
              Voltar
            </button>
            <button
              type="submit"
              className="w-full bg-white text-black font-bold py-3 px-8 rounded-lg shadow-lg hover:scale-105 transition-all glow-on-hover"
            >
              Salvar Alterações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};