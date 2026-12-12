import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Search, Sparkles } from 'lucide-react';
import { CREATIVE_WORLDS, CreativeWorld, CreativeWorldId } from '../data/daydreamData';

interface HeroStageProps {
  activeWorldId: CreativeWorldId;
  onSelectWorld: (id: CreativeWorldId) => void;
  onLaunchStudio: (customTitle?: string) => void;
}

export const HeroStage: React.FC<HeroStageProps> = ({
  activeWorldId,
  onSelectWorld,
  onLaunchStudio,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const clusterRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const cursorMayaRef = useRef<HTMLDivElement>(null);
  const cursorLeoRef = useRef<HTMLDivElement>(null);
  const commandBoxRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const activeWorld: CreativeWorld =
    CREATIVE_WORLDS.find((w) => w.id === activeWorldId) ?? CREATIVE_WORLDS[0];

  const filteredWorlds = CREATIVE_WORLDS.filter((w) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      w.title.toLowerCase().includes(q) ||
      w.category.toLowerCase().includes(q) ||
      w.themeLabel.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (commandBoxRef.current && !commandBoxRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let targetMX = 0;
    let targetMY = 0;
    let curMX = 0;
    let curMY = 0;
    let curScroll = 0;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'coarse') return;
      targetMX = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      targetMY = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    };

    const tick = () => {
      curMX += (targetMX - curMX) * 0.075;
      curMY += (targetMY - curMY) * 0.075;

      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
        curScroll += (raw - curScroll) * 0.14;
      }

      // Plane 1 (0.2x scroll speed): Surreal Sky & Travertine Arch backdrop gently zooming 1 -> 1.08
      if (bgRef.current) {
        const bgScale = 1.0 + curScroll * 0.08;
        const bgY = -curScroll * 18 + curMY * 4;
        const bgX = -curMX * 6;
        bgRef.current.style.transform = `translate3d(${bgX.toFixed(2)}px, ${bgY.toFixed(2)}px, 0) scale(${bgScale.toFixed(4)})`;
      }

      // Plane 3A (0.75x): Floating Moodboard Cluster around the archway
      if (clusterRef.current) {
        const cy = -curScroll * 64 + curMY * 11;
        const cx = curMX * 12;
        clusterRef.current.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      }

      // Plane 3B (1.3x scroll speed): Glossy Chrome Paper Airplane gliding upward & rightward
      if (planeRef.current) {
        const px = curScroll * 145 + curMX * 26;
        const py = -curScroll * 138 + curMY * 18;
        const pRot = -curScroll * 5 + curMX * 3;
        planeRef.current.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${pRot.toFixed(2)}deg)`;
      }

      // Plane 3C (1.1x scroll speed): Iridescent Glass Sphere drifting upward
      if (sphereRef.current) {
        const sx = -curScroll * 28 - curMX * 20;
        const sy = -curScroll * 118 + curMY * 22;
        sphereRef.current.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0)`;
      }

      // Subtle multiplayer cursor pills drifting at independent speeds
      if (cursorMayaRef.current) {
        const mx = curMX * 16 - curScroll * 24;
        const my = -curScroll * 78 + curMY * 12;
        cursorMayaRef.current.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
      }
      if (cursorLeoRef.current) {
        const lx = curMX * 20 + curScroll * 18;
        const ly = -curScroll * 92 + curMY * 15;
        cursorLeoRef.current.style.transform = `translate3d(${lx.toFixed(2)}px, ${ly.toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDropdownOpen(false);
    onLaunchStudio(query.trim() || undefined);
  };

  const handlePickSuggestion = (world: CreativeWorld) => {
    onSelectWorld(world.id);
    setQuery(world.title);
    setDropdownOpen(false);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[220vh] w-full bg-[#DCEBFA]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col items-center justify-between">
        {/* PLANE 1 (0.2x): Surreal Daylight Sky + Travertine Archway Backdrop */}
        <div
          ref={bgRef}
          className="pointer-events-none absolute inset-[-2%] z-0 will-change-transform transition-[filter] duration-700"
          style={{ filter: activeWorld.skyAtmosphereFilter }}
        >
          <img
            src="/assets/bg-surreal-sky-arch.jpg"
            alt="Sunlit azure sky with diagonal sunbeams, sculptural cumulus clouds, and gleaming white travertine archway"
            className="w-full h-full object-cover object-[center_58%] select-none"
          />
          {/* Dynamic theme atmospheric tint */}
          <div
            className="absolute inset-0 transition-all duration-700"
            style={{ background: activeWorld.skyAtmosphereTint }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 transition-all duration-700"
            style={{ background: activeWorld.horizonGlow }}
            aria-hidden="true"
          />
        </div>

        {/* PLANE 3 (Surreal Parallax Props in Lower Sky & Around Archway) */}
        {/* Layer 3A: Moodboard Polaroids, Pushpins & Flowing Linen Ribbon (z-15) */}
        <div className="pointer-events-none absolute z-[15] bottom-[4%] sm:bottom-[5%] left-1/2 -translate-x-1/2 w-[132vw] sm:w-[86vw] lg:w-[68vw] max-w-[1060px]">
          <div ref={clusterRef} className="w-full will-change-transform">
            <img
              src="/assets/prop-moodboard-cluster.png"
              alt="Floating sunlit architectural polaroid cards, glossy pushpins, woven linen swatches, and flowing cream ribbon"
              className="w-full max-h-[41vh] h-auto object-contain select-none float-gentle-a"
              style={{
                filter: 'drop-shadow(0 18px 28px rgba(18, 24, 33, 0.14))',
              }}
            />
          </div>
        </div>

        {/* Layer 3B: Glossy Chrome Paper Airplane (z-25, 1.3x scroll upward + rightward) */}
        <div
          ref={planeRef}
          className="pointer-events-none absolute z-[25] left-[3%] sm:left-[12%] lg:left-[17%] bottom-[7%] sm:bottom-[8.5%] w-[118px] sm:w-[178px] lg:w-[220px] will-change-transform"
        >
          <img
            src="/assets/prop-chrome-plane.png"
            alt="Glossy polished chrome folded paper airplane gliding through sunlit clouds"
            className="w-full h-auto object-contain select-none float-gentle-b"
            style={{
              filter: 'drop-shadow(0 20px 26px rgba(18, 24, 33, 0.18))',
            }}
          />
        </div>

        {/* Layer 3C: Iridescent Blue & Gold Glass Sphere (z-25, 1.1x scroll upward) */}
        <div
          ref={sphereRef}
          className="pointer-events-none absolute z-[25] right-[4%] sm:right-[15%] lg:right-[22.5%] bottom-[21%] sm:bottom-[23%] w-[90px] sm:w-[132px] lg:w-[158px] will-change-transform"
        >
          <img
            src="/assets/prop-glass-sphere.png"
            alt="Iridescent blue and warm gold crystal glass sphere floating weightlessly"
            className="w-full h-auto object-contain select-none float-gentle-a"
            style={{
              filter: 'drop-shadow(0 22px 28px rgba(18, 24, 33, 0.16))',
            }}
          />
        </div>

        {/* Layer 3D: Subtle Multiplayer Cursor Pills (z-25) */}
        <div
          ref={cursorMayaRef}
          aria-hidden="true"
          className="hidden sm:flex pointer-events-none absolute z-[25] right-[24%] lg:right-[27%] bottom-[13%] items-center gap-1.5"
        >
          <span className="bg-white/95 backdrop-blur-sm text-[#121821] text-[11px] font-semibold px-3 py-1 rounded-full shadow-[0_8px_20px_rgba(18,24,33,0.12)] border border-white">
            {activeWorld.cursors.primary}
          </span>
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 -mt-4 -ml-0.5 drop-shadow">
            <path d="M2 2 L14 7 L8.5 9 L6.5 14.5 Z" fill="#121821" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        </div>

        <div
          ref={cursorLeoRef}
          aria-hidden="true"
          className="hidden md:flex pointer-events-none absolute z-[25] right-[13%] lg:right-[16%] bottom-[7.5%] items-center gap-1.5"
        >
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 -mt-4 -mr-0.5 drop-shadow">
            <path
              d="M14 2 L2 7 L7.5 9 L9.5 14.5 Z"
              fill={activeWorld.accentHex}
              stroke="#FFFFFF"
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />
          </svg>
          <span className="bg-white/95 backdrop-blur-sm text-[#121821] text-[11px] font-semibold px-3 py-1 rounded-full shadow-[0_8px_20px_rgba(18,24,33,0.12)] border border-white">
            {activeWorld.cursors.secondary}
          </span>
        </div>

        {/* PLANE 2 (z-20): Centered Editorial Hero Block */}
        <div className="relative z-20 w-full max-w-[920px] mx-auto px-4 sm:px-6 pt-[72px] sm:pt-[78px] xl:pt-[92px] flex flex-col items-center text-center">
          {/* Micro Pill Badge (clean editorial, zero pulsing dots) */}
          <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-[#121821]/75 mb-2.5 sm:mb-3.5">
            <span style={{ color: activeWorld.accentHex }} className="transition-colors duration-300">
              ✦
            </span>
            <span>THE VISUAL OS FOR CREATIVE MINDS</span>
          </div>

          {/* Massive Centered Fraunces Editorial Serif Headline */}
          <h1 className="font-fraunces font-extrabold text-[#121821] text-[clamp(2.5rem,5.5vw,5.25rem)] leading-[0.94] tracking-[-0.03em] max-w-[820px]">
            <span className="block">THINK OUT OF</span>
            <span className="block">THIS WORLD.</span>
          </h1>

          {/* Concise Centered Subheadline */}
          <p className="mt-2.5 sm:mt-3.5 text-[13.5px] sm:text-[15px] leading-[1.46] font-medium text-[#121821]/78 max-w-[490px]">
            The collaborative visual workspace where scattered inspiration becomes reality. Built for teams who think in pictures.
          </p>

          {/* Interactive Floating Command Pill + Live Template Dropdown */}
          <div ref={commandBoxRef} className="relative z-40 mt-3.5 sm:mt-4.5 w-full max-w-[560px]">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-full p-1.5 sm:p-2 pl-4 sm:pl-5 flex items-center gap-2 shadow-[0_18px_45px_rgba(18,24,33,0.14)] border border-white/95"
            >
              <Search className="w-4 h-4 text-[#121821]/45 shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={query}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                aria-label="Start a blank canvas or pick a template world"
                placeholder="Start a blank canvas..."
                className="flex-1 min-w-0 bg-transparent text-[#121821] placeholder:text-[#121821]/45 text-[13px] sm:text-[14.5px] font-medium focus:outline-none"
              />
              <button
                type="submit"
                className="text-white font-bold text-[11px] sm:text-[12px] tracking-[0.06em] uppercase px-4 sm:px-5 py-2.5 sm:py-3 rounded-full inline-flex items-center gap-1.5 transition-all duration-300 shrink-0 whitespace-nowrap"
                style={{
                  backgroundColor: activeWorld.accentHex,
                  boxShadow: `0 6px 18px ${activeWorld.accentShadow}`,
                }}
              >
                <span>LAUNCH STUDIO</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>

            {/* Live Interactive Template Suggestions Dropdown */}
            {dropdownOpen && (
              <div
                role="listbox"
                aria-label="Creative world template suggestions"
                className="absolute left-2 right-2 top-full mt-2 bg-white/95 backdrop-blur-md rounded-2xl p-2 shadow-[0_22px_50px_rgba(18,24,33,0.18)] border border-[#121821]/8 text-left"
              >
                <div className="px-3 py-1.5 flex items-center justify-between text-[10px] font-bold tracking-[0.12em] uppercase text-[#121821]/45">
                  <span>Starter Creative Worlds (Switches Atmosphere)</span>
                  <span className="inline-flex items-center gap-1 text-[#121821]/60">
                    <Sparkles className="w-3 h-3" />
                    Live Theme
                  </span>
                </div>
                <div className="space-y-1 mt-0.5">
                  {filteredWorlds.length > 0 ? (
                    filteredWorlds.map((world) => {
                      const isActive = world.id === activeWorldId;
                      return (
                        <button
                          key={world.id}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onClick={() => handlePickSuggestion(world)}
                          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-colors text-left hover:bg-[#F7FAFC]"
                          style={isActive ? { backgroundColor: world.accentSoftBg } : undefined}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-3 h-3 rounded-full shrink-0 ring-2 ring-white shadow-sm"
                              style={{ backgroundColor: world.accentHex }}
                            />
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold text-[#121821] truncate">
                                {world.title}
                              </p>
                              <p className="text-[11px] text-[#121821]/60 truncate">
                                {world.category} · {world.themeLabel}
                              </p>
                            </div>
                          </div>
                          <span className="text-[11px] font-semibold text-[#121821]/55 whitespace-nowrap">
                            {isActive ? 'Active World' : `${world.pinCount} pins →`}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        onLaunchStudio(query.trim());
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#F7FAFC] text-left"
                    >
                      <span className="text-[13px] font-semibold text-[#121821]">
                        Create blank canvas: &ldquo;{query}&rdquo;
                      </span>
                      <span
                        className="text-[11px] font-bold"
                        style={{ color: activeWorld.accentHex }}
                      >
                        Launch →
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Scroll Prompt */}
        <div className="relative z-30 pb-5 sm:pb-7">
          <a
            href="#product"
            className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#121821]/65 hover:text-[#121821] bg-white/70 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-sm transition-colors"
          >
            <span>SCROLL TO EXPLORE THE VISUAL CANVAS</span>
            <ArrowDown className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
