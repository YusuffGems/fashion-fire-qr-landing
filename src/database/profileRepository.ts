import { BrandProfile, LinkClickRecord } from '../types/brand';
import { StorageAdapter } from './storageAdapter';

export interface ProfileRepository {
  getProfile(): BrandProfile | null;
  saveProfile(profile: BrandProfile): void;
  resetProfile(): void;
  getClicks(): LinkClickRecord[];
  appendClick(record: LinkClickRecord): void;
}

const PROFILE_KEY = 'brand_profile_v1';
const CLICKS_KEY = 'link_clicks_v1';

export class BrowserProfileRepository implements ProfileRepository {
  constructor(private readonly storage: StorageAdapter) {}

  getProfile(): BrandProfile | null {
    return this.storage.getItem<BrandProfile>(PROFILE_KEY);
  }

  saveProfile(profile: BrandProfile): void {
    this.storage.setItem(PROFILE_KEY, profile);
  }

  resetProfile(): void {
    this.storage.removeItem(PROFILE_KEY);
  }

  getClicks(): LinkClickRecord[] {
    return this.storage.getItem<LinkClickRecord[]>(CLICKS_KEY) ?? [];
  }

  appendClick(record: LinkClickRecord): void {
    const existing = this.getClicks();
    const updated = [...existing.slice(-249), record];
    this.storage.setItem(CLICKS_KEY, updated);
  }
}
