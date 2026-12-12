import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Plus, Sparkles, X } from 'lucide-react';
import {
  CREATIVE_WORLDS,
  CanvasPin,
  CreativeWorld,
  CreativeWorldId,
} from '../data/daydreamData';

interface CanvasPreviewModalProps {
  open: boolean;
  worldId: CreativeWorldId;
  customTitle?: string;
  onClose: () => void;
  onSelectWorld: (id: CreativeWorldId) => void;
  onOpenWorkspaceSignup: () => void;
}

export const CanvasPreviewModal: React.FC<CanvasPreviewModalProps> = ({
  open,
  worldId,
  customTitle,
  onClose,
  onSelectWorld,
  onOpenWorkspaceSignup,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const world: CreativeWorld =
    CREATIVE_WORLDS.find((w) => w.id === worldId) ?? CREATIVE_WORLDS[0];

  const [selectedPinId, setSelectedPinId] = useState<string>(world.pins[0]?.id ?? '');
  const [customPins, setCustomPins] = useState<CanvasPin[]>([]);
  const [newNoteText, setNewNoteText] = useState('');

  useEffect(() => {
    setSelectedPinId(world.pins[0]?.id ?? '');
    setCustomPins([]);
  }, [worldId, world.pins]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const allPins = [...world.pins, ...customPins];
  const activePin = allPins.find((p) => p.id === selectedPinId) ?? allPins[0];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newNoteText.trim();
    if (!trimmed) return;
    const newId = `custom-${Date.now()}`;
    const pin: CanvasPin = {
      id: newId,
      title: trimmed,
      tag: 'Pinned Spark',
      note: 'Added directly inside live Daydream Canvas preview.',
      swatchHex: world.accentHex,
      xPct: 54 + (customPins.length % 3) * 7,
      yPct: 52 + (customPins.length % 2) * 8,
      rotateDeg: customPins.length % 2 === 0 ? -2 : 2,
      author: '@you',
    };
    setCustomPins((prev) => [...prev, pin]);
    setSelectedPinId(newId);
    setNewNoteText('');
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="canvas-preview-title"
      className="w-[95vw] max-w-[980px] rounded-[28px] bg-white p-0 shadow-[0_32px_90px_rgba(18,24,33,0.28)] border border-[#121821]/10 overflow-hidden"
    >
      {/* Top Canvas Chrome */}
      <div className="px-5 sm:px-7 py-4 bg-white border-b border-[#121821]/[0.07] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="w-3.5 h-3.5 rounded-full shrink-0"
            style={{ backgroundColor: world.accentHex }}
          />
          <div className="min-w-0">
            <h2
              id="canvas-preview-title"
              className="font-fraunces font-bold text-[#121821] text-[18px] sm:text-[20px] truncate"
            >
              {customTitle ? customTitle : world.title}
            </h2>
            <p className="text-[11.5px] text-[#121821]/60 truncate">
              {world.category} · {world.themeLabel} Theme · {allPins.length} Spatial Pins
            </p>
          </div>
        </div>

        {/* Switch World inside Modal + Close */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 bg-[#F7FAFC] p-1 rounded-full border border-[#121821]/[0.07]">
            {CREATIVE_WORLDS.map((w) => {
              const active = w.id === worldId;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onSelectWorld(w.id)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                    active ? 'text-white' : 'text-[#121821]/65 hover:text-[#121821]'
                  }`}
                  style={active ? { backgroundColor: w.accentHex } : undefined}
                >
                  {w.themeLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close canvas preview"
            className="w-9 h-9 rounded-full bg-[#F7FAFC] hover:bg-[#E2E8F0] text-[#121821] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Daylight Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className="lg:col-span-8 daydream-canvas-dots p-5 sm:p-7 min-h-[340px] sm:min-h-[410px] relative overflow-hidden"
          style={{
            backgroundImage: `radial-gradient(circle at 80% 15%, ${world.accentSoftBg}, transparent 55%), radial-gradient(rgba(18,24,33,0.09) 1px, transparent 1px)`,
            backgroundSize: '100% 100%, 24px 24px',
          }}
        >
          {/* Floating Live Cursors */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full text-[11px] font-semibold text-[#121821] shadow-sm border border-[#121821]/5">
              <Sparkles className="w-3 h-3" style={{ color: world.accentHex }} />
              Interactive Moodboard Preview
            </span>
            <div className="flex items-center gap-2">
              <span className="bg-white px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#121821] shadow-sm">
                {world.cursors.primary}
              </span>
              <span className="bg-white px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#121821] shadow-sm">
                {world.cursors.secondary}
              </span>
            </div>
          </div>

          {/* Spatial Grid of Interactive Polaroid Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {allPins.map((pin) => {
              const selected = pin.id === activePin?.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setSelectedPinId(pin.id)}
                  className={`text-left bg-white rounded-2xl p-4 shadow-[0_12px_28px_rgba(18,24,33,0.08)] transition-all duration-200 hover:-translate-y-0.5 ${
                    selected ? 'scale-[1.01]' : 'opacity-95'
                  }`}
                  style={{
                    transform: `rotate(${selected ? 0 : pin.rotateDeg}deg)`,
                    border: selected
                      ? `2px solid ${world.accentHex}`
                      : '1px solid rgba(18,24,33,0.07)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#121821]/55">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: pin.swatchHex }}
                      />
                      {pin.tag}
                    </span>
                    <span className="text-[11px] font-semibold text-[#121821]/45">
                      {pin.author}
                    </span>
                  </div>
                  <p className="font-fraunces font-bold text-[#121821] text-[16px] leading-snug mb-1">
                    {pin.title}
                  </p>
                  <p className="text-[12.5px] text-[#121821]/65 leading-relaxed">
                    {pin.note}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Add Note Pill inside Live Preview */}
          <form
            onSubmit={handleAddNote}
            className="mt-5 bg-white rounded-full p-1.5 pl-4 flex items-center gap-2 shadow-sm border border-[#121821]/10"
          >
            <input
              type="text"
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              placeholder="Pin a quick note to this canvas..."
              className="flex-1 min-w-0 bg-transparent text-[13px] text-[#121821] placeholder:text-[#121821]/45 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 text-white text-[11.5px] font-bold px-3.5 py-2 rounded-full shrink-0"
              style={{ backgroundColor: world.accentHex }}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pin Note</span>
            </button>
          </form>
        </div>

        {/* Right Inspector Sidebar */}
        <aside className="lg:col-span-4 bg-white p-5 sm:p-6 border-t lg:border-t-0 lg:border-l border-[#121821]/[0.07] flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#121821]/45 mb-2">
                SELECTED PIN DETAILS
              </p>
              {activePin && (
                <div className="rounded-2xl bg-[#F7FAFC] p-4 border border-[#121821]/[0.06]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: activePin.swatchHex }}
                    />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#121821]/55">
                      {activePin.tag}
                    </span>
                  </div>
                  <h3 className="font-fraunces font-bold text-[#121821] text-[18px] mb-1.5">
                    {activePin.title}
                  </h3>
                  <p className="text-[13px] text-[#121821]/70 leading-relaxed">
                    {activePin.note}
                  </p>
                </div>
              )}
            </div>

            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#121821]/45 mb-2.5">
                EXTRACTED PALETTE TOKENS
              </p>
              <div className="grid grid-cols-2 gap-2">
                {world.swatches.map((sw) => (
                  <div
                    key={sw.name}
                    className="flex items-center gap-2 bg-[#F7FAFC] rounded-xl p-2 border border-[#121821]/[0.05]"
                  >
                    <span
                      className="w-6 h-6 rounded-lg shrink-0 border border-black/10"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#121821] truncate">{sw.name}</p>
                      <p className="text-[10px] font-mono text-[#121821]/50">{sw.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenWorkspaceSignup();
            }}
            className="w-full py-3.5 px-5 rounded-full text-white font-bold text-[13px] inline-flex items-center justify-center gap-2 transition-transform hover:scale-[1.01]"
            style={{
              backgroundColor: world.accentHex,
              boxShadow: `0 10px 24px ${world.accentShadow}`,
            }}
          >
            <span>Open in Full Workspace</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </aside>
      </div>
    </dialog>
  );
};
