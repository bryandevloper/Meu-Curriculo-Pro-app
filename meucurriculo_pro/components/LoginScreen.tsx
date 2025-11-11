import React, { useState } from 'react';
import type { User } from '../types';
import { login } from '../api';

interface LoginScreenProps {
    onLoginSuccess: (user: User) => void;
    onNavigateToRegister: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onNavigateToRegister }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const commonInputClasses = "w-full p-3 bg-gray-900/50 border border-white/10 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-colors";

    const handleSubmit = async (e: React.FormEvent) => {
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
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao tentar fazer login. Verifique o console para mais detalhes.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in">
            <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-2xl shadow-black/20">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white">Bem-vindo de volta!</h2>
                    <p className="text-gray-400 mt-2">Acesse sua conta para continuar.</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">E-mail</label>
                        <input 
                            type="email" 
                            placeholder="seu@email.com" 
                            className={commonInputClasses} 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required 
                            disabled={isLoading}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Senha</label>
                        <input 
                            type="password" 
                            placeholder="••••••••" 
                            className={commonInputClasses} 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>
                    {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                    <div>
                        <button
                            type="submit"
                            className="w-full bg-white text-black font-bold py-3 px-8 rounded-lg shadow-lg hover:scale-105 transition-all glow-on-hover mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Entrando...' : 'Entrar'}
                        </button>
                    </div>
                </form>

                <div className="text-center mt-6">
                    <p className="text-gray-500">
                        Não tem uma conta?{' '}
                        <button onClick={onNavigateToRegister} className="font-semibold text-fuchsia-400 hover:text-fuchsia-300 transition-colors">
                            Cadastre-se
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};