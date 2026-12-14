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
  const heroHeadlineRef = useRef<HTMLDivElement>(null);
  const heroControlsRef = useRef<HTMLDivElement>(null);
  const scrollStampRef = useRef<HTMLDivElement>(null);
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

      // Plane 1: Surreal Sky & Travertine Archway zooming toward the arch (1 -> 1.22)
      if (bgRef.current) {
        const bgScale = 1.0 + curScroll * 0.22;
        const bgY = -curScroll * 36 + curMY * 5;
        const bgX = -curMX * 8;
        bgRef.current.style.transform = `translate3d(${bgX.toFixed(2)}px, ${bgY.toFixed(2)}px, 0) scale(${bgScale.toFixed(4)})`;
      }

      // Plane 2: Central Editorial Headline (z-10) + Subhead/Dock (z-30) gently glide & fade entering the archway
      const hy = -curScroll * 58;
      const hScale = 1 - curScroll * 0.06;
      const hOpacity = Math.max(0, 1 - Math.max(0, curScroll - 0.22) * 1.65);
      const heroTransform = `translate3d(0, ${hy.toFixed(2)}px, 0) scale(${hScale.toFixed(4)})`;
      const heroOpacityStr = hOpacity.toFixed(3);
      if (heroHeadlineRef.current) {
        heroHeadlineRef.current.style.transform = heroTransform;
        heroHeadlineRef.current.style.opacity = heroOpacityStr;
      }
      if (heroControlsRef.current) {
        heroControlsRef.current.style.transform = heroTransform;
        heroControlsRef.current.style.opacity = heroOpacityStr;
      }

      // Plane 3A: Floating Moodboard Cluster rising and subtly scaling forward
      if (clusterRef.current) {
        const cy = -curScroll * 95 + curMY * 14;
        const cx = curMX * 14;
        const cScale = 1 + curScroll * 0.09;
        const cRot = curScroll * 1.5;
        clusterRef.current.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) scale(${cScale.toFixed(4)}) rotate(${cRot.toFixed(2)}deg)`;
      }

      // Plane 3B: Glossy Chrome Paper Airplane swooping dramatically across the sky
      if (planeRef.current) {
        const px = curScroll * 340 + curMX * 30;
        const py = -curScroll * 230 - Math.sin(curScroll * Math.PI) * 48 + curMY * 20;
        const pRot = -curScroll * 14 + curMX * 4;
        const pScale = 1 + curScroll * 0.14;
        planeRef.current.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${pRot.toFixed(2)}deg) scale(${pScale.toFixed(4)})`;
      }

      // Plane 3C: Iridescent Glass Sphere orbiting & rising with subtle rotation
      if (sphereRef.current) {
        const sx = -curScroll * 90 + Math.sin(curScroll * Math.PI) * 36 - curMX * 24;
        const sy = -curScroll * 195 + curMY * 24;
        const sRot = curScroll * 28;
        const sScale = 1 + curScroll * 0.12;
        sphereRef.current.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0) rotate(${sRot.toFixed(2)}deg) scale(${sScale.toFixed(4)})`;
      }

      // Plane 3D: Multiplayer cursor pills drifting at distinct depths
      if (cursorMayaRef.current) {
        const mx = -curScroll * 65 + curMX * 18;
        const my = -curScroll * 120 + curMY * 14;
        cursorMayaRef.current.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
      }
      if (cursorLeoRef.current) {
        const lx = curScroll * 55 + curMX * 22;
        const ly = -curScroll * 145 + curMY * 16;
        cursorLeoRef.current.style.transform = `translate3d(${lx.toFixed(2)}px, ${ly.toFixed(2)}px, 0)`;
      }

      // Bottom Scroll Stamp fades out as user begins scrolling
      if (scrollStampRef.current) {
        const sOpacity = Math.max(0, 1 - curScroll * 4.5);
        const sy = curScroll * 24;
        scrollStampRef.current.style.transform = `translate3d(0, ${sy.toFixed(2)}px, 0)`;
        scrollStampRef.current.style.opacity = sOpacity.toFixed(3);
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
          <div className="dd-backdrop-settle relative w-full h-full">
            <img
              src="/assets/bg-surreal-sky-arch.jpg"
              alt="Sunlit azure sky with diagonal sunbeams, sculptural cumulus clouds, and gleaming white travertine archway"
              className="w-full h-full object-cover object-[center_58%] select-none"
            />
            {/* Dynamic theme atmospheric tint */}
            <div
              className="absolute inset-0 transition-colors duration-700"
              style={{ background: activeWorld.skyAtmosphereTint }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 transition-colors duration-700"
              style={{ background: activeWorld.horizonGlow }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* PLANE 3 (Surreal Parallax Props in Lower Sky & Around Archway — z-20 overlapping z-10 headline edges) */}
        {/* Layer 3A: Moodboard Polaroids, Pushpins & Flowing Linen Ribbon (z-20) */}
        <div className="pointer-events-none absolute z-20 bottom-[4%] sm:bottom-[5%] left-1/2 -translate-x-1/2 w-[132vw] sm:w-[86vw] lg:w-[68vw] max-w-[1060px]">
          <div ref={clusterRef} className="w-full will-change-transform">
            <div className="dd-prop-cluster">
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
        </div>

        {/* Layer 3B: Glossy Chrome Paper Airplane (z-20, 1.3x scroll upward + rightward) */}
        <div
          ref={planeRef}
          className="pointer-events-none absolute z-20 left-[3%] sm:left-[12%] lg:left-[17%] bottom-[7%] sm:bottom-[8.5%] w-[118px] sm:w-[178px] lg:w-[220px] will-change-transform"
        >
          <div className="dd-prop-plane">
            <img
              src="/assets/prop-chrome-plane.png"
              alt="Glossy polished chrome folded paper airplane gliding through sunlit clouds"
              className="w-full h-auto object-contain select-none float-gentle-b"
              style={{
                filter: 'drop-shadow(0 20px 26px rgba(18, 24, 33, 0.18))',
              }}
            />
          </div>
        </div>

        {/* Layer 3C: Iridescent Blue & Gold Glass Sphere (z-20, 1.1x scroll upward) */}
        <div
          ref={sphereRef}
          className="pointer-events-none absolute z-20 right-[4%] sm:right-[15%] lg:right-[22.5%] bottom-[21%] sm:bottom-[23%] w-[90px] sm:w-[132px] lg:w-[158px] will-change-transform"
        >
          <div className="dd-prop-sphere">
            <img
              src="/assets/prop-glass-sphere.png"
              alt="Iridescent blue and warm gold crystal glass sphere floating weightlessly"
              className="w-full h-auto object-contain select-none float-gentle-a"
              style={{
                filter: 'drop-shadow(0 22px 28px rgba(18, 24, 33, 0.16))',
              }}
            />
          </div>
        </div>

        {/* Layer 3D: Subtle Multiplayer Cursor Stamps (z-25) */}
        <div
          ref={cursorMayaRef}
          aria-hidden="true"
          className="hidden sm:flex pointer-events-none absolute z-[25] right-[24%] lg:right-[27%] bottom-[13%] items-center"
        >
          <div className="dd-prop-cursor-a flex items-center gap-1.5">
            <span className="bg-white text-[#121821] text-[11px] font-bold px-3 py-1 rounded-lg border-[1.5px] border-[#121821] shadow-[0_8px_20px_rgba(18,24,33,0.12)]">
              {activeWorld.cursors.primary}
            </span>
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 -mt-4 -ml-0.5 drop-shadow">
              <path d="M2 2 L14 7 L8.5 9 L6.5 14.5 Z" fill="#121821" stroke="#FFFFFF" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        <div
          ref={cursorLeoRef}
          aria-hidden="true"
          className="hidden md:flex pointer-events-none absolute z-[25] right-[13%] lg:right-[16%] bottom-[7.5%] items-center"
        >
          <div className="dd-prop-cursor-b flex items-center gap-1.5">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 -mt-4 -mr-0.5 drop-shadow">
              <path
                d="M14 2 L2 7 L7.5 9 L9.5 14.5 Z"
                fill={activeWorld.accentHex}
                stroke="#FFFFFF"
                strokeWidth="1.5"
                className="transition-colors duration-300"
              />
            </svg>
            <span className="bg-white text-[#121821] text-[11px] font-bold px-3 py-1 rounded-lg border-[1.5px] border-[#121821] shadow-[0_8px_20px_rgba(18,24,33,0.12)]">
              {activeWorld.cursors.secondary}
            </span>
          </div>
        </div>

        {/* PLANE 2: Centered Editorial Hero Block (no stacking context on outer wrapper so z-10 headline sits behind z-20 props and z-30 subhead/dock sits in front) */}
        <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 pt-[74px] sm:pt-[82px] xl:pt-[94px] flex flex-col items-center text-center">
          {/* z-10 Headline Layer (overlapped at edges by z-20 floating 2.5D props) */}
          <div
            ref={heroHeadlineRef}
            className="relative z-10 w-full flex flex-col items-center will-change-transform origin-bottom"
          >
            {/* Crisp Bold Editorial Tracking (no pill box) */}
            <div className="dd-enter-eyebrow inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-extrabold tracking-[0.22em] uppercase text-[#121821] mb-2.5 sm:mb-3.5">
              <span style={{ color: activeWorld.accentHex }} className="transition-colors duration-300">
                ✦
              </span>
              <span>THE VISUAL OS FOR CREATIVE MINDS</span>
            </div>

            {/* Massive Centered Fraunces Editorial Serif Headline — Masked Per-Line Reveal */}
            <h1 className="font-fraunces font-black text-[#121821] text-[clamp(4.4rem,9.5vw,9.6rem)] leading-[0.86] tracking-[-0.04em] max-w-[1220px]">
              <span className="block overflow-hidden py-[0.04em] -my-[0.04em]">
                <span className="block dd-reveal-line dd-line-1">THINK OUT OF</span>
              </span>
              <span className="block overflow-hidden py-[0.04em] -my-[0.04em]">
                <span className="block dd-reveal-line dd-line-2">THIS WORLD.</span>
              </span>
            </h1>
          </div>

          {/* z-30 Subhead & Interactive Workspace Dock (always clear above z-20 props) */}
          <div
            ref={heroControlsRef}
            className="relative z-30 w-full flex flex-col items-center will-change-transform origin-top"
          >
            {/* Concise Centered Subheadline */}
            <p className="dd-enter-sub mt-3.5 sm:mt-4.5 text-[14px] sm:text-[16.5px] leading-[1.45] font-semibold text-[#121821]/85 max-w-[540px]">
              The collaborative visual workspace where scattered inspiration becomes reality. Built for teams who think in pictures.
            </p>

            {/* Interactive Floating Command Pill + Live Template Dropdown */}
            <div ref={commandBoxRef} className="dd-enter-dock relative z-40 mt-4 sm:mt-5 w-full max-w-[560px]">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-full p-1.5 sm:p-2 pl-4 sm:pl-5 flex items-center gap-2 shadow-[0_18px_45px_rgba(18,24,33,0.16)] border-[1.5px] border-[#121821] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_24px_54px_rgba(18,24,33,0.20)] focus-within:-translate-y-0.5 focus-within:shadow-[0_24px_54px_rgba(18,24,33,0.22)]"
            >
              <Search className="w-4 h-4 text-[#121821]/60 shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={query}
                onFocus={() => setDropdownOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setDropdownOpen(false);
                }}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                aria-label="Start a blank canvas or pick a template world"
                placeholder="Start a blank canvas..."
                className="flex-1 min-w-0 bg-transparent text-[#121821] placeholder:text-[#121821]/55 text-[13px] sm:text-[14.5px] font-semibold focus:outline-none"
              />
              <button
                type="submit"
                className="group/btn bg-[var(--dd-accent)] hover:bg-[var(--dd-accent-hover)] text-white font-bold text-[11px] sm:text-[12px] tracking-[0.06em] uppercase px-4 sm:px-5 py-2.5 sm:py-3 rounded-full inline-flex items-center gap-1.5 transition-[transform,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121821] focus-visible:ring-offset-2"
                style={{
                  boxShadow: `0 6px 18px ${activeWorld.accentShadow}`,
                }}
              >
                <span>LAUNCH STUDIO</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0.5" aria-hidden="true" />
              </button>
            </form>

            {/* Live Interactive Template Suggestions Dropdown */}
            {dropdownOpen && (
              <div
                role="listbox"
                aria-label="Creative world template suggestions"
                className="dd-dropdown-in absolute left-2 right-2 top-full mt-2 bg-white rounded-xl p-2 shadow-[0_22px_50px_rgba(18,24,33,0.18)] border-[1.5px] border-[#121821] text-left"
              >
                <div className="px-3 py-1.5 flex items-center justify-between text-[10px] font-bold tracking-[0.12em] uppercase text-[#121821]/65">
                  <span>Starter Creative Worlds (Switches Atmosphere)</span>
                  <span className="inline-flex items-center gap-1 text-[#121821]">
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
                          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] text-left hover:bg-[#EEF4FB] hover:translate-x-0.5 active:scale-[0.99]"
                          style={isActive ? { backgroundColor: '#EEF4FB' } : undefined}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-3 h-3 rounded-sm shrink-0 border border-[#121821]"
                              style={{ backgroundColor: world.accentHex }}
                            />
                            <div className="min-w-0">
                              <p className="text-[13px] font-bold text-[#121821] truncate">
                                {world.title}
                              </p>
                              <p className="text-[11px] text-[#121821]/65 truncate">
                                {world.category} · {world.themeLabel}
                              </p>
                            </div>
                          </div>
                          <span className="text-[11px] font-bold text-[#121821]/70 whitespace-nowrap tabular-nums">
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
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-[#EEF4FB] transition-[transform,background-color] duration-200 hover:translate-x-0.5 text-left"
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
        </div>

        {/* Bottom Scroll Stamp */}
        <div ref={scrollStampRef} className="relative z-30 pb-5 sm:pb-7 will-change-transform">
          <a
            href="#product"
            className="dd-enter-stamp group/stamp inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#121821] bg-white px-4 py-1.5 rounded-lg border-[1.5px] border-[#121821] shadow-[0_6px_16px_rgba(18,24,33,0.1)] hover:bg-[#EEF4FB] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(18,24,33,0.14)] active:translate-y-0 active:scale-[0.98] transition-[transform,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            <span>SCROLL TO EXPLORE THE VISUAL CANVAS</span>
            <ArrowDown className="w-3 h-3 transition-transform duration-200 group-hover/stamp:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
