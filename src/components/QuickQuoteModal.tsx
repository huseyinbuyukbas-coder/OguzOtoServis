import React, { useState } from 'react';
import { X, MessageSquare, Camera, Phone, Sparkles } from 'lucide-react';
import { SERVICES_DATA } from '../data/mockData';
import { openWhatsApp, BUSINESS_INFO } from '../utils/whatsapp';

interface QuickQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export const QuickQuoteModal: React.FC<QuickQuoteModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
}) => {
  const [selectedService, setSelectedService] = useState<string>(
    initialServiceId || SERVICES_DATA[0].title
  );
  const [carModel, setCarModel] = useState('');
  const [damageDescription, setDamageDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let message = `Merhaba Oğuz Usta, web siteniz üzerinden ulaşıyorum.\n\n`;
    message += `📋 Hizmet: ${selectedService}\n`;
    if (carModel.trim()) {
      message += `🚗 Araç: ${carModel.trim()}\n`;
    }
    if (damageDescription.trim()) {
      message += `📝 Açıklama: ${damageDescription.trim()}\n`;
    }
    message += `\nHasarlı bölgenin fotoğrafını ekleyerek fiyat ve süre bilgisi almak istiyorum.`;

    openWhatsApp(message);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-150">
      <div className="bg-[#121212] border border-white/15 rounded-sm max-w-lg w-full overflow-hidden shadow-2xl relative">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-sm bg-[#E50914]/20 text-[#E50914] border border-[#E50914]/30 flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-['Outfit'] uppercase tracking-wide">
                Hızlı Fiyat & Bilgi Al
              </h3>
              <p className="text-xs text-gray-400 font-mono">
                Oğuz Usta'ya doğrudan WhatsApp mesajı oluşturun
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-sm bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors border border-white/10"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Service Selector */}
          <div>
            <label className="block text-xs font-mono font-bold text-gray-300 uppercase tracking-wider mb-2">
              İlgilendiğiniz Hizmet:
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-[#161616] border border-white/10 rounded-sm px-3.5 py-3 text-xs text-white focus:outline-none focus:border-[#E50914] transition-colors"
            >
              {SERVICES_DATA.map((srv) => (
                <option key={srv.id} value={srv.title} className="bg-[#161616] text-white">
                  {srv.title}
                </option>
              ))}
            </select>
          </div>

          {/* Car Brand / Model */}
          <div>
            <label className="block text-xs font-mono font-bold text-gray-300 uppercase tracking-wider mb-2">
              Araç Marka & Model (İsteğe Bağlı):
            </label>
            <input
              type="text"
              placeholder="Örn: 2021 Renault Megane, VW Golf vb."
              value={carModel}
              onChange={(e) => setCarModel(e.target.value)}
              className="w-full bg-[#161616] border border-white/10 rounded-sm px-3.5 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#E50914] transition-colors"
            />
          </div>

          {/* Damage / Request Description */}
          <div>
            <label className="block text-xs font-mono font-bold text-gray-300 uppercase tracking-wider mb-2">
              Hasar Durumu veya Talebiniz:
            </label>
            <textarea
              rows={3}
              placeholder="Örn: Sağ ön kapıda sürtme ve çizik var, tampon tırnağı kırık..."
              value={damageDescription}
              onChange={(e) => setDamageDescription(e.target.value)}
              className="w-full bg-[#161616] border border-white/10 rounded-sm px-3.5 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#E50914] transition-colors resize-none"
            />
          </div>

          {/* Helpful Tip */}
          <div className="p-3 rounded-sm bg-[#161616] border border-white/10 flex items-start gap-2.5 text-xs text-gray-300">
            <Sparkles className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
            <span>
              Butona bastığınızda WhatsApp açılacak ve hasarlı bölgenin fotoğrafını ekleyerek Oğuz Usta'ya anında gönderebileceksiniz.
            </span>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-sm bg-[#25D366] hover:bg-green-600 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>WhatsApp'ta Aç & Fotoğraf Gönder</span>
            </button>

            <a
              href={BUSINESS_INFO.phoneTel}
              className="py-3 px-5 rounded-sm bg-[#E50914] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shrink-0"
            >
              <Phone className="w-4 h-4" />
              <span>Ara</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
