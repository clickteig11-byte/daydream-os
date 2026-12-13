import React, { useEffect, useRef, useState } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import {
  CREATIVE_WORLDS,
  CreativeWorld,
  CreativeWorldId,
  PRICING_TIERS,
  PricingTier,
} from '../data/daydreamData';

interface GetStartedModalProps {
  open: boolean;
  worldId: CreativeWorldId;
  selectedPlanId: PricingTier['id'];
  billingCycle: 'monthly' | 'annual';
  onClose: () => void;
  onSelectWorld: (id: CreativeWorldId) => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({
  open,
  worldId,
  selectedPlanId,
  billingCycle,
  onClose,
  onSelectWorld,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [workspaceName, setWorkspaceName] = useState('Studio Daylight');
  const [email, setEmail] = useState('');
  const [planId, setPlanId] = useState<PricingTier['id']>(selectedPlanId);
  const [submitted, setSubmitted] = useState(false);

  const world: CreativeWorld =
    CREATIVE_WORLDS.find((w) => w.id === worldId) ?? CREATIVE_WORLDS[0];

  useEffect(() => {
    setPlanId(selectedPlanId);
  }, [selectedPlanId]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      setSubmitted(false);
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const activeTier = PRICING_TIERS.find((t) => t.id === planId) ?? PRICING_TIERS[0];
  const price =
    billingCycle === 'annual' ? activeTier.annualPrice : activeTier.monthlyPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="get-started-title"
      className="w-[94vw] max-w-[520px] rounded-xl bg-white p-0 shadow-[0_32px_90px_rgba(18,24,33,0.28)] border-[1.5px] border-[#121821] overflow-hidden"
    >
      <div className="px-6 py-5 bg-[#EEF4FB] border-b-[1.5px] border-[#121821] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="w-8 h-8 rounded-lg border-[1.5px] border-[#121821] flex items-center justify-center text-white"
            style={{ backgroundColor: world.accentHex }}
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="get-started-title"
              className="font-fraunces font-extrabold text-[#121821] text-[19px]"
            >
              Launch Your Daydream Space
            </h2>
            <p className="text-[11.5px] font-medium text-[#121821]/65 tabular-nums">
              {activeTier.name} Plan · {price === 0 ? 'Free Forever' : `$${price}/mo (${billingCycle})`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close starter workspace modal"
          className="w-9 h-9 rounded-lg bg-white hover:bg-[#DCEBFA] text-[#121821] flex items-center justify-center transition-colors border-[1.5px] border-[#121821]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-5">
          <div>
            <label
              htmlFor="dd-workspace-name"
              className="block text-[11.5px] font-extrabold uppercase tracking-wider text-[#121821]/65 mb-1.5"
            >
              Studio or Workspace Name
            </label>
            <input
              id="dd-workspace-name"
              type="text"
              required
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              className="w-full rounded-lg bg-[#EEF4FB] border-[1.5px] border-[#121821] px-4 py-3 text-[14px] font-semibold text-[#121821] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121821]/30"
            />
          </div>

          <div>
            <label
              htmlFor="dd-email"
              className="block text-[11.5px] font-extrabold uppercase tracking-wider text-[#121821]/65 mb-1.5"
            >
              Work Email
            </label>
            <input
              id="dd-email"
              type="email"
              required
              placeholder="maya@studiosolis.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg bg-[#EEF4FB] border-[1.5px] border-[#121821] px-4 py-3 text-[14px] font-semibold text-[#121821] placeholder:text-[#121821]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121821]/30"
            />
          </div>

          <div>
            <p className="block text-[11.5px] font-extrabold uppercase tracking-wider text-[#121821]/65 mb-2">
              Starter Creative World
            </p>
            <div className="grid grid-cols-3 gap-2">
              {CREATIVE_WORLDS.map((w) => {
                const active = w.id === worldId;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => onSelectWorld(w.id)}
                    className={`rounded-lg p-2.5 text-left transition-colors ${
                      active ? 'bg-white' : 'bg-[#EEF4FB] hover:bg-[#DCEBFA]'
                    }`}
                    style={{
                      border: active
                        ? `2px solid ${w.accentHex}`
                        : '1.5px solid #121821',
                    }}
                  >
                    <span
                      className="block w-3 h-3 rounded-sm border border-[#121821] mb-1.5"
                      style={{ backgroundColor: w.accentHex }}
                    />
                    <span className="block text-[11px] font-bold text-[#121821] leading-tight">
                      {w.themeLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="block text-[11.5px] font-extrabold uppercase tracking-wider text-[#121821]/65 mb-2">
              Selected Plan
            </p>
            <div className="grid grid-cols-3 gap-2">
              {PRICING_TIERS.map((t) => {
                const active = t.id === planId;
                const p = billingCycle === 'annual' ? t.annualPrice : t.monthlyPrice;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPlanId(t.id)}
                    className={`rounded-lg p-2.5 text-left border-[1.5px] border-[#121821] transition-colors ${
                      active
                        ? 'bg-[#121821] text-white'
                        : 'bg-[#EEF4FB] text-[#121821] hover:bg-[#DCEBFA]'
                    }`}
                  >
                    <span className="block text-[12px] font-extrabold">{t.name}</span>
                    <span className="block text-[11px] opacity-80 tabular-nums">
                      {p === 0 ? 'Free' : `$${p}/mo`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-lg bg-[var(--dd-accent)] hover:bg-[var(--dd-accent-hover)] text-white font-extrabold text-[14px] border-[1.5px] border-[#121821] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121821] focus-visible:ring-offset-2"
          >
            Create &ldquo;{workspaceName || 'My Studio'}&rdquo; Canvas →
          </button>
        </form>
      ) : (
        <div className="p-7 sm:p-8 text-center space-y-4">
          <div
            className="w-14 h-14 rounded-lg border-[1.5px] border-[#121821] mx-auto flex items-center justify-center text-white"
            style={{ backgroundColor: world.accentHex }}
          >
            <Check className="w-7 h-7" aria-hidden="true" />
          </div>
          <h3 className="font-fraunces font-black text-[#121821] text-[25px] leading-tight">
            {workspaceName} is ready in the sky.
          </h3>
          <p className="text-[14px] text-[#121821]/75 max-w-[380px] mx-auto leading-relaxed">
            Your <strong className="text-[#121821]">{world.title}</strong> starter world and magic studio link have been queued for <strong className="text-[#121821]">{email}</strong>.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-[#121821] hover:bg-[#1E293B] text-white font-extrabold text-[13px] px-7 py-3 rounded-lg border-[1.5px] border-[#121821] transition-colors"
            >
              Return to Daydream
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
};
