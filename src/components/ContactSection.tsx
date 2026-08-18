import React from 'react';
import { MapPin, Phone, MessageSquare, Navigation, Clock, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, openWhatsApp } from '../utils/whatsapp';

export const ContactSection: React.FC = () => {
  return (
    <section id="iletisim" className="py-20 bg-[#121212] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-block border-l-4 border-[#E50914] pl-4 mb-4">
            <span className="text-[#E50914] text-xs font-black uppercase tracking-[0.3em]">
              İletişim & Konum
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-['Outfit'] mb-4">
            Aracınız İçin Bize Ulaşın
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed">
            Bahçelievler Çobançeşme'deki servis atölyemize ister doğrudan gelin, ister WhatsApp ve telefonla anında bilgi alın.
          </p>
        </div>

        {/* Main Content Grid: Info Card + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Contact & Action Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-sm bg-[#161616] border border-white/10 shadow-2xl">
            <div>
              <div className="mb-6">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#E50914] uppercase">
                  OĞUZ OTO SERVİS
                </span>
                <h3 className="text-xl font-bold text-white font-['Outfit'] mt-1 uppercase tracking-wide">
                  Atölye İletişim Bilgileri
                </h3>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 p-4 rounded-sm bg-white/5 border border-white/5 mb-3">
                <div className="w-9 h-9 rounded-sm bg-[#E50914]/20 text-[#E50914] flex items-center justify-center shrink-0 mt-0.5 border border-[#E50914]/30">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Açık Adres
                  </span>
                  <p className="text-xs sm:text-sm text-gray-200 font-medium leading-snug">
                    {BUSINESS_INFO.address}
                  </p>
                  <span className="text-xs font-mono font-bold text-[#E50914] mt-1 inline-block">
                    Bahçelievler / İSTANBUL
                  </span>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 p-4 rounded-sm bg-white/5 border border-white/5 mb-3">
                <div className="w-9 h-9 rounded-sm bg-[#E50914]/20 text-[#E50914] flex items-center justify-center shrink-0 mt-0.5 border border-[#E50914]/30">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Telefon Numarası
                  </span>
                  <a
                    href={BUSINESS_INFO.phoneTel}
                    className="text-base font-bold text-white font-mono hover:text-[#E50914] transition-colors block"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <span className="text-[11px] text-gray-400">Tek dokunuşla hemen arayabilirsiniz</span>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3.5 p-4 rounded-sm bg-white/5 border border-white/5 mb-6">
                <div className="w-9 h-9 rounded-sm bg-yellow-500/20 text-yellow-500 flex items-center justify-center shrink-0 mt-0.5 border border-yellow-500/30">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Çalışma Saatleri
                  </span>
                  <p className="text-xs sm:text-sm text-gray-200 font-medium font-mono">
                    Pzt – Cmt: <strong className="text-white">{BUSINESS_INFO.workingHoursWeekday}</strong>
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Pazar: Bilgi & Randevu için WhatsApp üzerinden ulaşabilirsiniz.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Button Group */}
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => openWhatsApp('Merhaba Oğuz Oto Servis, atölyenize gelmek ve fiyat/işlem bilgisi almak istiyorum.')}
                  className="py-3 px-4 rounded-sm bg-[#25D366] hover:bg-green-600 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>WhatsApp</span>
                </button>

                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="py-3 px-4 rounded-sm bg-[#E50914] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_-3px_rgba(229,9,20,0.35)] transition-transform active:scale-[0.98]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Hemen Ara</span>
                </a>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-sm bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/10 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#E50914]" />
                <span>Google Haritalar'da Yol Tarifi Al</span>
              </a>
            </div>
          </div>

          {/* Right Map & Directions Container */}
          <div className="lg:col-span-7 flex flex-col rounded-sm overflow-hidden bg-[#161616] border border-white/10 shadow-2xl relative min-h-[420px]">
            {/* Interactive Map Frame */}
            <div className="relative flex-1 w-full min-h-[350px] bg-black">
              <iframe
                title="Oğuz Oto Servis Harita Konumu"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.6666879009843!2d28.8354!3d40.9961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDU5JzQ2LjAiTiAyOMKwNTAnMDcuNCJF!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(110%) brightness(90%) invert(90%) hue-rotate(180deg)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[380px]"
              />
              
              {/* Overlay Location Badge */}
              <div className="absolute top-4 left-4 z-10 p-3.5 rounded-sm bg-[#0F0F0F]/95 backdrop-blur-md border border-white/15 text-left max-w-xs shadow-xl">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-[#E50914] animate-ping"></div>
                  <strong className="text-xs font-bold text-white uppercase font-['Outfit']">
                    OĞUZ OTO SERVİS
                  </strong>
                </div>
                <p className="text-[11px] text-gray-300">
                  Çobançeşme, Ergenekon Sk. No: 43/B, Bahçelievler
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-mono font-bold text-[#E50914] hover:underline"
                  >
                    Navigasyonu Başlat →
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Quick Guide Bar */}
            <div className="p-4 sm:p-5 bg-[#121212] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>E5 Karayolu ve Yenibosna / Şirinevler aksına kolay ulaşım</span>
              </div>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-sm bg-[#E50914] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shrink-0 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Haritada Aç</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
