import React from 'react';
import { Layers, MousePointer2, Palette } from 'lucide-react';
import { CreativeWorld } from '../data/daydreamData';
import { useRevealOnScroll, useScrollParallax } from '../hooks/useScrollMotion';

interface ProductCapabilitiesProps {
  activeWorld: CreativeWorld;
}

const CAPABILITIES = [
  {
    icon: Layers,
    eyebrow: '01 / SPATIAL FREEDOM',
    title: 'An infinite horizon, zero nested folders.',
    copy: 'Arrange architectural stills, linen swatches, type specimens, and 3D prototypes on one sunlit canvas with smooth optical zoom.',
  },
  {
    icon: MousePointer2,
    eyebrow: '02 / MULTIPLAYER PRESENCE',
    title: 'Pin notes & critique in real time.',
    copy: 'Every pushpin holds context, dimensions, and team comments—so creative direction stays anchored right beside the work.',
  },
  {
    icon: Palette,
    eyebrow: '03 / LIVING ATMOSPHERE',
    title: 'One click shifts the entire world.',
    copy: 'Extract color tokens straight from any moodboard photo and preview how palettes transform your brand system instantaneously.',
  },
];

export const ProductCapabilities: React.FC<ProductCapabilitiesProps> = ({ activeWorld }) => {
  const { ref: headerRef, visible: headerVisible } = useRevealOnScroll();
  const { ref: gridRef, visible: gridVisible } = useRevealOnScroll();
  const parallaxRef = useScrollParallax(16);

  return (
    <section
      id="product"
      className="relative bg-[#F7FAFC] pt-24 pb-20 sm:pt-28 sm:pb-24 px-5 sm:px-8 border-t-[1.5px] border-[#121821]"
    >
      <div className="max-w-[1160px] mx-auto">
        <div
          ref={headerRef}
          className={`reveal-up ${headerVisible ? 'is-visible' : ''} flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16 pb-10 border-b-[1.5px] border-[#121821]`}
        >
          <div className="max-w-[740px]">
            <p
              className="text-[11.5px] font-extrabold tracking-[0.2em] uppercase mb-3.5 transition-colors duration-300"
              style={{ color: activeWorld.accentHex }}
            >
              VISUAL OS ARCHITECTURE
            </p>
            <h2 className="font-fraunces font-black text-[#121821] text-[clamp(2.65rem,5.4vw,4.6rem)] leading-[0.95] tracking-[-0.035em]">
              Built for teams who compose with space, light, and rhythm.
            </h2>
          </div>
          <p className="text-[15px] sm:text-[16px] leading-relaxed font-medium text-[#121821]/80 max-w-[360px]">
            Trade rigid slide decks for a tactile daylight studio where photography, type, and living palettes breathe together.
          </p>
        </div>

        <div ref={parallaxRef} className="will-change-transform">
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.eyebrow}
                  style={{ transitionDelay: `${idx * 55}ms` }}
                  className={`reveal-up ${gridVisible ? 'is-visible' : ''} group bg-white rounded-xl p-7 sm:p-8 border-[1.5px] border-[#121821] shadow-[0_8px_0_rgba(18,24,33,0.06)] hover:-translate-y-1.5 hover:shadow-[0_14px_0_rgba(18,24,33,0.09)] transition-[transform,box-shadow,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between gap-5`}
                >
                  <div>
                    <div
                      className="w-11 h-11 rounded-lg flex items-center justify-center mb-6 border-[1.5px] border-[#121821] text-white transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-rotate-3"
                      style={{
                        backgroundColor: activeWorld.accentHex,
                      }}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-[11px] font-extrabold tracking-[0.14em] uppercase text-[#121821]/60 mb-2 tabular-nums">
                      {cap.eyebrow}
                    </p>
                    <h3 className="font-fraunces font-extrabold text-[#121821] text-[23px] leading-[1.12] tracking-[-0.02em] mb-3">
                      {cap.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-[#121821]/75">
                      {cap.copy}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
