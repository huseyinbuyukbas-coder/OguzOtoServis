import React, { useState } from 'react';
import { MessageSquare, Phone, Navigation, Camera, Sparkles, MapPin, CheckCircle2, Clock, ShieldCheck, ArrowRight, Wrench, Zap } from 'lucide-react';
import { BUSINESS_INFO, openWhatsApp } from '../utils/whatsapp';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const [selectedService, setSelectedService] = useState<string>('Kaporta & Fırın Boya');

  const popularServices = [
    { name: 'Kaporta & Fırın Boya', desc: 'Renk garantili fırınlı boya ve hasar onarımı', badge: 'En Çok Tercih Edilen' },
    { name: 'Boyasız Göçük Düzeltme', desc: 'Orijinalliği bozmadan PDR vakumlu onarım', badge: 'Hızlı İşlem' },
    { name: 'Pasta Cila & Seramik', desc: 'Hare giderme, çizik giderme ve boya koruma', badge: 'Parlaklık Garantisi' },
    { name: 'Tampon & Plastik Tamiri', desc: 'Kırık, çatlak ve tırnak onarımı', badge: 'Ekonomik Çözüm' }
  ];

  return (
    <section id="hero" className="relative min-h-[85vh] lg:min-h-[88vh] flex items-center justify-center bg-[#0F0F0F] overflow-hidden border-b border-white/10">
      {/* Background Image with Dark Vignette Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1613214149922-f1809c99b414?q=85&w=2000&auto=format&fit=crop"
          alt="Oğuz Oto Servis Kaporta ve Boya Atölyesi"
          className="w-full h-full object-cover object-center filter brightness-45 contrast-125"
        />
        {/* Crisp geometric vignette overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/80 to-[#0F0F0F]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F] via-[#0F0F0F]/85 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Hero Typography and Direct Action CTAs */}
          <div className="lg:col-span-7">
            {/* Geometric Location Indicator */}
            <div className="inline-block border-l-4 border-[#E50914] pl-4 mb-6">
              <span className="text-[#E50914] text-xs font-black uppercase tracking-[0.3em]">
                Bahçelievler • İstanbul
              </span>
            </div>

            {/* Headline Badges */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#161616] border border-white/10 text-xs font-mono text-gray-300">
                <span className="text-yellow-500 font-bold">★★★★★</span>
                <strong className="text-white">4.8 / 5.0</strong>
                <span className="text-gray-500">(98+ Yorum)</span>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#161616] border border-white/10 text-gray-300 text-xs font-medium uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
                Fırın Boya & Usta İşçilik
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.08] tracking-tight mb-6 font-['Outfit']">
              Aracınız İçin <br />
              <span className="text-gray-500 font-black">Profesyonel İşçilik,</span> <br />
              <span className="text-white">Güvenilir Çözüm.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xl mb-8 font-normal">
              Kaporta, fırın boya, hasar onarım, mekanik servis ve detaylı araç bakımında 20+ yıllık deneyim, kaliteli malzeme ve şeffaf fiyatlandırma.
            </p>

            {/* Primary Action Buttons - Geometric Balance Style */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
              {/* WhatsApp Button */}
              <a
                id="hero-whatsapp-cta"
                href="https://wa.me/905395614304"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between sm:justify-center gap-3 bg-[#25D366] hover:bg-green-600 text-black px-6 py-4 rounded-sm font-bold uppercase tracking-wider text-xs sm:text-sm transition-transform active:scale-[0.98]"
              >
                <span>WHATSAPP'TAN BİLGİ AL</span>
                <MessageSquare className="w-4 h-4 fill-current" />
              </a>

              {/* Direct Call Button */}
              <a
                id="hero-call-cta"
                href={BUSINESS_INFO.phoneTel}
                className="flex items-center justify-center gap-2.5 bg-[#E50914] hover:bg-red-700 text-white px-6 py-4 rounded-sm font-bold uppercase tracking-wider text-xs sm:text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>HEMEN ARA</span>
              </a>

              {/* Directions Button */}
              <a
                id="hero-directions-cta"
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-white/20 hover:bg-white/5 text-white px-6 py-4 rounded-sm font-bold text-xs sm:text-sm uppercase tracking-widest transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#E50914]" />
                <span>YOL TARİFİ AL</span>
              </a>
            </div>

            {/* Interactive Fast Photo Estimate Banner */}
            <div
              id="hero-quick-photo-banner"
              onClick={onOpenQuoteModal}
              className="cursor-pointer bg-[#161616] hover:bg-[#1C1C1C] border border-white/10 hover:border-[#E50914]/50 rounded-sm p-4 sm:p-5 transition-all duration-150 max-w-xl group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-sm bg-[#E50914]/10 border border-[#E50914]/30 flex items-center justify-center text-[#E50914] shrink-0">
                  <Camera className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider group-hover:text-[#E50914] transition-colors">
                      Hasar Fotoğrafı Gönderin, Fiyat Alın
                    </h2>
                    <span className="text-[9px] uppercase font-mono font-bold px-1.5 py-0.5 rounded-sm bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30">
                      ÜCRETSİZ
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Aracınızdaki hasarın fotoğrafını WhatsApp'tan atın, Oğuz Usta doğrudan incelesin.
                  </p>
                </div>
                <div className="text-gray-500 group-hover:text-white transition-colors text-xs font-mono font-bold">
                  →
                </div>
              </div>
            </div>

            {/* Address indicator */}
            <div className="mt-6 flex items-center gap-2 text-xs text-gray-500 font-mono uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
              <span className="truncate">{BUSINESS_INFO.address}</span>
            </div>
          </div>

          {/* Right Column: Workshop Card Block */}
          <div id="hero-right-card-block" className="lg:col-span-5">
            <div className="bg-[#161616] border border-white/15 rounded-sm shadow-2xl overflow-hidden relative">
              {/* Header Status Bar */}
              <div className="p-4 sm:p-5 bg-[#1C1C1C] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping absolute"></span>
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      ATÖLYE AÇIK • OĞUZ USTA AKTİF
                    </h3>
                    <p className="text-[10px] text-gray-400 font-mono">
                      Bahçelievler Çobançeşme Atölyesi
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-mono font-bold text-gray-400 px-2 py-1 bg-white/5 rounded-sm border border-white/10">
                  {BUSINESS_INFO.workingHoursWeekday}
                </span>
              </div>

              {/* Service Selection & Fast Estimate Section */}
              <div className="p-5 sm:p-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono font-bold text-gray-300 uppercase tracking-wider">
                      Hızlı Fiyat İstediğiniz İşlem:
                    </span>
                    <span className="text-[10px] font-mono text-[#E50914] font-bold">
                      15 Dk'da Yanıt
                    </span>
                  </div>

                  {/* Interactive Quick Service Buttons */}
                  <div className="space-y-2">
                    {popularServices.map((svc) => {
                      const isSelected = selectedService === svc.name;
                      return (
                        <button
                          key={svc.name}
                          type="button"
                          onClick={() => setSelectedService(svc.name)}
                          className={`w-full p-3 rounded-sm text-left transition-all flex items-center justify-between border ${
                            isSelected
                              ? 'bg-[#222222] border-[#E50914] text-white shadow-md'
                              : 'bg-[#121212] border-white/5 hover:border-white/15 text-gray-300'
                          }`}
                        >
                          <div className="pr-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold font-['Outfit'] uppercase tracking-wide">
                                {svc.name}
                              </span>
                              {isSelected && (
                                <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-sm bg-[#E50914]/20 text-[#E50914] border border-[#E50914]/40">
                                  {svc.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-gray-400 mt-0.5 font-normal">
                              {svc.desc}
                            </p>
                          </div>
                          <div className={`w-4 h-4 rounded-sm flex items-center justify-center shrink-0 border ${
                            isSelected ? 'bg-[#E50914] border-[#E50914] text-white' : 'border-white/20 text-transparent'
                          }`}>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3 Step Express Flow */}
                <div className="p-3.5 rounded-sm bg-[#121212] border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-3.5 h-3.5 text-yellow-500" />
                    <span className="text-[11px] font-mono font-bold text-gray-200 uppercase tracking-wider">
                      Nasıl Çalışır?
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center pt-1 border-t border-white/5">
                    <div className="p-1.5">
                      <span className="text-[10px] font-mono font-bold text-[#E50914] block">01</span>
                      <span className="text-[10px] text-gray-300 block font-medium mt-0.5">Hasar Fotoğrafı Çek</span>
                    </div>
                    <div className="p-1.5 border-x border-white/5">
                      <span className="text-[10px] font-mono font-bold text-[#E50914] block">02</span>
                      <span className="text-[10px] text-gray-300 block font-medium mt-0.5">WhatsApp'tan Gönder</span>
                    </div>
                    <div className="p-1.5">
                      <span className="text-[10px] font-mono font-bold text-[#E50914] block">03</span>
                      <span className="text-[10px] text-gray-300 block font-medium mt-0.5">Anında Teklif Al</span>
                    </div>
                  </div>
                </div>

                {/* Direct Action Trigger */}
                <div className="space-y-2 pt-1">
                  <button
                    onClick={() => openWhatsApp(`Merhaba Oğuz Usta, "${selectedService}" işlemi için fiyat ve süre bilgisi almak istiyorum. Hasar/talep fotoğraflarını iletiyorum.`)}
                    className="w-full py-3.5 px-4 rounded-sm bg-[#25D366] hover:bg-green-600 text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Seçilen İşlem İçin WhatsApp'tan Teklif Al</span>
                  </button>

                  <button
                    onClick={onOpenQuoteModal}
                    className="w-full py-3 px-4 rounded-sm bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-mono font-bold uppercase tracking-wider border border-white/10 flex items-center justify-center gap-2 transition-colors"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#E50914]" />
                    <span>Detaylı Form ile Fotoğraf Yükle</span>
                  </button>
                </div>

                {/* Assurance Badges */}
                <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-[11px] text-gray-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>%100 Renk Garantisi</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
                    <span>Orijinal Malzeme & İşçilik</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

