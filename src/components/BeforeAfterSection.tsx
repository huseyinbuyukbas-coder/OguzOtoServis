import React, { useState, useRef } from 'react';
import { MessageSquare, Check, Layers, MoveHorizontal, Sparkles } from 'lucide-react';
import { BEFORE_AFTER_DATA } from '../data/mockData';
import { openWhatsApp } from '../utils/whatsapp';
import { BeforeAfterCarCanvas } from './BeforeAfterCarCanvas';

export const BeforeAfterSection: React.FC = () => {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [useRealCarIllustration, setUseRealCarIllustration] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeItem = BEFORE_AFTER_DATA[activeItemIndex];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const width = rect.width;
    const position = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <section id="oncesi-sonrasi" className="py-20 bg-[#0F0F0F] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-block border-l-4 border-[#E50914] pl-4 mb-4">
            <span className="text-[#E50914] text-xs font-black uppercase tracking-[0.3em]">
              Öncesi & Sonrası
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-['Outfit'] mb-4">
            Birebir Aynı Araçta Onarım Farkı
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed">
            Hasarlı, göçüklü ve çizik yüzeylerin Oğuz Usta'nın fırın boya ve el işçiliğiyle fabrika mikronunda ilk günkü kondisyona kavuşma anını canlı karşılaştırın.
          </p>
        </div>

        {/* Category Pills Selector */}
        <div className="flex items-center justify-start sm:justify-start gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {BEFORE_AFTER_DATA.map((item, index) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveItemIndex(index);
                setSliderPosition(50);
              }}
              className={`px-4 py-2.5 rounded-sm text-xs font-mono font-bold uppercase tracking-wider shrink-0 transition-colors flex items-center gap-2 border ${
                activeItemIndex === index
                  ? 'bg-[#E50914] text-white border-[#E50914]'
                  : 'bg-[#161616] text-gray-400 hover:text-white hover:bg-[#1C1C1C] border-white/10'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{item.category}</span>
            </button>
          ))}
        </div>

        {/* Interactive Draggable Before / After Visual Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#161616] border border-white/10 rounded-sm p-5 sm:p-8 shadow-2xl">
          {/* Slider Container */}
          <div className="lg:col-span-8 flex flex-col items-center">
            <div
              ref={containerRef}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative w-full h-[340px] sm:h-[460px] rounded-sm overflow-hidden cursor-ew-resize select-none border border-white/10 bg-[#0A0D14]"
            >
              {/* After Layer (Full background) */}
              <div className="absolute inset-0 w-full h-full pointer-events-none">
                <BeforeAfterCarCanvas isBefore={false} />
              </div>
              <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-sm bg-emerald-600/90 text-white text-[11px] font-mono font-bold uppercase tracking-wider shadow-lg border border-emerald-400/40">
                SONRASI (FIRIN BOYA & ONARILMIŞ)
              </div>

              {/* Before Layer (Clipped layer) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none border-r border-white/40"
                style={{ width: `${sliderPosition}%` }}
              >
                <div
                  className="h-full"
                  style={{
                    width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                    minWidth: '100%'
                  }}
                >
                  <BeforeAfterCarCanvas isBefore={true} />
                </div>
                <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-sm bg-[#E50914]/90 text-white text-[11px] font-mono font-bold uppercase tracking-wider shadow-lg border border-red-400/40">
                  ÖNCESİ (HASARLI & GÖÇÜK)
                </div>
              </div>

              {/* Divider Line & Center Draggable Handle */}
              <div
                className="absolute top-0 bottom-0 z-30 pointer-events-none flex items-center justify-center"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
              >
                <div className="w-[3px] h-full bg-white shadow-[0_0_15px_rgba(229,9,20,0.8)]" />
                <div className="absolute w-10 h-10 rounded-sm bg-white text-black flex items-center justify-center shadow-2xl border-2 border-[#E50914]">
                  <MoveHorizontal className="w-5 h-5 text-[#E50914]" />
                </div>
              </div>
            </div>

            {/* Slider Hint */}
            <div className="flex items-center justify-between w-full mt-3 text-xs font-mono uppercase text-gray-400 px-1">
              <span className="font-bold text-[#E50914]">← Hasarlı & Göçük Durum</span>
              <span className="text-[11px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-sm text-gray-300">
                Kaydırarak Karşılaştırın ({Math.round(sliderPosition)}%)
              </span>
              <span className="font-bold text-emerald-400">Fırın Boya & Kusursuz Hali →</span>
            </div>
          </div>

          {/* Details & WhatsApp Action for this specific operation */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full">
            <div>
              <span className="text-[11px] font-mono font-bold text-[#E50914] uppercase tracking-wider block mb-1">
                {activeItem.category}
              </span>
              <h3 className="text-xl font-bold text-white font-['Outfit'] mb-3 uppercase tracking-wide">
                {activeItem.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                {activeItem.description}
              </p>

              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                Uygulanan Aşamalar
              </h4>
              <ul className="space-y-2.5 mb-8">
                {activeItem.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-200">
                    <div className="w-4 h-4 rounded-sm bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => openWhatsApp(`Merhaba Oğuz Usta, Öncesi/Sonrası galerinizdeki "${activeItem.title}" benzeri bir işlem için fiyat ve süre bilgisi almak istiyorum.`)}
                className="w-full py-3.5 px-4 rounded-sm bg-[#25D366] hover:bg-green-600 text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Bu İşlem İçin Fiyat Al</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
