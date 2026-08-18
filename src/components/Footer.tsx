import React from 'react';
import { MapPin, Phone, MessageSquare, Instagram, Navigation, Wrench } from 'lucide-react';
import { BUSINESS_INFO, openWhatsApp } from '../utils/whatsapp';
import { SERVICES_DATA } from '../data/mockData';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-[#0A0A0A] border-t border-white/10 text-gray-400 text-xs sm:text-sm pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#E50914] flex items-center justify-center text-white shadow-[0_0_20px_-3px_rgba(229,9,20,0.35)]">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black text-white font-['Outfit'] uppercase tracking-wider block">
                  OĞUZ OTO SERVİS
                </span>
                <span className="text-xs font-mono font-bold text-[#E50914] uppercase tracking-wider">
                  Bahçelievler / İstanbul
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Oto Kaporta Boya • Hasar Onarım • Boyasız Göçük Düzeltme • Tampon Tamiri • Pasta Cila • Detaylı İç Temizlik • Mekanik Servis.
            </p>

            {/* Google Rating Badge */}
            <div className="p-3.5 rounded-sm bg-[#161616] border border-white/10 max-w-xs">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1 text-yellow-500 text-xs">
                    <span>★★★★★</span>
                    <strong className="text-white font-mono font-bold ml-1">4.8 / 5.0</strong>
                  </div>
                  <span className="text-[11px] font-mono text-gray-400">98+ Google Yorumu</span>
                </div>
                <a
                  href={BUSINESS_INFO.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono font-bold text-[#E50914] hover:underline"
                >
                  Yorumları Oku →
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm bg-white/5 hover:bg-[#E50914] hover:text-white border border-white/10 flex items-center justify-center text-gray-300 transition-colors"
                aria-label="Instagram Sayfamız"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 h-9 rounded-sm bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 font-mono font-bold text-xs transition-colors"
                aria-label="TikTok Sayfamız"
              >
                TikTok: @oguzotofullservis
              </a>
            </div>
          </div>

          {/* Quick Menu */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              Hızlı Menü
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">Ana Sayfa</a>
              </li>
              <li>
                <a href="#hizmetler" className="hover:text-white transition-colors">Hizmetlerimiz</a>
              </li>
              <li>
                <a href="#neden-biz" className="hover:text-white transition-colors">Neden Biz?</a>
              </li>
              <li>
                <a href="#oncesi-sonrasi" className="hover:text-white transition-colors">Öncesi / Sonrası</a>
              </li>
              <li>
                <a href="#yorumlar" className="hover:text-white transition-colors">Müşteri Yorumları</a>
              </li>
              <li>
                <a href="#surec" className="hover:text-white transition-colors">Servis Sürecimiz</a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-white transition-colors">Foto Galeri</a>
              </li>
              <li>
                <a href="#sss" className="hover:text-white transition-colors">Sıkça Sorulanlar</a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-white transition-colors">İletişim & Harita</a>
              </li>
            </ul>
          </div>

          {/* Services List */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              Hizmetlerimiz
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => openWhatsApp(service.whatsappMessage)}
                    className="hover:text-[#E50914] text-left transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-none bg-[#E50914]"></span>
                    <span>{service.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details & Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              İletişim & Konum
            </h4>

            <div className="space-y-2.5 text-xs">
              <p className="flex items-start gap-2 text-gray-300">
                <MapPin className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </p>

              <p className="flex items-center gap-2 text-gray-300 font-mono">
                <Phone className="w-4 h-4 text-[#E50914] shrink-0" />
                <a href={BUSINESS_INFO.phoneTel} className="hover:text-white font-bold text-sm">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>

              <div className="pt-2 border-t border-white/5 text-[11px] text-gray-400 font-mono">
                <span className="text-gray-300 font-bold block mb-0.5 uppercase tracking-wider">Çalışma Saatleri:</span>
                <p>Pzt – Cmt: {BUSINESS_INFO.workingHoursWeekday}</p>
                <p>Pazar: Bilgi & Randevu için WhatsApp</p>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => openWhatsApp()}
                  className="w-full py-2.5 px-3 rounded-sm bg-[#25D366] hover:bg-green-600 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-current" />
                  <span>WhatsApp Hattı</span>
                </button>

                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-sm bg-white/5 hover:bg-white/10 text-gray-200 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors border border-white/10"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#E50914]" />
                  <span>Yol Tarifi Al</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & SEO footer note */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-mono">
          <p>© {new Date().getFullYear()} OĞUZ OTO SERVİS. Tüm hakları saklıdır.</p>
          <p className="text-[11px] text-gray-600 text-center sm:text-right">
            Bahçelievler Oto Kaporta Boya • Hasar Onarım • Detaylı Temizlik • İstanbul
          </p>
        </div>
      </div>
    </footer>
  );
};
