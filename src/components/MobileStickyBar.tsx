import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, openWhatsApp } from '../utils/whatsapp';

export const MobileStickyBar: React.FC = () => {
  return (
    <div
      id="mobile-sticky-cta-bar"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F0F0F]/95 backdrop-blur-lg border-t border-white/10 p-2.5 sm:hidden shadow-2xl"
    >
      <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
        {/* Call Button */}
        <a
          id="mobile-sticky-call-btn"
          href={BUSINESS_INFO.phoneTel}
          className="flex items-center justify-center gap-2 h-12 rounded-sm bg-[#E50914] active:bg-red-700 text-white font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_-3px_rgba(229,9,20,0.35)] transition-transform active:scale-95"
        >
          <Phone className="w-4 h-4 fill-current" />
          <span>HEMEN ARA</span>
        </a>

        {/* WhatsApp Button */}
        <button
          id="mobile-sticky-whatsapp-btn"
          onClick={() => openWhatsApp('Merhaba Oğuz Oto Servis, aracım için bilgi ve fiyat almak istiyorum.')}
          className="flex items-center justify-center gap-2 h-12 rounded-sm bg-[#25D366] active:bg-green-600 text-black font-mono font-bold text-xs uppercase tracking-wider transition-transform active:scale-95"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span>WHATSAPP</span>
        </button>
      </div>
    </div>
  );
};
