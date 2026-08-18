import React from 'react';
import { Wrench, Clock, ShieldCheck, BadgePercent, Star, CheckCircle2, Phone, MessageSquare } from 'lucide-react';
import { WHY_US_PILLARS } from '../data/mockData';
import { BUSINESS_INFO, openWhatsApp } from '../utils/whatsapp';

export const WhyUsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-[#E50914]" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-[#E50914]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#E50914]" />;
      case 'BadgePercent':
        return <BadgePercent className="w-5 h-5 text-[#E50914]" />;
      case 'Star':
        return <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-[#25D366]" />;
      default:
        return <Wrench className="w-5 h-5 text-[#E50914]" />;
    }
  };

  return (
    <section id="neden-biz" className="py-20 bg-[#121212] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-block border-l-4 border-[#E50914] pl-4 mb-4">
            <span className="text-[#E50914] text-xs font-black uppercase tracking-[0.3em]">
              Neden Oğuz Oto Servis?
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-['Outfit'] mb-4">
            Aracınızı Güvenle Teslim Edebileceğiniz Bir Servis
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed">
            Bahçelievler'de kaliteli işçilik, şeffaf süreç ve müşteri memnuniyeti odaklı yaklaşımımızla aracınız ilk günkü değerinde.
          </p>
        </div>

        {/* 6 Pillars Grid - Geometric Balance */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
          {WHY_US_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className="p-6 sm:p-7 bg-[#161616] hover:bg-[#1C1C1C] transition-colors duration-150 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center">
                    {getIcon(pillar.iconName)}
                  </div>
                  {pillar.highlightText && (
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-white/5 text-gray-300 border border-white/10">
                      {pillar.highlightText}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-white mb-2.5 font-['Outfit'] group-hover:text-[#E50914] transition-colors uppercase tracking-wide">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center text-xs font-mono text-gray-500 group-hover:text-gray-300 transition-colors uppercase">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366] mr-2 shrink-0" />
                <span>Garantili & Titiz Hizmet</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Contact Banner */}
        <div className="mt-12 text-center p-8 bg-[#161616] border border-white/10 rounded-sm">
          <p className="text-sm text-gray-300 mb-5 font-normal">
            Aracınızın hasar veya bakım durumu hakkında hemen bilgi almak ister misiniz?
          </p>
          <div className="inline-flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => openWhatsApp('Merhaba Oğuz Usta, servisinize aracımı getirmeden önce bilgi almak istiyorum.')}
              className="px-6 py-3 rounded-sm bg-[#25D366] hover:bg-green-600 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-transform active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>WhatsApp'tan Ulaşın</span>
            </button>
            <a
              href={BUSINESS_INFO.phoneTel}
              className="px-6 py-3 rounded-sm bg-[#E50914] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
