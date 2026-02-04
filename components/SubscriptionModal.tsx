
import React, { useState } from 'react';

interface SubscriptionModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ onClose, onConfirm }) => {
  const [step, setStep] = useState<'info' | 'processing' | 'success'>('info');

  const handleSubscribe = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onConfirm();
      }, 2000);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 dark:bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        {step === 'info' && (
          <div className="p-8 text-slate-900 dark:text-white transition-colors">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold">NexaBR Pro</h2>
                <p className="text-blue-600 dark:text-blue-400 font-medium">A experiência definitiva</p>
              </div>
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-blue-600/20">
                N
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              {[
                { icon: '🚫', title: 'Zero Anúncios', desc: 'Feed limpo e focado no conteúdo.' },
                { icon: '🎙️', title: 'TTS IA Exclusivo', desc: 'Ouça qualquer notícia com voz humana.' },
                { icon: '📊', title: 'Análise Profunda', desc: 'Resumos detalhados gerados por Gemini Pro.' },
                { icon: '🔒', title: 'Early Access', desc: 'Novas verticais antes de todo mundo.' },
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <h4 className="text-sm font-bold">{item.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-2xl mb-8 flex justify-between items-center border border-slate-200 dark:border-slate-700">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Plano Mensal</p>
                <p className="text-xl font-bold">R$ 9,90<span className="text-sm font-normal text-slate-400">/mês</span></p>
              </div>
              <span className="bg-green-500/10 text-green-600 dark:text-green-500 text-[10px] font-bold px-2 py-1 rounded-full border border-green-500/20">
                7 DIAS GRÁTIS
              </span>
            </div>

            <div className="space-y-3">
              <button 
                onClick={handleSubscribe}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-600/20 transition-all active:scale-95"
              >
                Começar agora
              </button>
              <button 
                onClick={onClose}
                className="w-full text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 text-sm font-medium py-2 transition-colors"
              >
                Talvez mais tarde
              </button>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-6"></div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Processando assinatura</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Validando sua conta no NexaBR Pro...</p>
          </div>
        )}

        {step === 'success' && (
          <div className="p-12 text-center flex flex-col items-center justify-center min-h-[400px] animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-green-500/20 scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Bem-vindo ao Pro!</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Sua experiência agora é ilimitada.</p>
            <div className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 animate-[progress_2s_ease-in-out_forwards]"></div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default SubscriptionModal;
