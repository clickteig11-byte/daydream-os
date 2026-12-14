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
    eyebrow: '01 / CANVAS',
    title: 'Infinite spatial horizon.',
    copy: 'Arrange photos, type, and prototypes on one sunlit canvas.',
  },
  {
    icon: MousePointer2,
    eyebrow: '02 / PRESENCE',
    title: 'Critique right on the work.',
    copy: 'Pin live notes and feedback beside every frame.',
  },
  {
    icon: Palette,
    eyebrow: '03 / ATMOSPHERE',
    title: 'Living color worlds.',
    copy: 'Shift your entire workspace palette in one click.',
  },
];

export const ProductCapabilities: React.FC<ProductCapabilitiesProps> = ({ activeWorld }) => {
  const { ref: headerRef, visible: headerVisible } = useRevealOnScroll();
  const { ref: gridRef, visible: gridVisible } = useRevealOnScroll();
  const parallaxRef = useScrollParallax(16);

  return (
    <section
      id="product"
      className="relative bg-[#F7FAFC] py-28 sm:py-36 px-5 sm:px-8 border-t-[1.5px] border-[#121821]"
    >
      <div className="max-w-[1180px] mx-auto">
        <div
          ref={headerRef}
          className={`reveal-up ${headerVisible ? 'is-visible' : ''} flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20 pb-12 border-b-[1.5px] border-[#121821]`}
        >
          <div className="max-w-[780px]">
            <p
              className="text-[11.5px] font-extrabold tracking-[0.22em] uppercase mb-4 transition-colors duration-300"
              style={{ color: activeWorld.accentHex }}
            >
              VISUAL OS
            </p>
            <h2 className="font-fraunces font-black text-[#121821] text-[clamp(3.2rem,6.8vw,6rem)] leading-[0.92] tracking-[-0.035em]">
              Space, light, and rhythm.
            </h2>
          </div>
          <p className="text-[16px] sm:text-[17px] leading-relaxed font-medium text-[#121821]/75 max-w-[300px]">
            A calm daylight studio built for visual direction.
          </p>
        </div>

        <div ref={parallaxRef} className="will-change-transform">
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-9">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.eyebrow}
                  style={{ transitionDelay: `${idx * 55}ms` }}
                  className={`reveal-up ${gridVisible ? 'is-visible' : ''} group bg-white rounded-xl p-8 sm:p-10 border-[1.5px] border-[#121821] shadow-[0_8px_0_rgba(18,24,33,0.06)] hover:-translate-y-1.5 hover:shadow-[0_14px_0_rgba(18,24,33,0.09)] transition-[transform,box-shadow,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between gap-6`}
                >
                  <div>
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center mb-7 border-[1.5px] border-[#121821] text-white transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-rotate-3"
                      style={{
                        backgroundColor: activeWorld.accentHex,
                      }}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#121821]/55 mb-2.5 tabular-nums">
                      {cap.eyebrow}
                    </p>
                    <h3 className="font-fraunces font-extrabold text-[#121821] text-[25px] leading-[1.12] tracking-[-0.02em] mb-3">
                      {cap.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#121821]/75">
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
