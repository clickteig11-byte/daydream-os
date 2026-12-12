import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { CREATIVE_WORLDS, CreativeWorld, CreativeWorldId } from '../data/daydreamData';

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

  return (
    <section
      id="templates"
      className="relative bg-[#F7FAFC] py-16 sm:py-24 px-5 sm:px-8"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Section Heading + Live Theme Indicator */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-[600px]">
            <p
              className="text-[11px] font-bold tracking-[0.16em] uppercase mb-3 transition-colors duration-300"
              style={{ color: activeWorld.accentHex }}
            >
              STARTER CANVAS WORLDS
            </p>
            <h2 className="font-fraunces font-extrabold text-[#121821] text-[clamp(2rem,4vw,3.15rem)] leading-[1.02] tracking-[-0.025em]">
              Pick a world. Watch the entire workspace shift to match.
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-full shadow-sm border border-[#121821]/[0.07] self-start md:self-auto">
            <span
              className="w-3 h-3 rounded-full transition-colors duration-300"
              style={{ backgroundColor: activeWorld.accentHex }}
            />
            <span className="text-[12px] font-semibold text-[#121821]">
              Atmosphere: {activeWorld.themeLabel}
            </span>
          </div>
        </div>

        {/* 3 Starter World Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {CREATIVE_WORLDS.map((world) => {
            const isSelected = world.id === activeWorldId;
            return (
              <article
                key={world.id}
                onClick={() => onSelectWorld(world.id)}
                className={`group cursor-pointer rounded-[28px] bg-white p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'shadow-[0_24px_60px_rgba(18,24,33,0.10)] -translate-y-1'
                    : 'shadow-[0_10px_30px_rgba(18,24,33,0.04)] hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(18,24,33,0.08)]'
                }`}
                style={{
                  border: isSelected
                    ? `2px solid ${world.accentHex}`
                    : '1px solid rgba(18, 24, 33, 0.07)',
                }}
              >
                <div>
                  {/* Editorial Mini Spatial Collage */}
                  <div
                    className="relative h-[210px] rounded-2xl overflow-hidden mb-6 daydream-canvas-dots p-4 flex flex-col justify-between border border-[#121821]/[0.05]"
                    style={{
                      backgroundImage: `radial-gradient(circle at 85% 18%, ${world.accentSoftBg}, transparent 58%), radial-gradient(rgba(18,24,33,0.08) 1px, transparent 1px)`,
                      backgroundSize: '100% 100%, 24px 24px',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.08em]"
                        style={{
                          backgroundColor: world.accentSoftBg,
                          color: world.accentHex,
                        }}
                      >
                        {world.category}
                      </span>

                      {isSelected && (
                        <span
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-white px-2.5 py-1 rounded-full shadow-sm"
                          style={{ backgroundColor: world.accentHex }}
                        >
                          <Check className="w-3 h-3" aria-hidden="true" />
                          Active
                        </span>
                      )}
                    </div>

                    {/* Floating Pinned Note Previews */}
                    <div className="relative flex items-end justify-between gap-3 mt-3">
                      <div className="bg-white rounded-xl p-3 shadow-[0_10px_24px_rgba(18,24,33,0.08)] border border-[#121821]/[0.06] flex-1 -rotate-1 group-hover:rotate-0 transition-transform duration-300">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: world.accentHex }}
                          />
                          <span className="text-[10px] font-bold text-[#121821]/55 uppercase tracking-wider">
                            {world.pins[0]?.tag}
                          </span>
                        </div>
                        <p className="text-[12px] font-semibold text-[#121821] leading-snug">
                          {world.pins[0]?.title}
                        </p>
                      </div>

                      <div className="bg-white rounded-xl p-2.5 shadow-[0_10px_24px_rgba(18,24,33,0.08)] border border-[#121821]/[0.06] w-[108px] rotate-2 group-hover:rotate-0 transition-transform duration-300">
                        <div className="grid grid-cols-2 gap-1.5">
                          {world.swatches.map((sw) => (
                            <div
                              key={sw.name}
                              title={sw.name}
                              className="h-6 rounded-md border border-black/5"
                              style={{ backgroundColor: sw.hex }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#121821]/50">
                      {world.themeLabel}
                    </span>
                    <span className="text-[11px] font-semibold text-[#121821]/55">
                      {world.pinCount} curated pins
                    </span>
                  </div>

                  <h3 className="font-fraunces font-bold text-[#121821] text-[24px] leading-[1.15] tracking-[-0.02em] mb-2">
                    {world.title}
                  </h3>
                  <p className="text-[14px] leading-[1.58] text-[#121821]/70 mb-6">
                    {world.description}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#121821]/[0.07]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectWorld(world.id);
                    }}
                    className="text-[12.5px] font-bold transition-colors"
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
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-white px-4 py-2 rounded-full transition-transform duration-150 hover:scale-[1.02]"
                    style={{
                      backgroundColor: world.accentHex,
                      boxShadow: `0 6px 16px ${world.accentShadow}`,
                    }}
                  >
                    <span>Preview Canvas</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
