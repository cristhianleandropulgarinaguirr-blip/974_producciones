export interface CreativePillar {
  number: string;
  title: string;
  description: string;
  icon: string;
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
