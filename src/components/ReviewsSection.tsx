import React, { useState } from 'react';
import { Star, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import { GOOGLE_REVIEWS_DATA } from '../data/mockData';
import { BUSINESS_INFO } from '../utils/whatsapp';

export const ReviewsSection: React.FC = () => {
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredReviews = filterCategory === 'all'
    ? GOOGLE_REVIEWS_DATA
    : GOOGLE_REVIEWS_DATA.filter((r) => r.category === filterCategory);

  return (
    <section id="yorumlar" className="py-20 bg-[#121212] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-block border-l-4 border-[#E50914] pl-4 mb-4">
            <span className="text-[#E50914] text-xs font-black uppercase tracking-[0.3em]">
              Gerçek Müşteri Deneyimleri
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-['Outfit'] mb-4">
            Müşterilerimiz Ne Diyor?
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed">
            Google Haritalar üzerinde hizmet verdiğimiz yüzlerce araç sahibinin tarafsız değerlendirmeleri.
          </p>
        </div>

        {/* Rating Summary Card - Geometric Balance */}
        <div className="bg-[#161616] border border-white/10 rounded-sm p-6 sm:p-8 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left Big Score */}
            <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <span className="text-4xl sm:text-5xl font-black text-white font-mono">4.8</span>
                <span className="text-lg text-gray-500 font-mono font-bold">/ 5.0</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-1 my-2 text-yellow-500 text-base">
                ★★★★★
              </div>
              <p className="text-xs font-mono text-gray-300 font-bold uppercase tracking-wider">
                98+ Doğrulanmış Google Yorumu
              </p>
              <div className="mt-2 flex items-center justify-center md:justify-start gap-1.5 text-xs text-emerald-400 font-mono">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>%100 Doğrulanmış Puan</span>
              </div>
            </div>

            {/* Middle Feature Highs */}
            <div className="md:col-span-5 space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs text-gray-300 font-mono mb-1">
                  <span>İşçilik Kalitesi & Renk Uyumu</span>
                  <span className="font-bold text-yellow-500">5.0 / 5.0</span>
                </div>
                <div className="w-full h-1.5 bg-black rounded-none overflow-hidden">
                  <div className="h-full bg-[#E50914] w-[98%]" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs text-gray-300 font-mono mb-1">
                  <span>Hızlı & Zamanında Teslimat</span>
                  <span className="font-bold text-yellow-500">4.9 / 5.0</span>
                </div>
                <div className="w-full h-1.5 bg-black rounded-none overflow-hidden">
                  <div className="h-full bg-[#E50914] w-[95%]" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs text-gray-300 font-mono mb-1">
                  <span>Fiyat / Performans & Güven</span>
                  <span className="font-bold text-yellow-500">4.8 / 5.0</span>
                </div>
                <div className="w-full h-1.5 bg-black rounded-none overflow-hidden">
                  <div className="h-full bg-[#E50914] w-[94%]" />
                </div>
              </div>
            </div>

            {/* Right Action Link */}
            <div className="md:col-span-3 text-center md:text-right">
              <a
                href={BUSINESS_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/10 transition-colors w-full"
              >
                <span>Google'da Tümünü Gör</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#E50914]" />
              </a>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {[
            { key: 'all', label: 'Tüm Yorumlar (98+)' },
            { key: 'kaporta', label: 'Kaporta & Boya' },
            { key: 'usta', label: 'Oğuz Usta & Güven' },
            { key: 'hizli', label: 'Hızlı Teslimat' },
            { key: 'cila', label: 'Pasta Cila & Detay' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterCategory(tab.key)}
              className={`px-4 py-2 rounded-sm text-xs font-mono font-bold uppercase tracking-wider shrink-0 transition-colors border ${
                filterCategory === tab.key
                  ? 'bg-[#E50914] text-white border-[#E50914]'
                  : 'bg-[#161616] text-gray-400 hover:text-white border-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="p-6 sm:p-7 bg-[#161616] hover:bg-[#1C1C1C] transition-colors duration-150 flex flex-col justify-between"
            >
              <div>
                {/* Header: Stars & Time */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center text-yellow-500 text-xs">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-yellow-500" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase">{review.timeAgo}</span>
                </div>

                {/* Review Text */}
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                  "{review.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white uppercase tracking-wider font-['Outfit']">{review.author}</span>
                    <CheckCircle2 className="w-3 h-3 text-[#25D366]" />
                  </div>
                  {review.serviceType && (
                    <span className="text-[10px] text-gray-500 font-mono block mt-0.5">{review.serviceType}</span>
                  )}
                </div>

                <span className="text-[9px] uppercase font-mono font-bold text-gray-400 px-2 py-0.5 rounded-sm bg-white/5 border border-white/5">
                  Google
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Direct Google Reviews Action Button */}
        <div className="mt-10 text-center">
          <a
            href={BUSINESS_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-bold uppercase tracking-wider border border-white/10 transition-colors"
          >
            <span>Google Haritalar'da 98+ Yorumu İnceleyin</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#E50914]" />
          </a>
        </div>
      </div>
    </section>
  );
};
