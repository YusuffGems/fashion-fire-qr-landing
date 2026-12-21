import React from 'react';
import {
  Footprints,
  Glasses,
  Layers,
  Scissors,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Sparkles,
  Tag,
  UserCheck,
  Watch,
  Zap,
} from 'lucide-react';

interface OrbitItem {
  id: string;
  label: string;
  angleDeg: number;
  color: string;
  delayMs: number;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const ORBIT_ITEMS: OrbitItem[] = [
  { id: 'shirt', label: 'Shirt', angleDeg: 0, color: '#E25822', delayMs: 0, Icon: Shirt },
  { id: 'tees', label: 'Tees', angleDeg: 30, color: '#F97316', delayMs: 350, Icon: Zap },
  { id: 'fit', label: 'Fit', angleDeg: 60, color: '#D4AF37', delayMs: 700, Icon: UserCheck },
  { id: 'drop', label: 'Drop', angleDeg: 90, color: '#38BDF8', delayMs: 1050, Icon: Sparkles },
  { id: 'style', label: 'Style', angleDeg: 120, color: '#F59E0B', delayMs: 1400, Icon: Tag },
  { id: 'denim', label: 'Denim', angleDeg: 150, color: '#A855F7', delayMs: 1750, Icon: Layers },
  { id: 'kicks', label: 'Kicks', angleDeg: 180, color: '#EC4899', delayMs: 2100, Icon: Footprints },
  { id: 'shades', label: 'Shade', angleDeg: 210, color: '#60A5FA', delayMs: 2450, Icon: Glasses },
  { id: 'cut', label: 'Cut', angleDeg: 240, color: '#FB7185', delayMs: 2800, Icon: Scissors },
  { id: 'watch', label: 'Watch', angleDeg: 270, color: '#FBBF24', delayMs: 3150, Icon: Watch },
  { id: 'bag', label: 'Shop', angleDeg: 300, color: '#34D399', delayMs: 3500, Icon: ShoppingBag },
  { id: 'trust', label: 'FF39', angleDeg: 330, color: '#EAB308', delayMs: 3850, Icon: ShieldCheck },
];

export const OrbitalMensWearRing: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div className="relative h-64 w-64 sm:h-72 sm:w-72 ff-orbit-ring">
        {/* Guide track */}
        <div className="absolute inset-4 rounded-full border border-zinc-800/80" />

        {ORBIT_ITEMS.map(({ id, label, angleDeg, color, delayMs, Icon }) => (
          <div
            key={id}
            style={{
              transform: `translate(-50%, -50%) rotate(${angleDeg}deg) translateY(calc(var(--ff-radius, 114px) * -1))`,
              left: '50%',
              top: '50%',
            }}
            className="absolute [--ff-radius:114px] sm:[--ff-radius:128px]"
          >
            {/* Counter-rotates at the exact same duration with NO delay */}
            <div className="ff-orbit-counter">
              <div
                style={{ animationDelay: `${delayMs}ms` }}
                className="flex h-9 w-9 sm:h-10 sm:w-10 flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/95 shadow-md ff-badge-glow"
              >
                <span style={{ color }} className="leading-none">
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
                <span className="mt-0.5 text-[7px] sm:text-[8px] font-semibold tracking-tight text-zinc-300 leading-none">
                  {label}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};