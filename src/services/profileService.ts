import { dispatchAnalyticsEvent, resolveActiveLinks } from '../api/linkResolverApi';
import { ProfileRepository } from '../database/profileRepository';
import { BrandProfile, LinkPlatform, SocialLinkConfig } from '../types/brand';
import { validateBrandProfile, ValidationResult } from '../validation/profileSchema';
import { DEFAULT_FASHION_FIRE_PROFILE } from './defaultProfile';

export class ProfileService {
  constructor(private readonly repository: ProfileRepository) {}

  loadProfile(): BrandProfile {
    const saved = this.repository.getProfile();
    if (!saved) {
      this.repository.saveProfile(DEFAULT_FASHION_FIRE_PROFILE);
      return DEFAULT_FASHION_FIRE_PROFILE;
    }

    const codeTime = Date.parse(DEFAULT_FASHION_FIRE_PROFILE.updatedAt) || 0;
    const savedTime = Date.parse(saved.updatedAt) || 0;

    if (codeTime > savedTime) {
      this.repository.saveProfile(DEFAULT_FASHION_FIRE_PROFILE);
      return DEFAULT_FASHION_FIRE_PROFILE;
    }

    const savedLogo = saved.logoUrl?.trim() ?? '';
    const resolvedLogo =
      savedLogo && !savedLogo.startsWith('data:')
        ? savedLogo
        : DEFAULT_FASHION_FIRE_PROFILE.logoUrl;

    return {
      ...DEFAULT_FASHION_FIRE_PROFILE,
      ...saved,
      logoUrl: resolvedLogo,
    };
  }

  updateProfile(draft: BrandProfile): ValidationResult<BrandProfile> {
    const candidate: BrandProfile = {
      ...draft,
      updatedAt: new Date().toISOString(),
    };
    const validation = validateBrandProfile(candidate);
    if (!validation.success || !validation.data) {
      return validation;
    }

    this.repository.saveProfile(validation.data);
    return validation;
  }

  resetToDefaults(): BrandProfile {
    this.repository.resetProfile();
    this.repository.saveProfile(DEFAULT_FASHION_FIRE_PROFILE);
    return DEFAULT_FASHION_FIRE_PROFILE;
  }

  getActiveLinks(profile: BrandProfile): SocialLinkConfig[] {
    return resolveActiveLinks(profile);
  }

  async recordLinkClick(linkId: string, platform: LinkPlatform, url: string): Promise<void> {
    this.repository.appendClick({
      linkId,
      platform,
      timestamp: new Date().toISOString(),
    });
    await dispatchAnalyticsEvent(platform, url);
  }

  getClickCounts(): Record<string, number> {
    return this.repository.getClicks().reduce<Record<string, number>>((acc, item) => {
      acc[item.linkId] = (acc[item.linkId] ?? 0) + 1;
      return acc;
    }, {});
  }
}