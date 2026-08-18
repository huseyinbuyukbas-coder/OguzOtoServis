import React from 'react';
import { Search, FileText, Wrench, ShieldCheck, MessageSquare } from 'lucide-react';
import { PROCESS_STEPS } from '../data/mockData';
import { openWhatsApp } from '../utils/whatsapp';

export const ProcessSection: React.FC = () => {
  const getStepIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Search className="w-5 h-5 text-[#E50914]" />;
      case 1:
        return <FileText className="w-5 h-5 text-[#E50914]" />;
      case 2:
        return <Wrench className="w-5 h-5 text-[#E50914]" />;
      case 3:
        return <ShieldCheck className="w-5 h-5 text-[#25D366]" />;
      default:
        return <Wrench className="w-5 h-5 text-[#E50914]" />;
    }
  };

  return (
    <section id="surec" className="py-20 bg-[#0F0F0F] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-block border-l-4 border-[#E50914] pl-4 mb-4">
            <span className="text-[#E50914] text-xs font-black uppercase tracking-[0.3em]">
              Şeffaf & Güvenilir
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-['Outfit'] mb-4">
            Servis Sürecimiz
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed">
            Aracınızı teslim aldığımız andan itibaren adım adım şeffaf ve profesyonel işleyiş.
          </p>
        </div>

        {/* 4 Steps Geometric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.stepNumber}
              className="p-6 sm:p-7 bg-[#161616] hover:bg-[#1C1C1C] transition-colors duration-150 flex flex-col justify-between group"
            >
              {/* Step indicator */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-2xl sm:text-3xl font-black text-white/30 group-hover:text-[#E50914] font-mono transition-colors">
                    {step.stepNumber}
                  </span>
                  <div className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center">
                    {getStepIcon(idx)}
                  </div>
                </div>

                <h3 className="text-base font-bold text-white mb-2.5 font-['Outfit'] group-hover:text-[#E50914] transition-colors uppercase tracking-wide">
                  {step.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="pt-4 border-t border-white/5 space-y-1.5">
                {step.highlights.map((item, i) => (
                  <div key={i} className="text-xs font-mono text-gray-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] shrink-0"></span>
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Callout box */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-5 rounded-sm bg-[#161616] border border-white/10">
            <span className="text-xs sm:text-sm text-gray-300 font-normal">
              Aracınızı atölyemize getirmeden önce WhatsApp üzerinden hızlı ön değerlendirme alabilirsiniz.
            </span>
            <button
              onClick={() => openWhatsApp('Merhaba Oğuz Usta, servis süreciniz hakkında bilgi almak ve aracım için randevu oluşturmak istiyorum.')}
              className="px-5 py-2.5 rounded-sm bg-[#25D366] hover:bg-green-600 text-black text-xs font-bold uppercase tracking-wider flex items-center gap-2 shrink-0 transition-transform active:scale-[0.98]"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>Süreç Hakkında Bilgi Al</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
