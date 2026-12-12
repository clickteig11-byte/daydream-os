import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  CUSTOMER_STORIES,
  CreativeWorld,
  PRICING_TIERS,
  PricingTier,
} from '../data/daydreamData';

interface CustomersAndPricingProps {
  activeWorld: CreativeWorld;
  billingCycle: 'monthly' | 'annual';
  onChangeBillingCycle: (cycle: 'monthly' | 'annual') => void;
  onSelectPlan: (tierId: PricingTier['id']) => void;
}

export const CustomersAndPricing: React.FC<CustomersAndPricingProps> = ({
  activeWorld,
  billingCycle,
  onChangeBillingCycle,
  onSelectPlan,
}) => {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);

  return (
    <>
      {/* Customer Editorial Strip */}
      <section
        id="customers"
        className="relative bg-white py-16 sm:py-24 px-5 sm:px-8 border-y border-[#121821]/[0.06]"
      >
        <div className="max-w-[1140px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p
                className="text-[11px] font-bold tracking-[0.16em] uppercase mb-2.5 transition-colors duration-300"
                style={{ color: activeWorld.accentHex }}
              >
                CUSTOMER STORIES
              </p>
              <h2 className="font-fraunces font-extrabold text-[#121821] text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.06] tracking-[-0.025em]">
                Where art directors &amp; product teams build worlds.
              </h2>
            </div>

            <div className="flex items-center gap-2 text-[12px] font-semibold text-[#121821]/55 whitespace-nowrap shrink-0">
              <span>12,400+ creative studios</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_STORIES.map((story, idx) => {
              const highlighted = idx === activeQuoteIndex;
              return (
                <blockquote
                  key={story.id}
                  onMouseEnter={() => setActiveQuoteIndex(idx)}
                  onClick={() => setActiveQuoteIndex(idx)}
                  className="cursor-pointer rounded-3xl p-7 sm:p-8 bg-[#F7FAFC] transition-all duration-300 flex flex-col justify-between"
                  style={{
                    border: highlighted
                      ? `1.5px solid ${activeWorld.accentHex}`
                      : '1px solid rgba(18, 24, 33, 0.06)',
                  }}
                >
                  <p className="font-fraunces font-bold text-[#121821] text-[18px] sm:text-[19px] leading-[1.42] tracking-[-0.015em] mb-7">
                    &ldquo;{story.quote}&rdquo;
                  </p>

                  <footer className="flex items-center justify-between gap-3 pt-4 border-t border-[#121821]/[0.07]">
                    <div>
                      <p className="text-[13.5px] font-bold text-[#121821]">{story.author}</p>
                      <p className="text-[12px] text-[#121821]/60">
                        {story.role}, {story.studio}
                      </p>
                    </div>
                    <span
                      className="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0"
                      style={{
                        backgroundColor: activeWorld.accentSoftBg,
                        color: activeWorld.accentHex,
                      }}
                    >
                      {story.studio}
                    </span>
                  </footer>
                </blockquote>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparent Pricing Table */}
      <section
        id="pricing"
        className="relative bg-[#F7FAFC] py-20 sm:py-28 px-5 sm:px-8"
      >
        <div className="max-w-[1140px] mx-auto">
          <div className="text-center max-w-[600px] mx-auto mb-12 sm:mb-14">
            <p
              className="text-[11px] font-bold tracking-[0.16em] uppercase mb-3 transition-colors duration-300"
              style={{ color: activeWorld.accentHex }}
            >
              TRANSPARENT PRICING
            </p>
            <h2 className="font-fraunces font-extrabold text-[#121821] text-[clamp(2rem,4vw,3.1rem)] leading-[1.04] tracking-[-0.025em] mb-4">
              Start in open sky. Scale with your studio.
            </h2>
            <p className="text-[14.5px] text-[#121821]/70 mb-7">
              No seat traps or opaque enterprise quotes. Switch plans or export your worlds anytime.
            </p>

            {/* Monthly / Annual (Save 20%) Toggle */}
            <div
              role="group"
              aria-label="Billing interval"
              className="inline-flex items-center bg-white p-1.5 rounded-full shadow-sm border border-[#121821]/10"
            >
              <button
                type="button"
                aria-pressed={billingCycle === 'monthly'}
                onClick={() => onChangeBillingCycle('monthly')}
                className={`px-5 py-2 rounded-full text-[12.5px] font-bold transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-[#121821] text-white'
                    : 'text-[#121821]/70 hover:text-[#121821]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={billingCycle === 'annual'}
                onClick={() => onChangeBillingCycle('annual')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-[12.5px] font-bold transition-colors ${
                  billingCycle === 'annual'
                    ? 'bg-[#121821] text-white'
                    : 'text-[#121821]/70 hover:text-[#121821]'
                }`}
              >
                <span>Annual</span>
                <span
                  className="text-[10.5px] font-extrabold px-2 py-0.5 rounded-full text-white transition-colors duration-300"
                  style={{ backgroundColor: activeWorld.accentHex }}
                >
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          {/* 3-Tier Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-stretch">
            {PRICING_TIERS.map((tier) => {
              const price =
                billingCycle === 'annual' ? tier.annualPrice : tier.monthlyPrice;
              const isFeatured = Boolean(tier.featured);

              return (
                <article
                  key={tier.id}
                  className={`rounded-[28px] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    isFeatured
                      ? 'shadow-[0_24px_60px_rgba(18,24,33,0.09)] relative'
                      : 'shadow-[0_10px_28px_rgba(18,24,33,0.04)] border border-[#121821]/[0.07]'
                  }`}
                  style={
                    isFeatured
                      ? { border: `2px solid ${activeWorld.accentHex}` }
                      : undefined
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="font-fraunces font-bold text-[#121821] text-[24px]">
                        {tier.name}
                      </h3>
                      {isFeatured && (
                        <span
                          className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider px-3 py-1 rounded-full transition-colors duration-300"
                          style={{
                            backgroundColor: activeWorld.accentSoftBg,
                            color: activeWorld.accentHex,
                          }}
                        >
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                          Most Popular
                        </span>
                      )}
                    </div>

                    <p className="text-[13.5px] text-[#121821]/65 mb-6">{tier.tagline}</p>

                    <div className="flex items-baseline gap-1.5 mb-7 tabular-nums">
                      <span className="font-fraunces font-extrabold text-[#121821] text-[44px] leading-none tracking-[-0.03em]">
                        {price === 0 ? 'Free' : `$${price}`}
                      </span>
                      {price > 0 && (
                        <span className="text-[13px] font-medium text-[#121821]/55">
                          /mo {billingCycle === 'annual' ? 'billed yearly' : ''}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-3 mb-8">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[13.5px] text-[#121821]/80"
                        >
                          <span
                            className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-300"
                            style={{
                              backgroundColor: isFeatured
                                ? activeWorld.accentSoftBg
                                : 'rgba(18, 24, 33, 0.06)',
                              color: isFeatured ? activeWorld.accentHex : '#121821',
                            }}
                          >
                            <Check className="w-3 h-3" aria-hidden="true" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier.id)}
                    className={`w-full py-3.5 px-6 rounded-full font-bold text-[13.5px] transition-all duration-200 ${
                      isFeatured
                        ? 'text-white'
                        : 'bg-[#121821] hover:bg-[#1E293B] text-white'
                    }`}
                    style={
                      isFeatured
                        ? {
                            backgroundColor: activeWorld.accentHex,
                            boxShadow: `0 10px 24px ${activeWorld.accentShadow}`,
                          }
                        : undefined
                    }
                  >
                    {tier.ctaLabel}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
