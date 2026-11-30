import { Star } from 'lucide-react';
import { ChromaticsEmblem } from './Header';

export function HeroSection() {
  return (
    <section
      id="overview"
      className="relative flex flex-col gap-5 pt-2 pb-4 lg:pt-4 lg:pb-6"
    >
      {/* Subtle Ambient Soundwave Graphic Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden flex items-center justify-center"
        aria-hidden="true"
      >
        <svg className="w-full h-full max-w-lg text-[#ffb77d]" fill="none" viewBox="0 0 360 160">
          <path
            d="M10 80 Q 90 20, 180 80 T 350 80"
            stroke="currentColor"
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />
          <path d="M10 80 Q 90 140, 180 80 T 350 80" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="180" cy="80" fill="currentColor" r="4" />
        </svg>
      </div>

      {/* Unboxed Architectural Kicker */}
      <div className="relative z-10 flex items-center gap-2 text-[#ffb77d] font-display text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span className="w-5 h-px bg-[#ff8c00]" aria-hidden="true" />
        <span>Engineered Sound &amp; Architectural Aesthetics</span>
      </div>

      {/* Brand Emblem & Main Catchphrase */}
      <div className="flex flex-col gap-3 relative z-10">
        <div className="flex items-center gap-2 lg:hidden">
          <ChromaticsEmblem className="w-6 h-6 text-[#ff8c00]" />
          <span className="font-display text-lg font-medium text-[#ffb77d] tracking-[0.16em] uppercase">
            CHROMATICS
          </span>
        </div>

        <h1 className="font-display text-[28px] leading-[36px] lg:text-[44px] lg:leading-[52px] font-semibold tracking-[-0.02em] text-[#e5e2e1] text-balance max-w-2xl">
          Transform Your Space Into an{' '}
          <span className="text-[#ffb77d]">Acoustic Masterpiece</span>
        </h1>

        <p className="text-[15px] lg:text-[17px] leading-[24px] lg:leading-[28px] text-[#ddc1ae] max-w-xl">
          Bespoke acoustic treatments, home cinema soundproofing, and designer architectural audio
          solutions calibrated for luxury homes.
        </p>
      </div>

      {/* Live Performance Metrics */}
      <div className="grid grid-cols-3 gap-2.5 lg:gap-4 pt-1 relative z-10">
        <div className="flex flex-col p-3 lg:p-4 rounded-lg bg-[#1c1b1b] border border-[#564334]/25">
          <div className="flex items-center text-[#ffb77d] gap-1.5">
            <Star className="w-4 h-4 fill-[#ffb77d] text-[#ffb77d]" aria-hidden="true" />
            <span className="font-display text-[14px] lg:text-[16px] font-semibold text-[#e5e2e1] tabular-nums">
              4.9/5
            </span>
          </div>
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ddc1ae] mt-1">
            Rating
          </span>
        </div>

        <div className="flex flex-col p-3 lg:p-4 rounded-lg bg-[#1c1b1b] border border-[#564334]/25">
          <span className="font-display text-[14px] lg:text-[16px] font-semibold text-[#ffb77d] tabular-nums">
            500+
          </span>
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ddc1ae] mt-1">
            Cinemas Built
          </span>
        </div>

        <div className="flex flex-col p-3 lg:p-4 rounded-lg bg-[#1c1b1b] border border-[#564334]/25">
          <span className="font-display text-[14px] lg:text-[16px] font-semibold text-[#ffb77d] tabular-nums">
            NRC 0.95+
          </span>
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ddc1ae] mt-1">
            Acoustic Grade
          </span>
        </div>
      </div>
    </section>
  );
}
