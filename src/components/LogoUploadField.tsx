import React, { useMemo, useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { LogoUploadService } from '../services/logoUploadService';

interface LogoUploadFieldProps {
  logoUrl: string;
  error?: string;
  onChange: (newLogoUrl: string) => void;
}

export const LogoUploadField: React.FC<LogoUploadFieldProps> = ({
  logoUrl,
  error,
  onChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const uploadService = useMemo(() => new LogoUploadService(), []);
  const [uploadError, setUploadError] = useState<string>('');

  const handleSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const result = await uploadService.processLogoFile(file);
    if (!result.success || !result.dataUrl) {
      setUploadError(result.error ?? 'Upload failed');
      return;
    }
    setUploadError('');
    onChange(result.dataUrl);
    e.target.value = '';
  };

  const activeError = uploadError || error;

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-brand-gold/40 bg-zinc-900 flex items-center justify-center">
            {logoUrl ? (
              <img src={logoUrl} alt="Logo preview" className="h-full w-full object-cover" />
            ) : (
              <span className="text-[10px] font-bold tracking-widest text-brand-gold">FF39</span>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-zinc-200">Center Circle Logo</p>
            <p className="truncate text-[11px] text-zinc-500">
              {logoUrl ? 'Custom logo active' : 'Using default FF39 emblem'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-brand-gold/40 bg-brand-gold/10 px-3 py-1.5 text-xs font-medium text-brand-gold hover:bg-brand-gold/20 transition"
          >
            <ImagePlus className="h-3.5 w-3.5" />
            <span>Upload</span>
          </button>

          {logoUrl && (
            <button
              type="button"
              onClick={() => {
                setUploadError('');
                onChange('');
              }}
              className="rounded-xl border border-zinc-800 p-1.5 text-zinc-400 hover:border-red-500/50 hover:text-red-400 transition"
              title="Remove custom logo"
              aria-label="Remove custom logo"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        onChange={handleSelect}
        className="hidden"
      />

      {activeError && <p className="mt-2 text-xs text-red-400">{activeError}</p>}
    </div>
  );
};
