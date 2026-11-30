import { MessageSquare, PhoneCall } from 'lucide-react';
import { ENGINEER_PHONE_RAW } from '../data/chromaticsData';

interface MobileBottomBarProps {
  onFocusForm: () => void;
  onOpenEngineerSheet: () => void;
}

export function MobileBottomBar({ onFocusForm, onOpenEngineerSheet }: MobileBottomBarProps) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe bg-[#0e0e0e]/95 backdrop-blur-xl border-t border-[#564334]/30 shadow-[0_-4px_24px_rgba(0,0,0,0.6)]">
      <div className="px-4 py-2 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onFocusForm}
          aria-label="WhatsApp Lead Consultation Form"
          className="flex-1 h-11 flex items-center justify-center gap-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353534] text-[#e5e2e1] transition-transform active:scale-[0.98] cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 text-[#ffb77d]" aria-hidden="true" />
          <span className="font-display text-[12px] font-semibold uppercase tracking-wider whitespace-nowrap">
            WhatsApp Lead
          </span>
        </button>

        <a
          href={`tel:+${ENGINEER_PHONE_RAW}`}
          onClick={(e) => {
            // Allow tel: on mobile touch devices, also keep engineer modal accessible via header
            if (window.innerWidth >= 768) {
              e.preventDefault();
              onOpenEngineerSheet();
            }
          }}
          aria-label="Call Lead Acoustic Engineer"
          className="flex-1 h-11 flex items-center justify-center gap-2 rounded-lg bg-[#ff8c00] hover:bg-[#f99028] text-[#2f1500] transition-transform active:scale-[0.98] shadow-[0_0_16px_rgba(255,140,0,0.3)]"
        >
          <PhoneCall className="w-4 h-4" aria-hidden="true" />
          <span className="font-display text-[12px] font-semibold uppercase tracking-wider whitespace-nowrap">
            Call Engineer
          </span>
        </a>
      </div>
    </div>
  );
}
