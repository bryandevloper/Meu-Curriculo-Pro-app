import React, { useState, useEffect, useRef } from 'react';
import type { AppView, User } from '../types';
import { ListIcon } from './icons/ListIcon';
import { UserCircleIcon } from './icons/UserCircleIcon';
import { ArrowLeftOnRectangleIcon } from './icons/ArrowLeftOnRectangleIcon';
import { LogoIcon } from './icons/LogoIcon';

interface HeaderProps {
  onNavigate: (view: AppView) => void;
  currentUser: User | null;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentUser, onLogout }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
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