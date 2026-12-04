export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName?: string;
  badges?: string[];
}

export interface ServiceCategory {
  id: string;
  categoryCode: string;
  categoryLabel: string;
  title: string;
  tag: string;
  mockupSlotId: string;
  mockupAspect?: string;
  mockupTitle: string;
  items: ServiceItem[];
  footerTag: string;
}

export interface CreativePillar {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  category: 'videoclips' | 'art-direction' | 'artist-photo' | 'merch';
  categoryLabel: string;
  tagline: string;
  subGenre: string;
  location: string;
  description: string;
  credits: string;
  actionText: string;
  mockupSlotId: string;
  formatBadge: string;
  year: string;
  featured?: boolean;
}

export interface ImageSlotData {
  id: string;
  title: string;
  section: string;
  url: string | null;
  aspectRatio: string;
  recommendedSize: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  projectDetails: string;
}
