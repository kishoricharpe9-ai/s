import { X, Ruler, Layers, ArrowRight } from 'lucide-react';
import { ProjectCaseStudy } from '../data/chromaticsData';
import { ResilientImage } from './ResilientImage';

interface ProjectSpecModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onUseProjectSpec: (budgetTier: string) => void;
}

export function ProjectSpecModal({
  project,
  onClose,
  onUseProjectSpec,
}: ProjectSpecModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-xl bg-[#1c1b1b] border border-[#564334]/40 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 sm:h-56 w-full bg-[#0e0e0e] shrink-0">
          <ResilientImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackLabel={project.specBadge}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1c1b1b] via-[#1c1b1b]/20 to-black/40"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-lg bg-[#0e0e0e]/85 hover:bg-[#201f1f] text-[#e5e2e1] backdrop-blur-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="absolute bottom-3 left-4 px-2.5 py-1 rounded bg-[#0e0e0e]/85 text-[#ffb77d] font-display text-[11px] font-semibold uppercase tracking-wider border border-[#564334]/40">
            {project.specBadge}
          </span>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto flex flex-col gap-4">
          <div>
            <h3
              id="project-modal-title"
              className="font-display text-xl font-semibold text-[#e5e2e1]"
            >
              {project.title}
            </h3>
            <p className="text-sm text-[#ddc1ae] mt-0.5">
              {project.location} · {project.metricText}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#ddc1ae]">{project.acousticSummary}</p>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#201f1f] border border-[#564334]/30">
              <div className="flex items-center gap-1.5 text-[#ffb77d] font-display text-[11px] font-semibold uppercase tracking-wider">
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Room Envelope</span>
              </div>
              <p className="text-xs text-[#e5e2e1] mt-1 font-medium tabular-nums">
                {project.roomDimensions}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#201f1f] border border-[#564334]/30">
              <div className="flex items-center gap-1.5 text-[#ffb77d] font-display text-[11px] font-semibold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Budget Tier</span>
              </div>
              <p className="text-xs text-[#e5e2e1] mt-1 font-medium tabular-nums">
                {project.recommendedBudget}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-[#ffb77d]">
              Installed Acoustic Systems
            </span>
            <ul className="flex flex-col gap-1 text-xs text-[#ddc1ae]">
              {project.materials.map((mat) => (
                <li key={mat} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#ff8c00] shrink-0" aria-hidden="true" />
                  <span>{mat}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onUseProjectSpec(project.recommendedBudget)}
            className="w-full h-12 mt-1 flex items-center justify-center gap-2 rounded-lg bg-[#ff8c00] hover:bg-[#f99028] text-[#2f1500] font-display text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <span>Request Estimate for Similar Space</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
