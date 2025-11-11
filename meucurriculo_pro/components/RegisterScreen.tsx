import React, { useState } from 'react';
import { register } from '../api';

interface RegisterScreenProps {
    onRegisterSuccess: (user: { email: string }) => void;
    onNavigateToLogin: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ onRegisterSuccess, onNavigateToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const commonInputClasses = "w-full p-3 bg-gray-900/50 border border-white/10 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-colors";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedPassword = password.trim();
        const trimmedConfirmPassword = confirmPassword.trim();

        if (trimmedName.length < 2) {
            setError("Por favor, insira seu nome completo.");
            setIsLoading(false);
            return;
        }

        if (!/\S+@\S+\.\S+/.test(trimmedEmail)) {
            setError("Por favor, insira um e-mail válido.");
            setIsLoading(false);
            return;
        }

        if (trimmedPassword.length < 6) {
            setError("A senha deve ter pelo menos 6 caracteres.");
            setIsLoading(false);
            return;
        }
        
        if (trimmedPassword !== trimmedConfirmPassword) {
            setError("As senhas não coincidem.");
            setIsLoading(false);
            return;
        }
        
        try {
            const data = await register(trimmedName, trimmedEmail, trimmedPassword);

            if (data.success) {
                onRegisterSuccess({ email: trimmedEmail });
            } else {
                 setError(data.message || "Ocorreu um erro no cadastro.");
            }
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao tentar se cadastrar. Verifique o console para mais detalhes.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in">
            <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-2xl shadow-black/20">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white">Crie sua Conta</h2>
                    <p className="text-gray-400 mt-2">Salve seus currículos e acesse de qualquer lugar.</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Nome Completo</label>
                        <input 
                            type="text" 
                            placeholder="Seu nome" 
                            className={commonInputClasses} 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required 
                            disabled={isLoading}
                        />
                    </div>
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
                            placeholder="Mínimo 6 caracteres" 
                            className={commonInputClasses} 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                            disabled={isLoading}
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Confirme a Senha</label>
                        <input 
                            type="password" 
                            placeholder="Repita a senha" 
                            className={commonInputClasses} 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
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
                            {isLoading ? 'Criando conta...' : 'Criar Conta'}
                        </button>
                    </div>
                </form>

                <div className="text-center mt-6">
                    <p className="text-gray-500">
                        Já tem uma conta?{' '}
                        <button onClick={onNavigateToLogin} className="font-semibold text-fuchsia-400 hover:text-fuchsia-300 transition-colors">
                            Faça login
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};