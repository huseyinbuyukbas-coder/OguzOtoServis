import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, MapPin, Wrench, Instagram } from 'lucide-react';
import { BUSINESS_INFO, openWhatsApp } from '../utils/whatsapp';

interface HeaderProps {
  onOpenQuoteModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Hizmetler', href: '#hizmetler' },
    { label: 'Neden Biz?', href: '#neden-biz' },
    { label: 'Öncesi / Sonrası', href: '#oncesi-sonrasi' },
    { label: 'Yorumlar', href: '#yorumlar' },
    { label: 'Süreç', href: '#surec' },
    { label: 'Galeri', href: '#galeri' },
    { label: 'SSS', href: '#sss' },
    { label: 'İletişim', href: '#iletisim' },
  ];

  return (
    <>
      {/* Top geometric announcement bar */}
      <div id="top-announcement-bar" className="bg-[#0F0F0F] border-b border-white/10 py-2.5 px-4 sm:px-10 text-xs text-gray-400 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
              <span className="uppercase tracking-widest text-[11px] font-bold">Bahçelievler • İstanbul</span>
            </span>
            <span className="flex items-center gap-1.5 text-gray-300">
              <span className="text-yellow-500">★★★★★</span>
              <strong className="text-white font-mono">4.8 / 5.0</strong>
              <span className="text-[11px] text-gray-500 uppercase tracking-wider">(98+ Google Yorumu)</span>
            </span>
            <span className="text-emerald-400 font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Açık: {BUSINESS_INFO.workingHoursWeekday}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 text-[11px] uppercase tracking-wider"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@oguzotoservis</span>
            </a>
            <div className="h-3 w-[1px] bg-white/10"></div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">7/24 Destek</span>
              <a
                href={BUSINESS_INFO.phoneTel}
                className="text-white hover:text-[#E50914] font-mono text-xs font-bold tracking-wider transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <header
        id="main-header"
        className={`sticky top-0 z-50 transition-all duration-200 ${
          isScrolled
            ? 'bg-[#121212]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3.5'
            : 'bg-[#121212] border-b border-white/10 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#hero" id="brand-logo-link" className="flex flex-col group">
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black tracking-tighter leading-none text-white font-['Outfit']">
                OĞUZ OTO <span className="text-[#E50914]">SERVİS</span>
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mt-1">
              Premium Automotive Solutions
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav-menu" className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-xs font-semibold uppercase tracking-widest text-gray-400">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors duration-150 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="header-quote-btn"
              onClick={onOpenQuoteModal}
              className="text-xs font-bold uppercase tracking-wider px-3.5 py-2.5 rounded-sm bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 transition-colors"
            >
              Fiyat Teklifi Al
            </button>

            <button
              id="header-whatsapp-btn"
              onClick={() => openWhatsApp()}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-[#25D366] hover:bg-green-600 text-black text-xs font-bold uppercase tracking-wider transition-transform active:scale-[0.98]"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp</span>
            </button>

            <a
              id="header-phone-btn"
              href={BUSINESS_INFO.phoneTel}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-[#E50914] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Hemen Ara</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={BUSINESS_INFO.phoneTel}
              className="p-2 rounded-sm bg-[#E50914] text-white sm:hidden"
              aria-label="Telefonla Ara"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-sm bg-[#161616] text-gray-300 hover:text-white focus:outline-none border border-white/10"
              aria-label="Menüyü Aç"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="lg:hidden bg-[#121212] border-b border-white/10 px-4 pt-4 pb-6 mt-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-2 gap-2 mb-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-300 bg-[#161616] rounded-sm hover:bg-[#1C1C1C] hover:text-[#E50914] border border-white/5 transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteModal();
                }}
                className="w-full py-3 rounded-sm bg-[#161616] text-white text-xs font-bold uppercase tracking-wider text-center border border-white/10 hover:bg-[#1C1C1C]"
              >
                📸 Hasar Fotoğrafı ile Fiyat Al
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openWhatsApp();
                  }}
                  className="w-full py-3 rounded-sm bg-[#25D366] text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>WhatsApp</span>
                </button>

                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="w-full py-3 rounded-sm bg-[#E50914] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Hemen Ara</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
