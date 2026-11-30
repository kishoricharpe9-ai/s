import { useState } from 'react';
import { X, Phone, MessageSquare, Copy, Check, Award } from 'lucide-react';
import {
  ARCHITECT_PROFILE_IMAGE,
  ENGINEER_PHONE_DISPLAY,
  ENGINEER_PHONE_RAW,
} from '../data/chromaticsData';
import { ResilientImage } from './ResilientImage';

interface ArchitectSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ArchitectSheetModal({ isOpen, onClose }: ArchitectSheetModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const directWaUrl = `https://api.whatsapp.com/send?phone=${ENGINEER_PHONE_RAW}&text=${encodeURIComponent(
    'Hello CHROMATICS Acoustic Team, I would like to schedule an acoustic consultation for my space.'
  )}`;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(ENGINEER_PHONE_DISPLAY);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="architect-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-2xl sm:rounded-xl bg-[#1c1b1b] border border-[#564334]/40 p-5 sm:p-6 shadow-2xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <ResilientImage
              src={ARCHITECT_PROFILE_IMAGE}
              alt="Senior Acoustic Architect"
              isAvatar
              className="w-12 h-12 rounded-full object-cover ring-1 ring-[#ffb77d]/40 shrink-0"
            />
            <div>
              <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#ffb77d]">
                Direct Acoustic Desk
              </span>
              <h3
                id="architect-modal-title"
                className="font-display text-lg font-semibold text-[#e5e2e1]"
              >
                Senior Acoustic Architect
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#201f1f] hover:bg-[#2a2a2a] text-[#ddc1ae] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-[#ddc1ae] leading-relaxed">
          Speak directly with our lead architectural acoustician for site blueprint evaluation, RT60
          modeling, or turnkey home cinema isolation estimates.
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-display font-semibold uppercase tracking-wider text-[#ffb77d]">
          <span className="inline-flex items-center gap-1">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            ISO 9001:2015
          </span>
          <span aria-hidden="true">·</span>
          <span>AES Member</span>
          <span aria-hidden="true">·</span>
          <span>NRC 0.95+ Certified</span>
        </div>

        <div className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#131313] border border-[#564334]/35">
          <div className="flex flex-col">
            <span className="font-display text-[10px] uppercase tracking-widest text-[#a48c7a]">
              Engineer Hotline
            </span>
            <span className="font-display text-sm font-semibold text-[#e5e2e1] tabular-nums">
              {ENGINEER_PHONE_DISPLAY}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyPhone}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#201f1f] hover:bg-[#2a2a2a] text-xs font-display font-semibold text-[#ffb77d] cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <a
            href={directWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 flex items-center justify-center gap-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353534] text-[#e5e2e1] font-display text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#ffb77d]" />
            <span>WhatsApp</span>
          </a>
          <a
            href={`tel:+${ENGINEER_PHONE_RAW}`}
            className="h-12 flex items-center justify-center gap-2 rounded-lg bg-[#ff8c00] hover:bg-[#f99028] text-[#2f1500] font-display text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </div>
  );
}
