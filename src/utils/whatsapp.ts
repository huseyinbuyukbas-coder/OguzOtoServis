export const BUSINESS_INFO = {
  name: 'OĞUZ OTO SERVİS',
  subtitle: 'Oto Kaporta Boya • Hasar Onarım • Detaylı İç Temizlik • Oto Servis',
  phoneDisplay: '0539 561 43 04',
  phoneRaw: '+905395614304',
  phoneTel: 'tel:+905395614304',
  address: 'Çobançeşme, Ergenekon Sk. Kıroğlu Apt No: 43/B, 34196 Bahçelievler / İstanbul',
  district: 'Bahçelievler / İstanbul',
  googleRating: 4.8,
  googleReviewCount: 98,
  yandexRating: 3.6,
  yandexReviewCount: 5,
  instagramUrl: 'https://www.instagram.com/oguzotoservis',
  tiktokUrl: 'https://www.tiktok.com/@oguzotofullservis',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=%C3%87oban%C3%A7e%C5%9Fme,+Ergenekon+Sk.+K%C4%B1ro%C4%9Flu+Apt+No:+43/B,+34196+Bah%C3%A7elievler+/+%C4%B0stanbul',
  googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=%C3%87oban%C3%A7e%C5%9Fme,+Ergenekon+Sk.+K%C4%B1ro%C4%9Flu+Apt+No:+43/B,+34196+Bah%C3%A7elievler+/+%C4%B0stanbul',
  workingHoursWeekday: '08:30 - 19:30',
  workingHoursWeekend: '09:00 - 18:00 (Pazar: Bilgi & Randevu için WhatsApp)',
};

/**
 * Generate a WhatsApp chat URL with prefilled text
 */
export function getWhatsAppUrl(message?: string): string {
  const defaultMessage = 'Merhaba Oğuz Oto Servis, aracım için bilgi ve fiyat almak istiyorum.';
  const text = message && message.trim().length > 0 ? message : defaultMessage;
  return `https://wa.me/905395614304?text=${encodeURIComponent(text)}`;
}

/**
 * Open WhatsApp directly
 */
export function openWhatsApp(message?: string): void {
  const url = getWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
