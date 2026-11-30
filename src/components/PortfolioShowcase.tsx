import { SlidersHorizontal, AudioWaveform, VolumeX, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS, ProjectCaseStudy } from '../data/chromaticsData';
import { ResilientImage } from './ResilientImage';

interface PortfolioShowcaseProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

function MetricIcon({ type }: { type: ProjectCaseStudy['metricIcon'] }) {
  switch (type) {
    case 'tune':
      return <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'graphic_eq':
      return <AudioWaveform className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'volume_off':
      return <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
}

export function PortfolioShowcase({ onSelectProject }: PortfolioShowcaseProps) {
  return (
    <section id="portfolio" className="py-6 lg:py-8 flex flex-col gap-4 lg:gap-5">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#ffb77d]">
            Portfolio Showcase
          </span>
          <h2 className="font-display text-[20px] lg:text-[26px] leading-[28px] lg:leading-[34px] font-medium text-[#e5e2e1]">
            Recent Crafted Environments
          </h2>
        </div>
        <span className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#ddc1ae] tabular-nums shrink-0">
          {PORTFOLIO_PROJECTS.length} Projects
        </span>
      </div>

      {/* Horizontal swipeable gallery on mobile, 3-col architectural grid on desktop */}
      <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar snap-x snap-mandatory lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
        {PORTFOLIO_PROJECTS.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            className="group text-left flex flex-col rounded-xl overflow-hidden bg-[#1c1b1b] border border-[#564334]/25 hover:border-[#ffb77d]/45 transition-all min-w-[265px] w-[265px] lg:min-w-0 lg:w-full shrink-0 snap-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffb77d]"
          >
            <div className="h-40 lg:h-48 w-full relative overflow-hidden bg-[#0e0e0e]">
              <ResilientImage
                src={project.imageUrl}
                alt={project.imageAlt}
                fallbackLabel={project.specBadge}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e]/80 via-transparent to-[#0e0e0e]/30 pointer-events-none"
                aria-hidden="true"
              />
              <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded bg-[#0e0e0e]/85 text-[#ffb77d] font-display text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md border border-[#564334]/40">
                {project.specBadge}
              </span>
            </div>

            <div className="p-4 flex flex-col gap-1.5 flex-1 w-full">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-sans text-[16px] leading-[24px] font-semibold text-[#e5e2e1] group-hover:text-[#ffb77d] transition-colors">
                  {project.title}
                </h3>
                <ArrowUpRight
                  className="w-4 h-4 text-[#a48c7a] group-hover:text-[#ffb77d] transition-colors shrink-0 mt-1"
                  aria-hidden="true"
                />
              </div>
              <p className="text-[13px] text-[#ddc1ae]">{project.location}</p>
              <div className="flex items-center gap-1.5 mt-auto pt-2 text-[#ffb77d]">
                <MetricIcon type={project.metricIcon} />
                <span className="font-display text-[11px] font-semibold tracking-[0.06em] uppercase tabular-nums">
                  {project.metricText}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
