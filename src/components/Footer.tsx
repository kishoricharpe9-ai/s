export function Footer() {
  return (
    <footer className="w-full mt-auto px-5 lg:px-8 pt-6 pb-24 lg:pb-8 bg-[#0e0e0e] border-t border-[#564334]/20">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3 text-center lg:text-left">
        <div className="flex items-center gap-3 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#ffb77d]">
          <span>ISO 9001:2015</span>
          <span className="w-1 h-1 rounded-full bg-[#a48c7a]" aria-hidden="true" />
          <span>AES MEMBER</span>
          <span className="w-1 h-1 rounded-full bg-[#a48c7a]" aria-hidden="true" />
          <span>NRC 0.95+</span>
        </div>
        <p className="text-[13px] text-[#ddc1ae]">
          CHROMATICS Architectural &amp; Acoustic Solutions. Confidential &amp; Proprietary.
        </p>
      </div>
    </footer>
  );
}
