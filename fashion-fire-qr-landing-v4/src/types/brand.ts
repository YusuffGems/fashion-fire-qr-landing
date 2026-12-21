export type LinkPlatform = 'instagram' | 'whatsapp' | 'maps' | 'reviews' | 'website';

export interface SocialLinkConfig {
  id: string;
  platform: LinkPlatform;
  title: string;
  subtitle: string;
  url: string;
  enabled: boolean;
  accentColor: string;
}

export interface BrandProfile {
  brandName: string;
  tagline: string;
  locationLabel: string;
  logoUrl: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  instagramUrl: string;
  googleMapsUrl: string;
  googleReviewsUrl: string;
  websiteUrl: string;
  updatedAt: string;
}

export interface LinkClickRecord {
  linkId: string;
  platform: LinkPlatform;
  timestamp: string;
}
