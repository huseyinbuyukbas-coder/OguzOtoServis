import React from 'react';
import { Star, Clock, Award, CheckCircle } from 'lucide-react';

export const TrustBar: React.FC = () => {
  return (
    <section id="guven-bari" className="relative z-20 bg-[#121212] border-b border-white/10 py-6 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/10 rounded-sm overflow-hidden">
          {/* Trust Stat 1: Google Rating */}
          <div className="flex items-center gap-3.5 p-4 sm:p-5 bg-[#161616] hover:bg-[#1C1C1C] transition-colors">
            <div className="w-10 h-10 rounded-sm bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-500 shrink-0">
              <Star className="w-5 h-5 fill-yellow-500" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-lg font-black text-white font-mono">4.8 / 5.0</span>
                <span className="text-yellow-500 text-xs">★★★★★</span>
              </div>
              <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">98+ Google Yorumu</p>
            </div>
          </div>

          {/* Trust Stat 2: Fast Delivery */}
          <div className="flex items-center gap-3.5 p-4 sm:p-5 bg-[#161616] hover:bg-[#1C1C1C] transition-colors">
            <div className="w-10 h-10 rounded-sm bg-[#E50914]/10 border border-[#E50914]/30 flex items-center justify-center text-[#E50914] shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-['Outfit']">Hızlı Teslimat</h3>
              <p className="text-[11px] text-gray-400 font-medium">Zamanında & Eksiksiz</p>
            </div>
          </div>

          {/* Trust Stat 3: Professional Craftsmanship */}
          <div className="flex items-center gap-3.5 p-4 sm:p-5 bg-[#161616] hover:bg-[#1C1C1C] transition-colors">
            <div className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-['Outfit']">Usta İşçilik</h3>
              <p className="text-[11px] text-gray-400 font-medium">Fırın Boya & Renk Uyumu</p>
            </div>
          </div>

          {/* Trust Stat 4: Customer Satisfaction */}
          <div className="flex items-center gap-3.5 p-4 sm:p-5 bg-[#161616] hover:bg-[#1C1C1C] transition-colors">
            <div className="w-10 h-10 rounded-sm bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] shrink-0">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-['Outfit']">%100 Memnuniyet</h3>
              <p className="text-[11px] text-gray-400 font-medium">Şeffaf & Garantili</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
