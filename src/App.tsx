import React, { useEffect, useState } from 'react';
import fashionFireLogo from './Logo/Fashion-Fire-3D-Logo11.png';
import { BrandHeader } from './components/BrandHeader';
import { LinkCard } from './components/LinkCard';
import { QrModal } from './components/QrModal';
import { SetupDrawer } from './components/SetupDrawer';
import { getPublicLandingUrl, useAdminMode } from './hooks/useAdminMode';
import { useBrandProfile } from './hooks/useBrandProfile';
import { SocialLinkConfig } from './types/brand';

export const App: React.FC = () => {
  const {
    profile,
    activeLinks,
    clickCounts,
    saveProfile,
    updateLogo,
    resetProfile,
    trackClick,
  } = useBrandProfile();
  const isAdmin = useAdminMode();
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isSetupOpen, setIsSetupOpen] = useState(false);

  const publicLandingUrl = getPublicLandingUrl();

  useEffect(() => {
    const img = new Image();
    img.decoding = 'async';
    img.src = fashionFireLogo;
  }, []);

  const handleLinkSelect = (link: SocialLinkConfig) => {
    void trackClick(link.id, link.platform, link.url);
  };

  return (
    <div className="min-h-[100dvh] w-full bg-brand-dark text-zinc-100 relative overflow-x-hidden flex flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-10 lg:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full bg-brand-ember/15 blur-3xl"
      />

      <main className="relative z-10 w-full max-w-[440px] sm:max-w-[480px] md:max-w-[520px] rounded-3xl sm:border sm:border-zinc-800/80 sm:bg-brand-card/75 sm:backdrop-blur-xl sm:p-8 md:p-10 sm:shadow-2xl">
        <BrandHeader
          profile={profile}
          isAdmin={isAdmin}
          onOpenQr={() => setIsQrOpen(true)}
          onOpenSetup={() => setIsSetupOpen(true)}
          onLogoChange={(logoUrl) => void updateLogo(logoUrl)}
        />

        <section aria-label="Official Links" className="space-y-3 sm:space-y-3.5">
          {activeLinks.length > 0 ? (
            activeLinks.map((link) => (
              <LinkCard
                key={link.id}
                link={link}
                clicks={clickCounts[link.id] ?? 0}
                showStats={isAdmin}
                onSelect={handleLinkSelect}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-800 p-8 text-center">
              <p className="text-sm text-zinc-400">No links configured yet.</p>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setIsSetupOpen(true)}
                  className="mt-3 rounded-xl bg-brand-gold px-4 py-2 text-xs font-semibold text-black"
                >
                  Configure Links
                </button>
              )}
            </div>
          )}
        </section>

        <footer className="mt-8 sm:mt-10 text-center text-[11px] sm:text-xs text-zinc-500 space-y-1">
          <p>
            © {new Date().getFullYear()} {profile.brandName} • Scan &amp; Connect
          </p>
          <p>
            Designed &amp; Developed by{' '}
            <a
              href="https://www.yusuffux.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-gold hover:text-amber-300 underline underline-offset-2 transition"
            >
              Mohammed Yusuff
            </a>
          </p>
        </footer>
      </main>

      {isAdmin && (
        <>
          <QrModal
            isOpen={isQrOpen}
            brandName={profile.brandName}
            defaultUrl={publicLandingUrl}
            onClose={() => setIsQrOpen(false)}
          />

          <SetupDrawer
            isOpen={isSetupOpen}
            profile={profile}
            onClose={() => setIsSetupOpen(false)}
            onSave={saveProfile}
            onReset={resetProfile}
          />
        </>
      )}
    </div>
  );
};

export default App;