import React, { useState } from 'react';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { FAQ_DATA } from '../data/mockData';
import { openWhatsApp } from '../utils/whatsapp';

export const FAQSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_DATA[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="sss" className="py-20 bg-[#0F0F0F] relative border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <div className="inline-block border-l-4 border-[#E50914] pl-4 mb-4">
            <span className="text-[#E50914] text-xs font-black uppercase tracking-[0.3em]">
              Sıkça Sorulan Sorular
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-['Outfit'] mb-4">
            Aklınıza Takılan Sorular
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed">
            Oto kaporta, fırın boya, göçük düzeltme ve servis süreçlerimiz hakkında merak edilenler.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {FAQ_DATA.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-sm border transition-colors overflow-hidden ${
                  isOpen
                    ? 'bg-[#161616] border-[#E50914]'
                    : 'bg-[#161616] border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit'] uppercase tracking-wide">
                    {faq.question}
                  </h3>
                  <div
                    className={`w-7 h-7 rounded-sm bg-white/5 flex items-center justify-center text-gray-400 shrink-0 transition-transform duration-200 border border-white/10 ${
                      isOpen ? 'rotate-180 text-[#E50914] bg-[#E50914]/10 border-[#E50914]/40' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/5">
                    <p>{faq.answer}</p>
                    <div className="mt-4 pt-3 border-t border-white/5 flex justify-end">
                      <button
                        onClick={() => openWhatsApp(`Merhaba Oğuz Usta, "${faq.question}" konusu hakkında aracım için danışmak istiyorum.`)}
                        className="text-xs font-mono font-bold uppercase tracking-wider text-[#25D366] hover:text-green-400 flex items-center gap-1.5 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-current" />
                        <span>WhatsApp'tan Doğrudan Sor</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra Question Assistance Box */}
        <div className="mt-10 p-6 rounded-sm bg-[#161616] border border-white/10 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-['Outfit']">
              Başka bir sorunuz veya özel durumunuz mu var?
            </h4>
            <p className="text-xs text-gray-400 mt-1">
              Oğuz Usta WhatsApp üzerinden aracınızın fotoğraflarına göre hemen ön bilgi versin.
            </p>
          </div>
          <button
            onClick={() => openWhatsApp('Merhaba Oğuz Usta, web siteniz üzerinden ulaşıyorum, aklıma takılan bir soru var.')}
            className="px-5 py-3 rounded-sm bg-[#25D366] hover:bg-green-600 text-black text-xs font-bold uppercase tracking-wider flex items-center gap-2 shrink-0 transition-transform active:scale-[0.98]"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Doğrudan Danışın</span>
          </button>
        </div>
      </div>
    </section>
  );
};
