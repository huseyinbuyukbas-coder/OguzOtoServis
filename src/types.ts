export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  imageUrl: string;
  badge?: string;
  whatsappMessage: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  timeAgo: string;
  text: string;
  category: 'kaporta' | 'hizmet' | 'hizli' | 'usta' | 'cila';
  serviceType?: string;
  verified: boolean;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  details: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'kaporta' | 'boya' | 'hasar' | 'temizlik' | 'cila' | 'servis';
  imageUrl: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface WhyUsPillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlightText?: string;
}
