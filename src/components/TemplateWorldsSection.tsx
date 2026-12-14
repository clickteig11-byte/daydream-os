import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { CREATIVE_WORLDS, CreativeWorld, CreativeWorldId } from '../data/daydreamData';
import { useRevealOnScroll, useScrollParallax } from '../hooks/useScrollMotion';

interface TemplateWorldsSectionProps {
  activeWorldId: CreativeWorldId;
  onSelectWorld: (id: CreativeWorldId) => void;
  onPreviewWorld: (id: CreativeWorldId) => void;
}

export const TemplateWorldsSection: React.FC<TemplateWorldsSectionProps> = ({
  activeWorldId,
  onSelectWorld,
  onPreviewWorld,
}) => {
  const activeWorld: CreativeWorld =
    CREATIVE_WORLDS.find((w) => w.id === activeWorldId) ?? CREATIVE_WORLDS[0];

  const { ref: headerRef, visible: headerVisible } = useRevealOnScroll();
  const { ref: gridRef, visible: gridVisible } = useRevealOnScroll();
  const parallaxRef = useScrollParallax(18);

  return (
    <section
      id="templates"
      className="relative bg-[#EEF4FB] py-20 sm:py-28 px-5 sm:px-8 border-t-[1.5px] border-[#121821]"
    >
      <div className="max-w-[1160px] mx-auto">
        {/* Section Heading + Live Theme Indicator */}
        <div
          ref={headerRef}
          className={`reveal-up ${headerVisible ? 'is-visible' : ''} flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-10 border-b-[1.5px] border-[#121821]`}
        >
          <div className="max-w-[740px]">
            <p
              className="text-[11.5px] font-extrabold tracking-[0.2em] uppercase mb-3.5 transition-colors duration-300"
              style={{ color: activeWorld.accentHex }}
            >
              STARTER CANVAS WORLDS
            </p>
            <h2 className="font-fraunces font-black text-[#121821] text-[clamp(2.65rem,5.4vw,4.6rem)] leading-[0.95] tracking-[-0.035em]">
              Pick a world. Watch the entire workspace shift to match.
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-lg border-[1.5px] border-[#121821] self-start md:self-auto shrink-0">
            <span
              className="w-3 h-3 rounded-sm border border-[#121821] transition-colors duration-300"
              style={{ backgroundColor: activeWorld.accentHex }}
            />
            <span className="text-[12px] font-bold text-[#121821]">
              Atmosphere: {activeWorld.themeLabel}
            </span>
          </div>
        </div>

        {/* 3 Starter World Cards */}
        <div ref={parallaxRef} className="will-change-transform">
          <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {CREATIVE_WORLDS.map((world, idx) => {
              const isSelected = world.id === activeWorldId;
              return (
                <article
                  key={world.id}
                  onClick={() => onSelectWorld(world.id)}
                  className={`reveal-up ${gridVisible ? 'is-visible' : ''} group cursor-pointer rounded-xl bg-white p-6 sm:p-7 transition-[transform,box-shadow,border-color,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99] flex flex-col justify-between ${
                    isSelected
                      ? '-translate-y-1.5 shadow-[0_14px_0_rgba(18,24,33,0.12)]'
                      : 'shadow-[0_6px_0_rgba(18,24,33,0.06)] hover:-translate-y-1.5 hover:shadow-[0_14px_0_rgba(18,24,33,0.09)]'
                  }`}
                  style={{
                    transitionDelay: `${idx * 55}ms`,
                    border: isSelected
                      ? `2px solid ${world.accentHex}`
                      : '1.5px solid #121821',
                  }}
                >
                <div>
                  {/* Editorial Mini Spatial Collage — Solid Luminous Surface */}
                  <div className="relative h-[210px] rounded-lg overflow-hidden mb-6 bg-[#EEF4FB] p-4 flex flex-col justify-between border-[1.5px] border-[#121821]">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10.5px] font-extrabold uppercase tracking-[0.08em] bg-white border-[1.5px] border-[#121821]"
                        style={{ color: world.accentHex }}
                      >
                        {world.category}
                      </span>

                      {isSelected && (
                        <span
                          className="inline-flex items-center gap-1 text-[10.5px] font-extrabold uppercase tracking-wider text-white px-2.5 py-1 rounded-lg border-[1.5px] border-[#121821]"
                          style={{ backgroundColor: world.accentHex }}
                        >
                          <Check className="w-3 h-3" aria-hidden="true" />
                          Active
                        </span>
                      )}
                    </div>

                    {/* Floating Pinned Note Previews */}
                    <div className="relative flex items-end justify-between gap-3 mt-3">
                      <div className="bg-white rounded-lg p-3 border-[1.5px] border-[#121821] flex-1 -rotate-1 group-hover:rotate-0 transition-transform duration-300">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span
                            className="w-2.5 h-2.5 rounded-sm border border-[#121821]"
                            style={{ backgroundColor: world.accentHex }}
                          />
                          <span className="text-[10px] font-extrabold text-[#121821]/65 uppercase tracking-wider">
                            {world.pins[0]?.tag}
                          </span>
                        </div>
                        <p className="text-[12px] font-bold text-[#121821] leading-snug">
                          {world.pins[0]?.title}
                        </p>
                      </div>

                      <div className="bg-white rounded-lg p-2.5 border-[1.5px] border-[#121821] w-[108px] rotate-2 group-hover:rotate-0 transition-transform duration-300">
                        <div className="grid grid-cols-2 gap-1.5">
                          {world.swatches.map((sw) => (
                            <div
                              key={sw.name}
                              title={sw.name}
                              className="h-6 rounded-sm border border-[#121821]/30"
                              style={{ backgroundColor: sw.hex }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#121821]/60">
                      {world.themeLabel}
                    </span>
                    <span className="text-[11px] font-bold text-[#121821]/70 tabular-nums">
                      {world.pinCount} curated pins
                    </span>
                  </div>

                  <h3 className="font-fraunces font-extrabold text-[#121821] text-[24px] leading-[1.12] tracking-[-0.02em] mb-2">
                    {world.title}
                  </h3>
                  <p className="text-[14px] leading-[1.58] text-[#121821]/75 mb-6">
                    {world.description}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t-[1.5px] border-[#121821]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectWorld(world.id);
                    }}
                    className="text-[12.5px] font-extrabold uppercase tracking-wider transition-colors"
                    style={{ color: isSelected ? world.accentHex : '#121821' }}
                  >
                    {isSelected ? 'Theme Active' : 'Apply Theme'}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectWorld(world.id);
                      onPreviewWorld(world.id);
                    }}
                    className="group/preview inline-flex items-center gap-1.5 text-[12.5px] font-bold text-white px-4 py-2 rounded-lg border-[1.5px] border-[#121821] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_6px_14px_rgba(18,24,33,0.16)] active:translate-y-0 active:scale-[0.97]"
                    style={{
                      backgroundColor: world.accentHex,
                    }}
                  >
                    <span>Preview Canvas</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/preview:translate-x-0.5 group-hover/preview:-translate-y-0.5" aria-hidden="true" />
                  </button>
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
