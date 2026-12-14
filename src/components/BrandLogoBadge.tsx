import React, { useMemo, useRef, useState } from 'react';
import { Camera, Flame } from 'lucide-react';
import { LogoUploadService } from '../services/logoUploadService';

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
  const [imageFailed, setImageFailed] = useState(false);

  const hasValidLogo = Boolean(logoUrl.trim()) && !imageFailed;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onLogoChange) return;
    const result = await uploadService.processLogoFile(file);
    if (result.success && result.dataUrl) {
      setImageFailed(false);
      onLogoChange(result.dataUrl);
    }
    e.target.value = '';
  };

  return (
    <div className="relative mx-auto flex flex-col items-center">
      <div className="group relative h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 rounded-full bg-gradient-to-tr from-brand-ember via-brand-gold to-amber-200 p-[3px] shadow-xl shadow-brand-ember/25">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-brand-card flex flex-col items-center justify-center">
          {hasValidLogo ? (
            <img
              src={logoUrl}
              alt={`${brandName} logo`}
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <>
              <Flame className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 text-brand-ember fill-brand-ember/20" />
              <span className="mt-0.5 text-[11px] sm:text-xs font-bold tracking-[0.22em] text-brand-gold">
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
            className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-dark bg-brand-gold text-black shadow-md hover:bg-amber-400 transition"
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
