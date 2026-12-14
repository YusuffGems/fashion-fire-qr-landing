import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SocialLinkConfig } from '../types/brand';
import { PlatformIcon } from './PlatformIcon';

interface LinkCardProps {
  link: SocialLinkConfig;
  clicks: number;
  showStats: boolean;
  onSelect: (link: SocialLinkConfig) => void;
}

export const LinkCard: React.FC<LinkCardProps> = ({
  link,
  clicks,
  showStats,
  onSelect,
}) => {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onSelect(link)}
      className="group relative flex items-center justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/85 p-3.5 sm:p-4 md:p-4.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-gold/55 hover:bg-zinc-900 active:scale-[0.99] shadow-sm"
    >
      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
        <div
          className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 transition-transform duration-200 group-hover:scale-105"
          style={{ backgroundColor: `${link.accentColor}1A`, color: link.accentColor }}
        >
          <PlatformIcon platform={link.platform} className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        <div className="min-w-0 text-left">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-sm sm:text-base font-semibold text-zinc-100 group-hover:text-white">
              {link.title}
            </h2>
            {showStats && clicks > 0 && (
              <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                {clicks}
              </span>
            )}
          </div>
          <p className="truncate text-xs sm:text-[13px] text-zinc-400 mt-0.5">{link.subtitle}</p>
        </div>
      </div>

      <div className="ml-3 flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-zinc-800 text-zinc-400 transition group-hover:border-brand-gold/50 group-hover:text-brand-gold">
        <ArrowUpRight className="w-4 h-4" />
      </div>
    </a>
  );
};
