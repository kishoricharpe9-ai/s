import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ConsultationForm } from './components/ConsultationForm';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { FaqAndWarranty } from './components/FaqAndWarranty';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { ArchitectSheetModal } from './components/ArchitectSheetModal';
import { ProjectSpecModal } from './components/ProjectSpecModal';
import { ProjectCaseStudy } from './data/chromaticsData';

export default function App() {
  const [isEngineerModalOpen, setIsEngineerModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [budgetPreset, setBudgetPreset] = useState<string | undefined>(undefined);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBackClick = useCallback(() => {
    if (selectedProject) {
      setSelectedProject(null);
      return;
    }
    if (isEngineerModalOpen) {
      setIsEngineerModalOpen(false);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedProject, isEngineerModalOpen]);

  const handleUseProjectSpec = useCallback(
    (budgetTier: string) => {
      setBudgetPreset(budgetTier);
      setSelectedProject(null);
      setTimeout(() => {
        scrollToSection('consultation');
      }, 100);
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#131313] text-[#e5e2e1]">
      <Header
        onOpenEngineerSheet={() => setIsEngineerModalOpen(true)}
        onScrollToSection={scrollToSection}
        onBackClick={handleBackClick}
      />

      <main className="flex-1 w-full pt-16 lg:pt-20 pb-20 lg:pb-12">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 flex flex-col gap-6 lg:gap-10">
          {/* Desktop 2-Column Split (Hero + Consultation Form) / Mobile Vertical Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <HeroSection />
              {/* On desktop, FAQ & Warranty sit naturally in the left column below the Hero */}
              <div className="hidden lg:block">
                <FaqAndWarranty />
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <ConsultationForm
                selectedBudgetPreset={budgetPreset}
                onBudgetPresetApplied={() => setBudgetPreset(undefined)}
              />
            </div>
          </div>

          {/* Full-Width Portfolio Showcase */}
          <PortfolioShowcase onSelectProject={setSelectedProject} />

          {/* Mobile FAQ & Warranty (order matches Stitch mobile stack) */}
          <div className="lg:hidden">
            <FaqAndWarranty />
          </div>
        </div>
      </main>

      <Footer />

      <MobileBottomBar
        onFocusForm={() => scrollToSection('consultation')}
        onOpenEngineerSheet={() => setIsEngineerModalOpen(true)}
      />

      <ArchitectSheetModal
        isOpen={isEngineerModalOpen}
        onClose={() => setIsEngineerModalOpen(false)}
      />

      <ProjectSpecModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onUseProjectSpec={handleUseProjectSpec}
      />
    </div>
  );
}
