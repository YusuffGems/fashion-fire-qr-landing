import { useCallback, useMemo, useState } from 'react';
import { BrowserProfileRepository } from '../database/profileRepository';
import { LocalStorageAdapter } from '../database/storageAdapter';
import { ProfileService } from '../services/profileService';
import { BrandProfile, LinkPlatform } from '../types/brand';

export function useBrandProfile() {
  const service = useMemo(() => {
    const adapter = new LocalStorageAdapter('ff_qr_');
    const repository = new BrowserProfileRepository(adapter);
    return new ProfileService(repository);
  }, []);

  const [profile, setProfile] = useState<BrandProfile>(() => service.loadProfile());
  const [clickCounts, setClickCounts] = useState<Record<string, number>>(() =>
    service.getClickCounts()
  );

  const activeLinks = useMemo(() => service.getActiveLinks(profile), [service, profile]);

  const saveProfile = useCallback(
    (updated: BrandProfile) => {
      const result = service.updateProfile(updated);
      if (result.success && result.data) {
        setProfile(result.data);
      }
      return result;
    },
    [service]
  );

  const updateLogo = useCallback(
    (logoUrl: string) => {
      const result = service.updateProfile({ ...profile, logoUrl });
      if (result.success && result.data) {
        setProfile(result.data);
      }
      return result;
    },
    [service, profile]
  );

  const resetProfile = useCallback(() => {
    const defaults = service.resetToDefaults();
    setProfile(defaults);
  }, [service]);

  const trackClick = useCallback(
    async (linkId: string, platform: LinkPlatform, url: string) => {
      await service.recordLinkClick(linkId, platform, url);
      setClickCounts(service.getClickCounts());
    },
    [service]
  );

  return {
    profile,
    activeLinks,
    clickCounts,
    saveProfile,
    updateLogo,
    resetProfile,
    trackClick,
  };
}
