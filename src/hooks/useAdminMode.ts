import { useMemo } from 'react';

export function useAdminMode(): boolean {
  return useMemo(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === 'true';
  }, []);
}

export function getPublicLandingUrl(): string {
  if (typeof window === 'undefined') {
    return 'https://fashionfire.studio';
  }
  return `${window.location.origin}${window.location.pathname}`;
}
