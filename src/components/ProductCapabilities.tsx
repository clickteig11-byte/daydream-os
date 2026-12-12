import React from 'react';
import { Layers, MousePointer2, Palette } from 'lucide-react';
import { CreativeWorld } from '../data/daydreamData';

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
  return (
    <section
      id="product"
      className="relative bg-[#F7FAFC] pt-20 pb-16 sm:pt-24 sm:pb-20 px-5 sm:px-8 border-t border-[#121821]/5"
    >
      <div className="max-w-[1140px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-[580px]">
            <p
              className="text-[11px] font-bold tracking-[0.16em] uppercase mb-3 transition-colors duration-300"
              style={{ color: activeWorld.accentHex }}
            >
              VISUAL OS ARCHITECTURE
            </p>
            <h2 className="font-fraunces font-extrabold text-[#121821] text-[clamp(2rem,4vw,3.1rem)] leading-[1.03] tracking-[-0.025em]">
              Built for teams who compose with space, light, and rhythm.
            </h2>
          </div>
          <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#121821]/70 max-w-[380px]">
            Trade rigid slide decks for a tactile daylight studio where photography, type, and living palettes breathe together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <article
                key={cap.eyebrow}
                className="bg-white rounded-3xl p-7 sm:p-8 shadow-[0_10px_32px_rgba(18,24,33,0.04)] border border-[#121821]/[0.06] flex flex-col justify-between gap-5"
              >
                <div>
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300"
                    style={{
                      backgroundColor: activeWorld.accentSoftBg,
                      color: activeWorld.accentHex,
                    }}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#121821]/45 mb-2">
                    {cap.eyebrow}
                  </p>
                  <h3 className="font-fraunces font-bold text-[#121821] text-[22px] leading-[1.18] tracking-[-0.02em] mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#121821]/70">
                    {cap.copy}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
