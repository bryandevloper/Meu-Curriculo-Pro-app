import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { ListIcon } from './icons/ListIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { PencilSquareIcon } from './icons/PencilSquareIcon';
import { StarIcon } from './icons/StarIcon';
import { DocumentDuplicateIcon } from './icons/DocumentDuplicateIcon';
import { UsersIcon } from './icons/UsersIcon';
import { ChartBarIcon } from './icons/ChartBarIcon';


interface HomeScreenProps {
  onStart: () => void;
  onShowHistory: () => void;
}

const testimonials = [
  {
    name: 'Juliana S.',
    role: 'Desenvolvedora Front-end',
    text: '“Consegui meu primeiro emprego na área de TI com um currículo feito aqui. A aparência profissional fez toda a diferença na entrevista!”',
    rating: 5,
  },
  {
    name: 'Marcos R.',
    role: 'Gerente de Projetos',
    text: '“Plataforma intuitiva e rápida. Em menos de 15 minutos, meu currículo estava pronto, atualizado e com um visual incrível. Recomendo!”',
    rating: 5,
  },
  {
    name: 'Carla M.',
    role: 'Designer UX/UI',
    text: '“Finalmente um app que entende de design. O modelo é limpo, moderno e destaca as informações mais importantes. Vale muito a pena.”',
    rating: 5,
  }
];

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStart, onShowHistory }) => {
  return (
    <div className="relative isolate overflow-hidden">
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 pt-28 pb-16">
            <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 bg-gray-800/30 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 text-sm font-medium text-gray-300 mb-6 shadow-sm">
                    <SparklesIcon className="w-4 h-4 text-fuchsia-400" />
                    O currículo que abre portas para seu futuro
                </div>

                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white">
                    Impressione recrutadores{' '}
                    <span className="bg-gradient-to-r from-fuchsia-500 to-blue-500 text-transparent bg-clip-text">
                        com um currículo
                    </span>
                    <br className="sm:hidden" />
                    {' '}de impacto
                </h1>
                <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
                    Nossa plataforma cria um documento profissional e elegante, projetado para destacar suas qualidades e garantir que você seja notado.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
                    <button
                        onClick={onStart}
                        className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-white text-gray-900 font-bold py-3 px-6 rounded-lg shadow-lg hover:scale-105 hover:shadow-white/20 transition-all focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50 glow-on-hover"
                    >
                        Criar Meu Currículo
                        <ArrowRightIcon className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button
                        onClick={onShowHistory}
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-white/5 backdrop-blur-sm text-gray-300 font-bold py-3 px-6 rounded-lg shadow-lg border border-white/10 hover:bg-white/10 hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-opacity-50"
                    >
                       <ListIcon className="w-5 h-5" />
                        Ver Meus Currículos
                    </button>
                </div>
            </div>
        </div>
        
        {/* Social Proof Section */}
        <section className="pb-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                <div className="bg-gray-900/30 backdrop-blur-lg border border-white/10 rounded-xl p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                        <div className="flex flex-col items-center p-4">
                            <DocumentDuplicateIcon className="w-8 h-8 text-fuchsia-400 mb-2" />
                            <p className="text-3xl font-bold text-white">50.000+</p>
                            <p className="text-sm text-gray-400">Currículos Criados</p>
                        </div>
                        <div className="flex flex-col items-center p-4">
                            <UsersIcon className="w-8 h-8 text-fuchsia-400 mb-2" />
                            <p className="text-3xl font-bold text-white">15.000+</p>
                            <p className="text-sm text-gray-400">Usuários Satisfeitos</p>
                        </div>
                        <div className="flex flex-col items-center p-4">
                            <ChartBarIcon className="w-8 h-8 text-fuchsia-400 mb-2" />
                            <p className="text-3xl font-bold text-white">98%</p>
                            <p className="text-sm text-gray-400">Índice de Sucesso</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>


        {/* Advantages Section */}
        <section className="py-16 bg-black/20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center group">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-fuchsia-600/20 to-blue-600/20 rounded-xl border border-white/10 transition-transform group-hover:scale-110">
                            <PencilSquareIcon className="w-8 h-8 text-fuchsia-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Fácil e Rápido</h3>
                        <p className="text-gray-400 mt-2">Preencha suas informações em um formulário intuitivo e veja a mágica acontecer.</p>
                    </div>
                    <div className="flex flex-col items-center group">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-fuchsia-600/20 to-blue-600/20 rounded-xl border border-white/10 transition-transform group-hover:scale-110">
                            <CheckCircleIcon className="w-8 h-8 text-fuchsia-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Design Profissional</h3>
                        <p className="text-gray-400 mt-2">Layouts modernos e aprovados por recrutadores para causar a melhor primeira impressão.</p>
                    </div>
                    <div className="flex flex-col items-center group">
                        <div className="flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-fuchsia-600/20 to-blue-600/20 rounded-xl border border-white/10 transition-transform group-hover:scale-110">
                            <DownloadIcon className="w-8 h-8 text-fuchsia-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Pronto para Download</h3>
                        <p className="text-gray-400 mt-2">Exporte seu currículo em PDF de alta qualidade, pronto para enviar e conquistar.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-10">O que nossos usuários dizem</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-gray-900/50 border border-white/10 rounded-xl p-6 flex flex-col">
                            <div className="flex items-center mb-2">
                                {[...Array(testimonial.rating)].map((_, i) => <StarIcon key={i} className="w-5 h-5 text-yellow-400" />)}
                            </div>
                            <p className="text-gray-300 flex-grow">{testimonial.text}</p>
                            <div className="mt-4">
                                <p className="font-bold text-white">{testimonial.name}</p>
                                <p className="text-sm text-gray-500">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

    </div>
  );
};