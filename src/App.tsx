import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ProcessSection } from './components/ProcessSection';
import { GallerySection } from './components/GallerySection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { QuickQuoteModal } from './components/QuickQuoteModal';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string | undefined>(undefined);

  const handleOpenQuoteModal = (serviceTitle?: string) => {
    setSelectedServiceTitle(serviceTitle);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white flex flex-col selection:bg-[#E50914] selection:text-white font-sans">
      {/* 1. Header with Sticky Nav & Quick CTAs */}
      <Header onOpenQuoteModal={() => handleOpenQuoteModal()} />

      <main className="flex-grow">
        {/* 2. Hero Section */}
        <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 3. Trust Bar (Güven Barı) */}
        <TrustBar />

        {/* 4. Services (Hizmetler) */}
        <ServicesSection
          onSelectServiceForQuote={(title) => handleOpenQuoteModal(title)}
        />

        {/* 5. Why Oğuz Oto Servis? (Neden Biz?) */}
        <WhyUsSection />

        {/* 6. Interactive Before / After Gallery (Öncesi / Sonrası) */}
        <BeforeAfterSection />

        {/* 7. Real Google Reviews (Google Yorumları) */}
        <ReviewsSection />

        {/* 8. Service Process (Süreç Bölümü) */}
        <ProcessSection />

        {/* 9. Photo Gallery (Galeri) */}
        <GallerySection />

        {/* 10. FAQ (Sıkça Sorulan Sorular) */}
        <FAQSection />

        {/* 11. Contact & Map (İletişim & Konum) */}
        <ContactSection />
      </main>

      {/* 12. Footer */}
      <Footer />

      {/* 13. Mobile Sticky Action Bar */}
      <MobileStickyBar />

      {/* 14. Quick Photo / Estimate Modal */}
      <QuickQuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialServiceId={selectedServiceTitle}
      />
    </div>
  );
}
