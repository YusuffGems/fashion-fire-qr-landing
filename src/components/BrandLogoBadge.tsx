import React, { useMemo, useRef, useState } from 'react';
import { Camera, Flame } from 'lucide-react';
import { LogoUploadService } from '../services/logoUploadService';
import { OrbitalMensWearRing } from './OrbitalMensWearRing';

interface BrandLogoBadgeProps {
  brandName: string;
  logoUrl: string;
  editable: boolean;
  onLogoChange?: (newLogoUrl: string) => void;
}

export const BrandLogoBadge: React.FC<BrandLogoBadgeProps> = ({
  brandName,
  logoUrl,
  editable,
  onLogoChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadService = useMemo(() => new LogoUploadService(), []);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);

  const trimmedLogo = logoUrl.trim();
  const hasLogo = Boolean(trimmedLogo) && failedUrl !== trimmedLogo;
  const isLoaded = loadedUrl === trimmedLogo;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onLogoChange) return;

    const result = await uploadService.processLogoFile(file);
    if (result.success && result.dataUrl) {
      setFailedUrl(null);
      setLoadedUrl(null);
      onLogoChange(result.dataUrl);
    }

    e.target.value = '';
  };

  return (
    <div className="relative mx-auto flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-36 w-36 sm:h-40 sm:w-40 rounded-full bg-gradient-to-tr from-brand-ember/35 via-brand-gold/30 to-amber-200/15 blur-2xl animate-halo-breath"
      />

      <OrbitalMensWearRing />

      <div className="group relative z-10 h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-gradient-to-tr from-brand-ember via-brand-gold to-amber-200 p-[3px] shadow-xl shadow-brand-ember/25">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-brand-card flex flex-col items-center justify-center">
          {hasLogo ? (
            <>
              {!isLoaded && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 animate-pulse bg-zinc-900 flex flex-col items-center justify-center"
                >
                  <Flame className="h-7 w-7 text-brand-gold/70" />
                </div>
              )}
              <img
                key={trimmedLogo}
                src={trimmedLogo}
                alt={`${brandName} logo`}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                onLoad={() => setLoadedUrl(trimmedLogo)}
                onError={() => setFailedUrl(trimmedLogo)}
                className={`h-full w-full object-cover transition-opacity duration-150 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </>
          ) : (
            <>
              <Flame className="h-9 w-9 sm:h-10 sm:w-10 text-brand-ember fill-brand-ember/20" />
              <span className="mt-0.5 text-xs font-bold tracking-[0.22em] text-brand-gold">
                FF39
              </span>
            </>
          )}

          {editable && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/65 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity text-white"
              aria-label="Update brand logo"
            >
              <Camera className="h-5 w-5 text-brand-gold" />
              <span className="mt-1 text-[10px] font-semibold tracking-wide">Update Logo</span>
            </button>
          )}
        </div>

        {editable && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="absolute -bottom-1 -right-1 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-dark bg-brand-gold text-black shadow-md hover:bg-amber-400 transition"
            title="Upload Logo"
            aria-label="Upload Logo"
          >
            <Camera className="h-4 w-4" />
          </button>
        )}
      </div>

      {editable && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          onChange={handleFileChange}
          className="hidden"
        />
      )}
    </div>
  );
};