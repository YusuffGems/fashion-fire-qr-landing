import { z } from 'zod';
import { BrandProfile } from '../types/brand';

const optionalUrlSchema = z
  .string()
  .trim()
  .refine((val) => val === '' || /^https?:\/\/.+/i.test(val), {
    message: 'Must be a valid HTTP/HTTPS URL',
  });

const optionalLogoSchema = z
  .string()
  .trim()
  .refine(
    (val) =>
      val === '' ||
      /^https?:\/\/.+/i.test(val) ||
      /^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,/i.test(val) ||
      val.startsWith('/'),
    {
      message: 'Logo must be a valid image upload, path, or HTTPS URL',
    }
  );

const whatsappNumberSchema = z
  .string()
  .trim()
  .refine((val) => val === '' || /^\+?[1-9]\d{7,14}$/.test(val.replace(/[\s()-]/g, '')), {
    message: 'Enter a valid phone number with country code (e.g. +91 8939736143)',
  });

export const brandProfileSchema = z.object({
  brandName: z.string().trim().min(1, 'Brand name is required').max(60),
  tagline: z.string().trim().max(120),
  locationLabel: z.string().trim().max(80),
  logoUrl: optionalLogoSchema,
  whatsappNumber: whatsappNumberSchema,
  whatsappPrefill: z.string().trim().max(200),
  instagramUrl: optionalUrlSchema,
  googleMapsUrl: optionalUrlSchema,
  googleReviewsUrl: optionalUrlSchema,
  websiteUrl: optionalUrlSchema,
  updatedAt: z.string(),
});

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  errors: Record<string, string>;
}

export function validateBrandProfile(input: BrandProfile): ValidationResult<BrandProfile> {
  const parsed = brandProfileSchema.safeParse(input);
  if (parsed.success) {
    return { success: true, data: parsed.data, errors: {} };
  }

  const errors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0]?.toString() ?? 'form';
    if (!errors[key]) {
      errors[key] = issue.message;
    }
  }
  return { success: false, errors };
}
