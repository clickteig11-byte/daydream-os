import React, { useState } from 'react';
import { DaydreamLogoMark, Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { ProductCapabilities } from './components/ProductCapabilities';
import { TemplateWorldsSection } from './components/TemplateWorldsSection';
import { CustomersAndPricing } from './components/CustomersAndPricing';
import { CanvasPreviewModal } from './components/CanvasPreviewModal';
import { GetStartedModal } from './components/GetStartedModal';
import {
  CREATIVE_WORLDS,
  CreativeWorld,
  CreativeWorldId,
  PricingTier,
} from './data/daydreamData';

export function App() {
  const [activeWorldId, setActiveWorldId] = useState<CreativeWorldId>('spring-moodboard');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  const [canvasModalOpen, setCanvasModalOpen] = useState(false);
  const [customCanvasTitle, setCustomCanvasTitle] = useState<string | undefined>(undefined);

  const [signupOpen, setSignupOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<PricingTier['id']>('pro');

  const activeWorld: CreativeWorld =
    CREATIVE_WORLDS.find((w) => w.id === activeWorldId) ?? CREATIVE_WORLDS[0];

  const handleLaunchStudio = (customTitle?: string) => {
    setCustomCanvasTitle(customTitle);
    setCanvasModalOpen(true);
  };

  const handlePreviewWorld = (id: CreativeWorldId) => {
    setActiveWorldId(id);
    setCustomCanvasTitle(undefined);
    setCanvasModalOpen(true);
  };

  const handleSelectPlan = (tierId: PricingTier['id']) => {
    setSelectedPlanId(tierId);
    setSignupOpen(true);
  };

  return (
    <div
      className="min-h-screen bg-[#F7FAFC] text-[#121821]"
      style={
        {
          '--dd-accent': activeWorld.accentHex,
          '--dd-accent-hover': activeWorld.accentHoverHex,
          '--dd-accent-soft': activeWorld.accentSoftBg,
          '--dd-accent-shadow': activeWorld.accentShadow,
        } as React.CSSProperties
      }
    >
      <Navbar
        accentHex={activeWorld.accentHex}
        onOpenGetStarted={() => {
          setSelectedPlanId('starter');
          setSignupOpen(true);
        }}
      />

      <main>
        <HeroStage
          activeWorldId={activeWorldId}
          onSelectWorld={setActiveWorldId}
          onLaunchStudio={handleLaunchStudio}
        />

        <ProductCapabilities activeWorld={activeWorld} />

        <TemplateWorldsSection
          activeWorldId={activeWorldId}
          onSelectWorld={setActiveWorldId}
          onPreviewWorld={handlePreviewWorld}
        />

        <CustomersAndPricing
          activeWorld={activeWorld}
          billingCycle={billingCycle}
          onChangeBillingCycle={setBillingCycle}
          onSelectPlan={handleSelectPlan}
        />
      </main>

      {/* Sunlit Editorial Footer */}
      <footer className="bg-white border-t-[1.5px] border-[#121821] py-10 px-5 sm:px-8">
        <div className="max-w-[1140px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <DaydreamLogoMark accentHex={activeWorld.accentHex} />
            <div>
              <span className="font-extrabold text-[14px] tracking-[-0.02em] text-[#121821]">
                DAYDREAM
              </span>
              <span className="mx-2 text-[#121821]/25">|</span>
              <span className="text-[12.5px] font-medium text-[#121821]/65">
                The Visual OS for Creative Minds
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {CREATIVE_WORLDS.map((w) => {
              const active = w.id === activeWorldId;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setActiveWorldId(w.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-[1.5px] border-[#121821] text-[11.5px] font-bold transition-[transform,background-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] ${
                    active ? 'bg-[#121821] text-white shadow-[0_4px_12px_rgba(18,24,33,0.14)]' : 'bg-[#EEF4FB] text-[#121821] hover:bg-[#DCEBFA]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-sm border border-white/40"
                    style={{ backgroundColor: w.accentHex }}
                  />
                  <span>{w.themeLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </footer>

      <CanvasPreviewModal
        open={canvasModalOpen}
        worldId={activeWorldId}
        customTitle={customCanvasTitle}
        onClose={() => setCanvasModalOpen(false)}
        onSelectWorld={setActiveWorldId}
        onOpenWorkspaceSignup={() => {
          setSelectedPlanId('pro');
          setSignupOpen(true);
        }}
      />

      <GetStartedModal
        open={signupOpen}
        worldId={activeWorldId}
        selectedPlanId={selectedPlanId}
        billingCycle={billingCycle}
        onClose={() => setSignupOpen(false)}
        onSelectWorld={setActiveWorldId}
      />
    </div>
  );
}

export default App;
