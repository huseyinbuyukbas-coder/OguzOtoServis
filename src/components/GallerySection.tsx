import React, { useState } from 'react';
import { X, MessageSquare, ZoomIn } from 'lucide-react';
import { GALLERY_DATA } from '../data/mockData';
import { GalleryItem } from '../types';
import { openWhatsApp } from '../utils/whatsapp';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const filteredPhotos = activeCategory === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((p) => p.category === activeCategory);

  const categories = [
    { key: 'all', label: 'Tümü' },
    { key: 'kaporta', label: 'Kaporta' },
    { key: 'boya', label: 'Boya' },
    { key: 'hasar', label: 'Hasar Onarım' },
    { key: 'temizlik', label: 'Detaylı Temizlik' },
    { key: 'cila', label: 'Pasta Cila' },
    { key: 'servis', label: 'Servis' },
  ];

  return (
    <section id="galeri" className="py-20 bg-[#121212] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-block border-l-4 border-[#E50914] pl-4 mb-4">
            <span className="text-[#E50914] text-xs font-black uppercase tracking-[0.3em]">
              Atölyemizden Kareler
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-['Outfit'] mb-4">
            Oğuz Oto Servis'ten Kareler
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed">
            Tamamlanan kaporta, boya, pasta cila ve detaylı bakım çalışmalarımızdan örnekler.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start sm:justify-start gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-sm text-xs font-mono font-bold uppercase tracking-wider shrink-0 transition-colors border ${
                activeCategory === cat.key
                  ? 'bg-[#E50914] text-white border-[#E50914]'
                  : 'bg-[#161616] text-gray-400 hover:text-white border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Photos Grid - Geometric Balance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="relative h-64 overflow-hidden cursor-pointer group bg-[#161616]"
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90 contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 right-3 w-8 h-8 rounded-sm bg-black/70 backdrop-blur-xs flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity border border-white/10">
                <ZoomIn className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[9px] uppercase font-mono font-bold text-[#E50914] block mb-1">
                  {photo.category}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-white font-['Outfit'] uppercase tracking-wide truncate">
                  {photo.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Zoom Modal */}
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-150">
            <div className="relative max-w-3xl w-full bg-[#121212] rounded-sm overflow-hidden border border-white/15 shadow-2xl">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 z-10 p-2.5 rounded-sm bg-black/80 hover:bg-black text-white transition-colors border border-white/10"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-h-[60vh] w-full overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-contain max-h-[60vh]"
                />
              </div>

              <div className="p-6">
                <span className="text-[10px] uppercase font-mono font-bold text-[#E50914] mb-1 block">
                  {selectedPhoto.category}
                </span>
                <h3 className="text-xl font-bold text-white font-['Outfit'] mb-2 uppercase tracking-wide">
                  {selectedPhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 mb-5">
                  {selectedPhoto.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
                  <button
                    onClick={() => {
                      openWhatsApp(`Merhaba Oğuz Usta, galerinizdeki "${selectedPhoto.title}" görseli hakkında benzer bir işlem için bilgi almak istiyorum.`);
                      setSelectedPhoto(null);
                    }}
                    className="w-full py-3.5 rounded-sm bg-[#25D366] hover:bg-green-600 text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Bu İşlem İçin Fiyat Al</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
