import React from 'react';
import { UserIcon } from './icons/UserIcon';
import { BriefcaseIcon } from './icons/BriefcaseIcon';
import { AcademicCapIcon } from './icons/AcademicCapIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface ProgressBarProps {
  currentStep: number;
}

const steps = [
  { name: 'Dados Pessoais', icon: UserIcon },
  { name: 'Experiência', icon: BriefcaseIcon },
  { name: 'Formação', icon: AcademicCapIcon },
  { name: 'Habilidades', icon: SparklesIcon },
];

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep }) => {
  return (
    <div className="w-full px-4 sm:px-0">
      <div className="relative flex justify-between items-center" role="navigation" aria-label="Progresso do formulário">
        <div className="absolute left-0 top-1/2 w-full h-0.5 bg-gray-700 transform -translate-y-1/2" aria-hidden="true"></div>
        <div 
            className="absolute left-0 top-1/2 h-0.5 bg-white transform -translate-y-1/2 transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            aria-hidden="true"
        ></div>
        {steps.map((step, index) => {
          const stepIndex = index + 1;
          const isCompleted = stepIndex < currentStep;
          const isCurrent = stepIndex === currentStep;
          return (
            <div key={step.name} className="z-10 flex flex-col items-center">
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300
                  ${isCurrent ? 'bg-white text-black scale-110 shadow-lg shadow-white/20' : ''}
                  ${isCompleted ? 'bg-gray-600 text-white' : ''}
                  ${!isCurrent && !isCompleted ? 'bg-gray-800 border-2 border-gray-700 text-gray-500' : ''}
                `}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <step.icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <p className={`mt-2 text-xs sm:text-sm text-center font-medium ${isCurrent ? 'text-white font-semibold' : 'text-gray-400'}`}>
                {step.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};