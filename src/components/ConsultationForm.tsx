import { useState, useEffect, useRef, FormEvent } from 'react';
import {
  User,
  Phone,
  MapPin,
  IndianRupee,
  ChevronDown,
  MessageSquare,
  CheckCircle2,
  FileSpreadsheet,
  ExternalLink,
  RotateCcw,
  Loader2,
} from 'lucide-react';
import * as XLSX from 'xlsx';
import {
  BUDGET_TIERS,
  ENGINEER_PHONE_RAW,
  QUICK_CITIES,
} from '../data/chromaticsData';

export interface StoredLeadRecord {
  refId: string;
  name: string;
  phone: string;
  city: string;
  budget: string;
  submittedAt: string;
  waUrl: string;
  storedInExcel: boolean;
}

interface ConsultationFormProps {
  selectedBudgetPreset?: string;
  onBudgetPresetApplied?: () => void;
}

const LOCAL_EXCEL_STORAGE_KEY = 'chromatics_excel_leads_v1';

/**
 * Formats the WhatsApp redirect URL (`https://api.whatsapp.com/send`)
 * containing the structured acoustic consultation manifest.
 */
function buildWhatsAppRedirectUrl(lead: {
  refId: string;
  name: string;
  phone: string;
  city: string;
  budget: string;
}): string {
  const message =
    `*NEW ACOUSTIC CONSULTATION INQUIRY*\n` +
    `--------------------------------\n` +
    `*Ref ID:* ${lead.refId}\n` +
    `*Name:* ${lead.name}\n` +
    `*Phone:* +91 ${lead.phone}\n` +
    `*City:* ${lead.city}\n` +
    `*Project Budget:* ${lead.budget}\n` +
    `*Requirement:* Acoustic Panels / Home Cinema Estimate\n` +
    `--------------------------------\n` +
    `_Sent via Chromatics Acoustic Engine_`;

  return `https://api.whatsapp.com/send?phone=${ENGINEER_PHONE_RAW}&text=${encodeURIComponent(
    message
  )}`;
}

/**
 * Persists the consultation lead into the Excel workbook:
 * 1. Sends POST /api/leads to append a row into `data/chromatics_leads.xlsx` on the Express server.
 * 2. Mirrors the record to localStorage so client-side `.xlsx` export also works offline.
 * 3. Optionally forwards to an external Excel / Google Sheets webhook if `VITE_EXCEL_WEBHOOK_URL` is configured.
 */
async function storeLeadInExcel(lead: StoredLeadRecord): Promise<{
  serverStored: boolean;
  totalLeads: number;
}> {
  // Mirror in localStorage for instant client-side fallback Excel export
  try {
    const existingRaw = localStorage.getItem(LOCAL_EXCEL_STORAGE_KEY);
    const existing: StoredLeadRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
    const updated = [...existing, lead];
    localStorage.setItem(LOCAL_EXCEL_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }

  // Optional external Excel Online / Power Automate / Google Sheets Apps Script webhook
  const webhookUrl = import.meta.env.VITE_EXCEL_WEBHOOK_URL as string | undefined;
  if (webhookUrl) {
    fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    }).catch(() => {
      // Non-blocking external webhook mirror
    });
  }

  // Primary backend Excel (.xlsx) workbook persistence
  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        refId: lead.refId,
        name: lead.name,
        phone: `+91 ${lead.phone}`,
        city: lead.city,
        budget: lead.budget,
        submittedAt: lead.submittedAt,
      }),
    });

    if (!response.ok) {
      return { serverStored: false, totalLeads: 1 };
    }

    const data = (await response.json()) as { totalLeads?: number };
    return { serverStored: true, totalLeads: data.totalLeads ?? 1 };
  } catch {
    return { serverStored: false, totalLeads: 1 };
  }
}

export function ConsultationForm({
  selectedBudgetPreset,
  onBudgetPresetApplied,
}: ConsultationFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [budget, setBudget] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    city?: string;
    budget?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<StoredLeadRecord | null>(null);
  const [excelCount, setExcelCount] = useState<number>(0);

  const waAnchorRef = useRef<HTMLAnchorElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (selectedBudgetPreset) {
      setBudget(selectedBudgetPreset);
      setErrors((prev) => ({ ...prev, budget: undefined }));
      onBudgetPresetApplied?.();
    }
  }, [selectedBudgetPreset, onBudgetPresetApplied]);

  const validate = () => {
    const nextErrors: typeof errors = {};
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, '');
    const cleanCity = city.trim();

    if (cleanName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit WhatsApp mobile number.';
    }
    if (cleanCity.length < 2) {
      nextErrors.city = 'Please enter your project city.';
    }
    if (!budget) {
      nextErrors.budget = 'Please select an estimated project budget tier.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, '').slice(0, 10);
    const cleanCity = city.trim();
    const refId = 'CHR-' + Math.floor(100000 + Math.random() * 900000);
    const submittedAt = new Date().toISOString();

    const waUrl = buildWhatsAppRedirectUrl({
      refId,
      name: cleanName,
      phone: cleanPhone,
      city: cleanCity,
      budget,
    });

    const record: StoredLeadRecord = {
      refId,
      name: cleanName,
      phone: cleanPhone,
      city: cleanCity,
      budget,
      submittedAt,
      waUrl,
      storedInExcel: true,
    };

    // 1. Store form submission in Excel (.xlsx) on the server + client mirror
    const result = await storeLeadInExcel(record);
    setExcelCount(result.totalLeads);
    setSubmittedLead({ ...record, storedInExcel: result.serverStored });
    setIsSubmitting(false);

    // 2. Redirect to WhatsApp via programmatic anchor click (_blank, noopener)
    // Using an <a target="_blank" rel="noopener noreferrer"> avoids iframe X-Frame-Options blocks
    // and avoids window.open() pop-up restrictions while preserving the confirmation card.
    setTimeout(() => {
      waAnchorRef.current?.click();
    }, 150);
  };

  const handleDownloadExcel = () => {
    if (submittedLead?.storedInExcel) {
      // Download the live Excel (.xlsx) workbook generated on the server
      const link = document.createElement('a');
      link.href = '/api/leads/export';
      link.download = 'chromatics_leads.xlsx';
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }

    // Fallback: generate a real .xlsx Excel workbook directly in the browser using SheetJS
    try {
      const raw = localStorage.getItem(LOCAL_EXCEL_STORAGE_KEY);
      const rows: StoredLeadRecord[] = raw
        ? JSON.parse(raw)
        : submittedLead
        ? [submittedLead]
        : [];
      const worksheetData = rows.map((row) => ({
        'Ref ID': row.refId,
        'Client Name': row.name,
        'WhatsApp Mobile': `+91 ${row.phone}`,
        'Project City': row.city,
        'Estimated Budget': row.budget,
        'Submitted At': row.submittedAt,
      }));
      const worksheet = XLSX.utils.json_to_sheet(worksheetData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Consultation Leads');
      XLSX.writeFile(workbook, 'chromatics_leads.xlsx');
    } catch {
      // No-op if export fails
    }
  };

  const handleReset = () => {
    setSubmittedLead(null);
    setName('');
    setPhone('');
    setCity('');
    setBudget('');
    setErrors({});
    setTimeout(() => nameInputRef.current?.focus(), 50);
  };

  return (
    <section id="consultation" aria-label="Acoustic Consultation Form">
      <div className="relative rounded-xl p-5 lg:p-6 bg-[#1c1b1b] border border-[#564334]/35 shadow-2xl">
        {/* Top Amber Architectural Accent Bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#ff8c00] to-transparent rounded-t-xl"
          aria-hidden="true"
        />

        {/* Header & Subtitle */}
        <div className="flex flex-col gap-1.5 mb-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#ffb77d]">
              Priority Architectural Queue
            </span>
            <span className="font-display text-[11px] font-medium text-[#a48c7a] uppercase tracking-wider">
              Excel Sync + WhatsApp
            </span>
          </div>

          <h2 className="font-sans text-[18px] lg:text-[20px] leading-[26px] font-semibold text-[#e5e2e1]">
            Schedule Free Acoustic Consultation &amp; Estimate
          </h2>
          <p className="text-[13px] leading-[20px] text-[#ddc1ae]">
            Connect directly with our senior acoustic architect via WhatsApp with your project
            parameters saved and ready.
          </p>
        </div>

        {/* Interactive Lead Capture Form */}
        <form className="flex flex-col gap-3.5" onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="clientName"
              className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#ddc1ae]"
            >
              Full Name *
            </label>
            <div className="relative flex items-center">
              <User
                className="w-[18px] h-[18px] text-[#a48c7a] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={nameInputRef}
                id="clientName"
                name="clientName"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="e.g., Vikram Sharma"
                aria-invalid={Boolean(errors.name)}
                className="w-full h-12 pl-10 pr-3 rounded-lg bg-[#201f1f] border border-[#564334]/35 text-[#e5e2e1] text-[15px] placeholder:text-[#a48c7a]/70 focus:outline-none focus:bg-[#2a2a2a] focus:border-[#ffb77d]/60 transition-colors"
              />
            </div>
            {errors.name && (
              <p role="alert" className="text-xs text-[#ffb4ab] mt-0.5">
                {errors.name}
              </p>
            )}
          </div>

          {/* WhatsApp Mobile */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="clientPhone"
              className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#ddc1ae]"
            >
              WhatsApp Mobile *
            </label>
            <div className="relative flex items-center">
              <Phone
                className="w-[18px] h-[18px] text-[#a48c7a] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <span className="absolute left-9 font-display text-[13px] font-semibold text-[#ffb77d] select-none">
                +91
              </span>
              <input
                id="clientPhone"
                name="clientPhone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                value={phone}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                  setPhone(digits);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="9876543210"
                aria-invalid={Boolean(errors.phone)}
                className="w-full h-12 pl-[4.75rem] pr-3 rounded-lg bg-[#201f1f] border border-[#564334]/35 text-[#e5e2e1] text-[15px] tabular-nums placeholder:text-[#a48c7a]/70 focus:outline-none focus:bg-[#2a2a2a] focus:border-[#ffb77d]/60 transition-colors"
              />
            </div>
            {errors.phone && (
              <p role="alert" className="text-xs text-[#ffb4ab] mt-0.5">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Project City */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="clientCity"
              className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#ddc1ae]"
            >
              Project City *
            </label>
            <div className="relative flex items-center">
              <MapPin
                className="w-[18px] h-[18px] text-[#a48c7a] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="clientCity"
                name="clientCity"
                type="text"
                autoComplete="address-level2"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                }}
                placeholder="e.g., Mumbai, Delhi NCR, Bengaluru"
                aria-invalid={Boolean(errors.city)}
                className="w-full h-12 pl-10 pr-3 rounded-lg bg-[#201f1f] border border-[#564334]/35 text-[#e5e2e1] text-[15px] placeholder:text-[#a48c7a]/70 focus:outline-none focus:bg-[#2a2a2a] focus:border-[#ffb77d]/60 transition-colors"
              />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_CITIES.map((presetCity) => (
                <button
                  key={presetCity}
                  type="button"
                  onClick={() => {
                    setCity(presetCity);
                    if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                  }}
                  className={`px-2 py-1 rounded text-[11px] font-display font-medium transition-colors cursor-pointer ${
                    city === presetCity
                      ? 'bg-[#ff8c00]/20 text-[#ffb77d] border border-[#ffb77d]/50'
                      : 'bg-[#201f1f] text-[#a48c7a] hover:text-[#ddc1ae] border border-[#564334]/25'
                  }`}
                >
                  {presetCity}
                </button>
              ))}
            </div>
            {errors.city && (
              <p role="alert" className="text-xs text-[#ffb4ab] mt-0.5">
                {errors.city}
              </p>
            )}
          </div>

          {/* Estimated Budget */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="projectBudget"
              className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#ddc1ae]"
            >
              Estimated Budget *
            </label>
            <div className="relative flex items-center">
              <IndianRupee
                className="w-[18px] h-[18px] text-[#a48c7a] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="projectBudget"
                name="projectBudget"
                value={budget}
                onChange={(e) => {
                  setBudget(e.target.value);
                  if (errors.budget) setErrors((prev) => ({ ...prev, budget: undefined }));
                }}
                aria-invalid={Boolean(errors.budget)}
                className="w-full h-12 pl-10 pr-9 rounded-lg bg-[#201f1f] border border-[#564334]/35 text-[#e5e2e1] text-[14px] appearance-none focus:outline-none focus:bg-[#2a2a2a] focus:border-[#ffb77d]/60 transition-colors cursor-pointer"
              >
                <option className="bg-[#0e0e0e] text-[#a48c7a]" value="" disabled>
                  Select Project Budget Tier
                </option>
                {BUDGET_TIERS.map((tier) => (
                  <option
                    key={tier.value}
                    value={tier.value}
                    className="bg-[#0e0e0e] text-[#e5e2e1]"
                  >
                    {tier.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-[18px] h-[18px] text-[#a48c7a] absolute right-3 pointer-events-none"
                aria-hidden="true"
              />
            </div>
            {errors.budget && (
              <p role="alert" className="text-xs text-[#ffb4ab] mt-0.5">
                {errors.budget}
              </p>
            )}
          </div>

          {/* Primary WhatsApp CTA Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-14 mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#ff8c00] hover:bg-[#f99028] disabled:opacity-75 text-[#2f1500] font-display text-[13px] font-bold uppercase tracking-[0.08em] transition-all active:scale-[0.98] shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffb77d]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                <span>Saving to Excel &amp; Opening WhatsApp...</span>
              </>
            ) : (
              <>
                <MessageSquare className="w-5 h-5" aria-hidden="true" />
                <span>Get Estimate on WhatsApp →</span>
              </>
            )}
          </button>
        </form>

        {/* Dynamic Excel Storage + WhatsApp Redirect Confirmation Box */}
        {submittedLead && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 p-4 rounded-lg bg-[#201f1f] border border-[#ffb77d]/40 flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-[#ffb77d] font-display text-[13px] font-semibold">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  Saved to Excel ({submittedLead.storedInExcel ? 'chromatics_leads.xlsx' : 'Local Workbook'})
                </span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Start new consultation inquiry"
                className="inline-flex items-center gap-1 text-[11px] font-display uppercase tracking-wider text-[#a48c7a] hover:text-[#e5e2e1] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <p className="text-[13px] text-[#ddc1ae] tabular-nums">
              Ref: <span className="text-[#e5e2e1] font-semibold">{submittedLead.refId}</span> ·{' '}
              {submittedLead.name} ({submittedLead.city}) · {submittedLead.budget}
              {excelCount > 0 ? ` · Row #${excelCount}` : ''}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {/* Primary WhatsApp Redirect Link (triggered automatically on submit + clickable fallback) */}
              <a
                ref={waAnchorRef}
                href={submittedLead.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-3 flex items-center justify-center gap-2 rounded-lg bg-[#ff8c00] hover:bg-[#f99028] text-[#2f1500] font-display text-[12px] font-bold uppercase tracking-wider transition-colors"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">Continue to WhatsApp</span>
              </a>

              {/* Direct Excel (.xlsx) Workbook Download */}
              <button
                type="button"
                onClick={handleDownloadExcel}
                className="h-11 px-3 flex items-center justify-center gap-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353534] border border-[#564334]/40 text-[#e5e2e1] font-display text-[12px] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-[#ffb77d] shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">Download Excel (.xlsx)</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
