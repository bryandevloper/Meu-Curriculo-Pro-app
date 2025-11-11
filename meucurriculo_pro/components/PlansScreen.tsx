import React from 'react';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { TemplateIcon } from './icons/TemplateIcon';
import { BrainIcon } from './icons/BrainIcon';
import { UserCheckIcon } from './icons/UserCheckIcon';
import { DocumentTextIcon } from './icons/DocumentTextIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface PlansScreenProps {
  onSelectPlan: (plan: string) => void;
}

const PlanCard: React.FC<{
  plan: {
    name: string;
    price: string;
    period?: string;
    description: string;
    features: { text: string; icon: React.FC<{className?: string}> }[];
    isPopular?: boolean;
  };
  onSelect: () => void;
}> = ({ plan, onSelect }) => {
  return (
    <div
      className={`relative bg-gray-900/50 backdrop-blur-lg border ${
        plan.isPopular ? 'border-fuchsia-500' : 'border-white/10'
      } p-8 rounded-2xl shadow-2xl flex flex-col transition-transform hover:scale-105`}
    >
      {plan.isPopular && (
        <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-fuchsia-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase">
          Mais Popular
        </div>
      )}
      <h3 className="text-2xl font-bold text-white text-center">{plan.name}</h3>
      <p className="text-center text-gray-400 mt-2">{plan.description}</p>
      <div className="text-center my-6">
        <span className="text-5xl font-extrabold text-white">{plan.price}</span>
        <span className="text-gray-400">{plan.period || ''}</span>
      </div>
      <ul className="space-y-4 flex-grow mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <feature.icon className="w-5 h-5 text-green-400" />
            <span className="text-gray-300">{feature.text}</span>
          </li>
        ))}
      </ul>
      <button
        onClick={onSelect}
        className={`w-full mt-auto font-bold py-3 px-8 rounded-lg shadow-lg transition-all glow-on-hover ${
          plan.isPopular
            ? 'bg-gradient-to-r from-fuchsia-500 to-blue-500 text-white hover:scale-105'
            : 'bg-white/10 text-white hover:bg-white/20'
        }`}
      >
        Selecionar Plano
      </button>
    </div>
  );
};

const plans = [
    {
        name: 'Essencial',
        price: 'R$ 2,99',
        period: '/ Pagamento Único',
        description: 'O pontapé inicial para sua carreira.',
        features: [
            { text: 'Currículo Profissional', icon: CheckCircleIcon },
            { text: 'Download em PDF', icon: DownloadIcon },
            { text: 'Salvar 1 Currículo', icon: CheckCircleIcon },
        ],
        isPopular: false
    },
    {
        name: 'Avançado',
        price: 'R$ 9,99',
        period: '/mês',
        description: 'Para quem busca se destacar no mercado.',
        features: [
            { text: 'Tudo do Essencial', icon: CheckCircleIcon },
            { text: 'Múltiplos Modelos de Currículo', icon: TemplateIcon },
            { text: 'Salvar até 10 Currículos', icon: CheckCircleIcon },
            { text: 'Análise de currículo com IA', icon: BrainIcon },
            { text: 'Suporte Prioritário', icon: CheckCircleIcon },
        ],
        isPopular: true
    },
    {
        name: 'Executivo',
        price: 'R$ 19,99',
        period: '/mês',
        description: 'A solução completa para profissionais exigentes.',
        features: [
            { text: 'Tudo do Avançado', icon: CheckCircleIcon },
            { text: 'Currículos Ilimitados', icon: CheckCircleIcon },
            { text: 'Revisão por Especialista (1/mês)', icon: UserCheckIcon },
            { text: 'Gerador de Carta de Apresentação', icon: DocumentTextIcon },
            { text: 'Consultoria de carreira (Beta)', icon: CheckCircleIcon },
        ],
        isPopular: false
    }
];

export const PlansScreen: React.FC<PlansScreenProps> = ({ onSelectPlan }) => {
  return (
    <div className="container mx-auto max-w-5xl py-8 px-4 animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-white">Escolha o plano que <span className="bg-gradient-to-r from-fuchsia-500 to-blue-500 text-transparent bg-clip-text">impulsiona</span> sua carreira</h1>
        <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">
          Temos opções flexíveis para cada etapa da sua jornada profissional.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {plans.map(plan => (
            <PlanCard key={plan.name} plan={plan} onSelect={() => onSelectPlan(plan.name)} />
        ))}
      </div>
    </div>
  );
};
