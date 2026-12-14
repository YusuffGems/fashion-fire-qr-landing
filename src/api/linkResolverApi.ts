import { BrandProfile, LinkPlatform, SocialLinkConfig } from '../types/brand';

export function buildWhatsAppUrl(phoneWithCountryCode: string, message: string): string {
  const digitsOnly = phoneWithCountryCode.replace(/\D/g, '');
  if (!digitsOnly) return '';
  const encodedText = encodeURIComponent(message.trim());
  return encodedText
    ? `https://wa.me/${digitsOnly}?text=${encodedText}`
    : `https://wa.me/${digitsOnly}`;
}

export function resolveActiveLinks(profile: BrandProfile): SocialLinkConfig[] {
  const whatsappUrl = buildWhatsAppUrl(profile.whatsappNumber, profile.whatsappPrefill);

  const candidates: SocialLinkConfig[] = [
    {
      id: 'link-instagram',
      platform: 'instagram',
      title: 'Instagram — @ff39studio',
      subtitle: 'Latest drops, reels & studio lookbooks',
      url: profile.instagramUrl.trim(),
      enabled: Boolean(profile.instagramUrl.trim()),
      accentColor: '#E1306C',
    },
    {
      id: 'link-whatsapp',
      platform: 'whatsapp',
      title: 'Chat on WhatsApp',
      subtitle: profile.whatsappNumber.trim() || 'Direct styling & order inquiries',
      url: whatsappUrl,
      enabled: Boolean(whatsappUrl),
      accentColor: '#25D366',
    },
    {
      id: 'link-maps',
      platform: 'maps',
      title: 'Visit Our Store',
      subtitle: 'Open directions on Google Maps',
      url: profile.googleMapsUrl.trim(),
      enabled: Boolean(profile.googleMapsUrl.trim()),
      accentColor: '#4285F4',
    },
    {
      id: 'link-reviews',
      platform: 'reviews',
      title: 'Rate Us on Google',
      subtitle: 'Share your Fashion Fire experience',
      url: profile.googleReviewsUrl.trim(),
      enabled: Boolean(profile.googleReviewsUrl.trim()),
      accentColor: '#FBBC05',
    },
    {
      id: 'link-website',
      platform: 'website',
      title: 'Official Lookbook & Store',
      subtitle: 'Browse full catalog online',
      url: profile.websiteUrl.trim(),
      enabled: Boolean(profile.websiteUrl.trim()),
      accentColor: '#D4AF37',
    },
  ];

  return candidates.filter((item) => item.enabled);
}

export async function dispatchAnalyticsEvent(
  platform: LinkPlatform,
  url: string
): Promise<void> {
  if (typeof navigator !== 'undefined' && 'sendBeacon' in navigator) {
    void platform;
    void url;
  }
}
