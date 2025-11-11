import React from 'react';
import { CreditCardIcon } from './icons/CreditCardIcon';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';


interface PaymentScreenProps {
    onPaymentSuccess: () => void;
    onBack: () => void;
}

export const PaymentScreen: React.FC<PaymentScreenProps> = ({ onPaymentSuccess, onBack }) => {
    
    const commonInputClasses = "w-full p-3 bg-gray-900/50 border border-white/10 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-colors";

    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would integrate with a real payment gateway like Stripe or Mercado Pago.
        // For this demo, we'll just simulate a successful payment.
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
                    <div className="flex justify-between items-center">
                        <span className="text-gray-300">MeuCurrículo Pro - Acesso Total</span>
                        <span className="font-bold text-white">R$ 2,99</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Pagamento único. Acesso vitalício.</p>
                </div>
                
                <form onSubmit={handlePayment}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Número do Cartão</label>
                            <div className="relative">
                                <input type="text" placeholder="**** **** **** 1234" className={`${commonInputClasses} pl-10`} required pattern="[\d ]{16,22}" maxLength={19} inputMode="numeric" />
                                <CreditCardIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Nome no Cartão</label>
                            <input type="text" placeholder="Seu Nome Completo" className={commonInputClasses} required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Validade (MM/AA)</label>
                                <input type="text" placeholder="MM/AA" className={commonInputClasses} required pattern="\d{2}/\d{2}" maxLength={5} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">CVC</label>
                                <input type="text" placeholder="123" className={commonInputClasses} required pattern="\d{3,4}" maxLength={4} inputMode="numeric" />
                            </div>
                        </div>
                    </div>

                    <div className="mt-8">
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-fuchsia-500 to-blue-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:scale-105 hover:shadow-fuchsia-500/20 transition-all glow-on-hover"
                        >
                            Pagar e Desbloquear Currículo
                        </button>
                    </div>
                     <div className="text-center mt-4">
                        <button type="button" onClick={onBack} className="text-gray-500 hover:text-gray-400 text-sm font-medium transition-colors">
                            Voltar
                        </button>
                    </div>
                </form>

                <div className="flex items-center justify-center gap-2 mt-6 text-sm text-green-400/80">
                    <ShieldCheckIcon className="w-5 h-5" />
                    <span>Pagamento 100% Seguro</span>
                </div>
            </div>
        </div>
    );
};