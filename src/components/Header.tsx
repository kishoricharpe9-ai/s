import { ArrowLeft, Phone } from 'lucide-react';
import { ARCHITECT_PROFILE_IMAGE, ENGINEER_PHONE_DISPLAY } from '../data/chromaticsData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  onOpenEngineerSheet: () => void;
  onScrollToSection: (id: string) => void;
  onBackClick: () => void;
}

export function ChromaticsEmblem({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 4L6 20h4v20h28V20h4L24 4zm-9 16h3v14h-3V20zm6-4h3v18h-3V16zm6 4h3v14h-3V20z" />
    </svg>
  );
}

export function Header({ onOpenEngineerSheet, onScrollToSection, onBackClick }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-safe bg-[#0e0e0e]/90 backdrop-blur-xl border-b border-[#564334]/25 shadow-[0_1px_12px_rgba(0,0,0,0.45)]">
      {/* Mobile Compact Header (matches Stitch mobile_stack shell) */}
      <div className="lg:hidden h-14 px-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBackClick}
            aria-label="Scroll to top or reset view"
            className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-[#201f1f] hover:bg-[#2a2a2a] transition-colors text-[#e5e2e1] focus-visible:outline-2 focus-visible:outline-[#ffb77d]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-[12px] font-semibold tracking-wider text-[#e5e2e1] uppercase truncate">
              Acoustic Consultation Booking
            </span>
            <span className="font-display text-[10px] font-semibold text-[#ffb77d] tracking-widest uppercase truncate">
              CHROMATICS SPECS
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenEngineerSheet}
            aria-label={`Direct Engineer Call (${ENGINEER_PHONE_DISPLAY})`}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#201f1f] hover:bg-[#2a2a2a] transition-colors text-[#ffb77d] focus-visible:outline-2 focus-visible:outline-[#ffb77d]"
          >
            <Phone className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenEngineerSheet}
            aria-label="Senior Acoustic Architect Profile"
            className="w-10 h-10 flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#ffb77d]"
          >
            <ResilientImage
              src={ARCHITECT_PROFILE_IMAGE}
              alt="Senior Acoustic Architect"
              isAvatar
              className="w-8 h-8 rounded-full object-cover ring-1 ring-[#564334]"
            />
          </button>
        </div>
      </div>

      {/* Desktop Clean 3-Zone Top Bar */}
      <div className="hidden lg:flex max-w-6xl mx-auto h-16 px-8 items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            onScrollToSection('overview');
          }}
          className="flex items-center gap-2.5 text-[#ffb77d] font-display text-lg font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#ffb77d] rounded"
        >
          <ChromaticsEmblem className="w-6 h-6 text-[#ff8c00]" />
          <span>CHROMATICS</span>
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav aria-label="Primary navigation" className="flex items-center gap-7 text-sm font-medium text-[#ddc1ae]">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onScrollToSection('overview');
            }}
            className="hover:text-[#ffb77d] transition-colors whitespace-nowrap shrink-0"
          >
            Overview
          </a>
          <a
            href="#consultation"
            onClick={(e) => {
              e.preventDefault();
              onScrollToSection('consultation');
            }}
            className="hover:text-[#ffb77d] transition-colors whitespace-nowrap shrink-0"
          >
            Consultation
          </a>
          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              onScrollToSection('portfolio');
            }}
            className="hover:text-[#ffb77d] transition-colors whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              onScrollToSection('faq');
            }}
            className="hover:text-[#ffb77d] transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEngineerSheet}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#ff8c00] hover:bg-[#f99028] text-[#2f1500] font-display text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffb77d]"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Engineer</span>
          </button>
        </div>
      </div>
    </header>
  );
}
