import React, { useEffect, useState } from 'react';
import { RotateCcw, Save, X } from 'lucide-react';
import { BrandProfile } from '../types/brand';
import { ValidationResult } from '../validation/profileSchema';
import { FormField } from './FormField';
import { LogoUploadField } from './LogoUploadField';

interface SetupDrawerProps {
  isOpen: boolean;
  profile: BrandProfile;
  onClose: () => void;
  onSave: (updated: BrandProfile) => ValidationResult<BrandProfile>;
  onReset: () => void;
}

export const SetupDrawer: React.FC<SetupDrawerProps> = ({
  isOpen,
  profile,
  onClose,
  onSave,
  onReset,
}) => {
  const [draft, setDraft] = useState<BrandProfile>(profile);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setDraft(profile);
    setErrors({});
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const updateField = <K extends keyof BrandProfile>(key: K, value: BrandProfile[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = onSave(draft);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="relative h-full w-full max-w-md overflow-y-auto border-l border-zinc-800 bg-brand-card p-5 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white">Fashion Fire – QR Setup</h2>
            <p className="text-xs text-zinc-400">
              Update your logo or links. Leave blank to hide a link.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            aria-label="Close setup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <LogoUploadField
            logoUrl={draft.logoUrl}
            error={errors.logoUrl}
            onChange={(url) => updateField('logoUrl', url)}
          />

          <FormField
            id="brandName"
            label="Brand Name"
            value={draft.brandName}
            error={errors.brandName}
            onChange={(v) => updateField('brandName', v)}
          />

          <FormField
            id="tagline"
            label="Tagline"
            value={draft.tagline}
            error={errors.tagline}
            onChange={(v) => updateField('tagline', v)}
          />

          <FormField
            id="instagramUrl"
            label="Instagram URL"
            value={draft.instagramUrl}
            placeholder="https://www.instagram.com/..."
            error={errors.instagramUrl}
            onChange={(v) => updateField('instagramUrl', v)}
          />

          <FormField
            id="whatsappNumber"
            label="WhatsApp Number (with country code)"
            value={draft.whatsappNumber}
            placeholder="+91 8939736143"
            error={errors.whatsappNumber}
            onChange={(v) => updateField('whatsappNumber', v)}
          />

          <FormField
            id="googleMapsUrl"
            label="Google Maps Location URL"
            value={draft.googleMapsUrl}
            placeholder="https://maps.app.goo.gl/..."
            error={errors.googleMapsUrl}
            onChange={(v) => updateField('googleMapsUrl', v)}
          />

          <FormField
            id="googleReviewsUrl"
            label="Google Reviews URL"
            value={draft.googleReviewsUrl}
            placeholder="https://g.page/r/..."
            error={errors.googleReviewsUrl}
            onChange={(v) => updateField('googleReviewsUrl', v)}
          />

          <FormField
            id="websiteUrl"
            label="Website / Lookbook URL (Optional)"
            value={draft.websiteUrl}
            placeholder="https://..."
            helperText="Add later whenever ready"
            error={errors.websiteUrl}
            onChange={(v) => updateField('websiteUrl', v)}
          />

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-zinc-800">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 px-3.5 py-2.5 text-xs font-medium text-zinc-300 hover:bg-zinc-800 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gold px-5 py-2.5 text-xs font-semibold text-black hover:bg-amber-400 transition"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
