import React, { useState } from 'react';
import { MessageSquare, Check, ArrowUpRight, X, Phone, Camera } from 'lucide-react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';
import { openWhatsApp, BUSINESS_INFO } from '../utils/whatsapp';

interface ServicesSectionProps {
  onSelectServiceForQuote?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleOpenWhatsAppService = (service: ServiceItem) => {
    openWhatsApp(service.whatsappMessage);
  };

  return (
    <section id="hizmetler" className="py-20 bg-[#0F0F0F] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-block border-l-4 border-[#E50914] pl-4 mb-4">
            <span className="text-[#E50914] text-xs font-black uppercase tracking-[0.3em]">
              Uzmanlık Alanlarımız
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-['Outfit'] mb-4">
            Profesyonel Oto Servis Hizmetleri
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed">
            Aracınızın bakım, onarım, fırın boya ve görünüm ihtiyaçları için tek noktadan standartlara uygun çözümler.
          </p>
        </div>

        {/* 8 Geometric Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
          {SERVICES_DATA.map((service, index) => {
            const formattedIndex = String(index + 1).padStart(2, '0');
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="bg-[#161616] hover:bg-[#1C1C1C] transition-colors duration-150 flex flex-col justify-between group cursor-default"
              >
                {/* Service Image with Top Bar */}
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-[#121212] border-b border-white/5">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90 contrast-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-black/40" />

                    {/* Monospace index number */}
                    <div className="absolute top-3 left-3 text-white font-mono text-xs font-bold px-2 py-1 bg-black/70 backdrop-blur-xs border border-white/10 rounded-sm">
                      {formattedIndex}
                    </div>

                    {service.badge && (
                      <span className="absolute top-3 right-3 px-2 py-0.5 rounded-sm bg-[#E50914] text-white text-[10px] font-bold uppercase tracking-wider">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-base font-bold text-white mb-2 font-['Outfit'] group-hover:text-[#E50914] transition-colors uppercase tracking-wide">
                      {service.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-3">
                      {service.shortDesc}
                    </p>

                    {/* Features checklist */}
                    <ul className="space-y-1.5 mb-4">
                      {service.features.slice(0, 2).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-gray-300 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] shrink-0"></span>
                          <span className="truncate">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-5 pt-0 flex flex-col gap-2">
                  <button
                    onClick={() => handleOpenWhatsAppService(service)}
                    className="w-full py-2.5 px-3 rounded-sm bg-[#25D366] hover:bg-green-600 text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp'tan Bilgi Al</span>
                  </button>

                  <button
                    onClick={() => setSelectedService(service)}
                    className="w-full py-2 px-3 rounded-sm bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors border border-white/5"
                  >
                    <span>Hizmet Detayları</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Fast Photo Estimate Geometric Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-sm bg-[#161616] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-sm bg-[#E50914]/10 border border-[#E50914]/30 flex items-center justify-center text-[#E50914] shrink-0">
              <Camera className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider font-['Outfit']">
                Aracınızın Hasar Fotoğrafını Gönderin, Fiyat Alın
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl">
                Oğuz Usta WhatsApp hattımıza hasarlı yerin fotoğrafını atın, yaklaşık işlem süresi ve net bilgilendirme ile dönüş yapalım.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={() => openWhatsApp('Merhaba Oğuz Usta, aracımın hasar fotoğrafını gönderip fiyat bilgisi almak istiyorum.')}
              className="w-full md:w-auto px-5 py-3 rounded-sm bg-[#25D366] hover:bg-green-600 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Fotoğraf Gönder & Bilgi Al</span>
            </button>
            <a
              href={BUSINESS_INFO.phoneTel}
              className="w-full md:w-auto px-5 py-3 rounded-sm bg-[#E50914] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Ara</span>
            </a>
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-[#121212] border border-white/15 rounded-sm max-w-xl w-full overflow-hidden shadow-2xl">
            <div className="relative h-48 w-full bg-[#161616]">
              <img
                src={selectedService.imageUrl}
                alt={selectedService.title}
                className="w-full h-full object-cover filter brightness-85 contrast-115"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-black/40 to-transparent" />
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-3 right-3 p-2 rounded-sm bg-black/80 hover:bg-black text-white transition-colors border border-white/10"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-sm bg-[#E50914] text-white uppercase tracking-wider mb-1 inline-block">
                  {selectedService.badge || 'Oğuz Oto Servis'}
                </span>
                <h3 className="text-xl font-bold text-white font-['Outfit'] uppercase tracking-wide">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm text-gray-300 leading-relaxed mb-5">
                {selectedService.fullDesc}
              </p>

              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                Hizmet Kapsamı & Standartlarımız
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {selectedService.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-gray-200 bg-[#161616] p-2.5 rounded-sm border border-white/5">
                    <Check className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => {
                    handleOpenWhatsAppService(selectedService);
                    setSelectedService(null);
                  }}
                  className="flex-1 py-3 px-4 rounded-sm bg-[#25D366] hover:bg-green-600 text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>WhatsApp'tan Fiyat Sor</span>
                </button>
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="py-3 px-5 rounded-sm bg-[#E50914] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Hemen Ara</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
