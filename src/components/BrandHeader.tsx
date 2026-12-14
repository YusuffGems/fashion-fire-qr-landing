import React from 'react';
import { QrCode, SlidersHorizontal } from 'lucide-react';
import { BrandProfile } from '../types/brand';
import { BrandLogoBadge } from './BrandLogoBadge';

interface BrandHeaderProps {
  profile: BrandProfile;
  isAdmin: boolean;
  onOpenQr: () => void;
  onOpenSetup: () => void;
  onLogoChange: (logoUrl: string) => void;
}

export const BrandHeader: React.FC<BrandHeaderProps> = ({
  profile,
  isAdmin,
  onOpenQr,
  onOpenSetup,
  onLogoChange,
}) => {
  return (
    <header className="relative flex flex-col items-center text-center pt-2 pb-6 sm:pb-8">
      {isAdmin && (
        <div className="w-full flex justify-between items-center mb-6">
          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-brand-gold/60 hover:text-brand-gold transition"
            aria-label="Show QR Code"
          >
            <QrCode className="w-4 h-4 text-brand-gold" />
            <span>QR Code</span>
          </button>

          <button
            type="button"
            onClick={onOpenSetup}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-brand-gold/60 hover:text-brand-gold transition"
            aria-label="Edit QR Setup"
          >
            <SlidersHorizontal className="w-4 h-4 text-brand-gold" />
            <span>QR Setup</span>
          </button>
        </div>
      )}

      <div className="mb-4">
        <BrandLogoBadge
          brandName={profile.brandName}
          logoUrl={profile.logoUrl}
          editable={isAdmin}
          onLogoChange={onLogoChange}
        />
      </div>

      <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
        {profile.brandName}
      </h1>

      {profile.tagline && (
        <p className="mt-2 max-w-md text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed">
          {profile.tagline}
        </p>
      )}

      {profile.locationLabel && (
        <span className="mt-3.5 inline-flex items-center rounded-full border border-brand-gold/25 bg-brand-gold/10 px-3.5 py-1 text-xs font-medium text-brand-gold">
          {profile.locationLabel}
        </span>
      )}
    </header>
  );
};
