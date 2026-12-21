import React from 'react';
import { Globe, Instagram, MapPin, MessageCircle, Star } from 'lucide-react';
import { LinkPlatform } from '../types/brand';

interface PlatformIconProps {
  platform: LinkPlatform;
  className?: string;
}

export const PlatformIcon: React.FC<PlatformIconProps> = ({ platform, className = 'w-5 h-5' }) => {
  switch (platform) {
    case 'instagram':
      return <Instagram className={className} />;
    case 'whatsapp':
      return <MessageCircle className={className} />;
    case 'maps':
      return <MapPin className={className} />;
    case 'reviews':
      return <Star className={className} />;
    case 'website':
    default:
      return <Globe className={className} />;
  }
};
