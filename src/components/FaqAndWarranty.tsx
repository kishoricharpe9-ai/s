import { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { FAQ_ITEMS } from '../data/chromaticsData';

export function FaqAndWarranty() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div id="faq" className="flex flex-col gap-5 py-4">
      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-0.5 mb-1">
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#ffb77d]">
            Consultation Details
          </span>
          <h2 className="font-display text-[20px] lg:text-[24px] leading-[28px] lg:leading-[32px] font-medium text-[#e5e2e1]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-2.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-lg border transition-colors ${
                  isOpen
                    ? 'bg-[#201f1f] border-[#564334]/50'
                    : 'bg-[#1c1b1b] border-[#564334]/25 hover:bg-[#201f1f]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full p-4 flex items-center justify-between gap-3 text-left font-sans text-[15px] lg:text-[16px] font-semibold text-[#e5e2e1] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffb77d] rounded-lg"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#ffb77d] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-[#564334]/20">
                    <p className="text-[13px] lg:text-[14px] leading-[21px] text-[#ddc1ae]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Structural Warranty Trust Banner */}
      <section aria-label="Warranty Guarantee">
        <div className="p-4 rounded-lg bg-[#201f1f] border border-[#564334]/30 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#ffb77d] shrink-0" aria-hidden="true" />
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#e5e2e1]">
              5-Year Acoustic Structural Warranty
            </span>
          </div>
          <span className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#ffb77d]">
            100% Guaranteed
          </span>
        </div>
      </section>
    </div>
  );
}
