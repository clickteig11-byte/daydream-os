import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  CUSTOMER_STORIES,
  CreativeWorld,
  PRICING_TIERS,
  PricingTier,
} from '../data/daydreamData';
import { useRevealOnScroll, useScrollParallax } from '../hooks/useScrollMotion';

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

  const { ref: custHeaderRef, visible: custHeaderVisible } = useRevealOnScroll();
  const { ref: custGridRef, visible: custGridVisible } = useRevealOnScroll();
  const custParallaxRef = useScrollParallax(14);

  const { ref: priceHeaderRef, visible: priceHeaderVisible } = useRevealOnScroll();
  const { ref: priceGridRef, visible: priceGridVisible } = useRevealOnScroll();
  const priceParallaxRef = useScrollParallax(16);

  return (
    <>
      {/* Customer Editorial Strip */}
      <section
        id="customers"
        className="relative bg-white py-20 sm:py-28 px-5 sm:px-8 border-y-[1.5px] border-[#121821]"
      >
        <div className="max-w-[1160px] mx-auto">
          <div
            ref={custHeaderRef}
            className={`reveal-up ${custHeaderVisible ? 'is-visible' : ''} flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14 pb-10 border-b-[1.5px] border-[#121821]`}
          >
            <div className="max-w-[740px]">
              <p
                className="text-[11.5px] font-extrabold tracking-[0.2em] uppercase mb-3 transition-colors duration-300"
                style={{ color: activeWorld.accentHex }}
              >
                CUSTOMER STORIES
              </p>
              <h2 className="font-fraunces font-black text-[#121821] text-[clamp(2.4rem,4.8vw,4.1rem)] leading-[0.96] tracking-[-0.035em]">
                Where art directors &amp; product teams build worlds.
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-[#121821] bg-[#EEF4FB] px-3.5 py-2 rounded-lg border-[1.5px] border-[#121821] whitespace-nowrap shrink-0 tabular-nums self-start sm:self-auto">
              <span>12,400+ creative studios</span>
            </div>
          </div>

          <div ref={custParallaxRef} className="will-change-transform">
            <div ref={custGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CUSTOMER_STORIES.map((story, idx) => {
                const highlighted = idx === activeQuoteIndex;
                return (
                  <blockquote
                    key={story.id}
                    onMouseEnter={() => setActiveQuoteIndex(idx)}
                    onClick={() => setActiveQuoteIndex(idx)}
                    className={`reveal-up ${custGridVisible ? 'is-visible' : ''} cursor-pointer rounded-xl p-7 sm:p-8 bg-[#EEF4FB] transition-[border-color,box-shadow,transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-[0_12px_0_rgba(18,24,33,0.08)]`}
                    style={{
                      transitionDelay: `${idx * 55}ms`,
                      border: highlighted
                        ? `2px solid ${activeWorld.accentHex}`
                        : '1.5px solid #121821',
                    }}
                  >
                    <p className="font-fraunces font-bold text-[#121821] text-[18px] sm:text-[19px] leading-[1.4] tracking-[-0.015em] mb-7">
                      &ldquo;{story.quote}&rdquo;
                    </p>

                    <footer className="flex items-center justify-between gap-3 pt-4 border-t-[1.5px] border-[#121821]">
                      <div>
                        <p className="text-[13.5px] font-extrabold text-[#121821]">{story.author}</p>
                        <p className="text-[12px] text-[#121821]/70">
                          {story.role}, {story.studio}
                        </p>
                      </div>
                      <span
                        className="text-[10.5px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-white border-[1.5px] border-[#121821] shrink-0"
                        style={{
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
        </div>
      </section>

      {/* Transparent Pricing Table */}
      <section
        id="pricing"
        className="relative bg-[#F7FAFC] py-24 sm:py-32 px-5 sm:px-8"
      >
        <div className="max-w-[1160px] mx-auto">
          <div
            ref={priceHeaderRef}
            className={`reveal-up ${priceHeaderVisible ? 'is-visible' : ''} text-center max-w-[780px] mx-auto mb-14 sm:mb-16`}
          >
            <p
              className="text-[11.5px] font-extrabold tracking-[0.2em] uppercase mb-3.5 transition-colors duration-300"
              style={{ color: activeWorld.accentHex }}
            >
              TRANSPARENT PRICING
            </p>
            <h2 className="font-fraunces font-black text-[#121821] text-[clamp(2.65rem,5.4vw,4.6rem)] leading-[0.95] tracking-[-0.035em] mb-5">
              Start in open sky. Scale with your studio.
            </h2>
            <p className="text-[15px] sm:text-[16px] font-medium text-[#121821]/75 mb-8 max-w-[540px] mx-auto">
              No seat traps or opaque enterprise quotes. Switch plans or export your worlds anytime.
            </p>

            {/* Monthly / Annual (Save 20%) Architectural Tabs */}
            <div
              role="group"
              aria-label="Billing interval"
              className="inline-flex items-center bg-white p-1 rounded-lg border-[1.5px] border-[#121821]"
            >
              <button
                type="button"
                aria-pressed={billingCycle === 'monthly'}
                onClick={() => onChangeBillingCycle('monthly')}
                className={`px-5 py-2 rounded-md text-[12.5px] font-extrabold uppercase tracking-wider transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-[#121821] text-white'
                    : 'text-[#121821]/75 hover:text-[#121821]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={billingCycle === 'annual'}
                onClick={() => onChangeBillingCycle('annual')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-md text-[12.5px] font-extrabold uppercase tracking-wider transition-colors ${
                  billingCycle === 'annual'
                    ? 'bg-[#121821] text-white'
                    : 'text-[#121821]/75 hover:text-[#121821]'
                }`}
              >
                <span>Annual</span>
                <span
                  className="text-[10.5px] font-extrabold px-2 py-0.5 rounded-md text-white transition-colors duration-300 tabular-nums"
                  style={{ backgroundColor: activeWorld.accentHex }}
                >
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          {/* 3-Tier Cards */}
          <div ref={priceParallaxRef} className="will-change-transform">
            <div ref={priceGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-stretch">
              {PRICING_TIERS.map((tier, idx) => {
                const price =
                  billingCycle === 'annual' ? tier.annualPrice : tier.monthlyPrice;
                const isFeatured = Boolean(tier.featured);

                return (
                  <article
                    key={tier.id}
                    className={`reveal-up ${priceGridVisible ? 'is-visible' : ''} rounded-xl bg-white p-7 sm:p-8 flex flex-col justify-between transition-[border-color,box-shadow,transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 ${
                      isFeatured
                        ? 'shadow-[0_12px_0_rgba(18,24,33,0.12)] hover:shadow-[0_18px_0_rgba(18,24,33,0.14)] relative'
                        : 'shadow-[0_6px_0_rgba(18,24,33,0.06)] hover:shadow-[0_14px_0_rgba(18,24,33,0.09)] border-[1.5px] border-[#121821]'
                    }`}
                    style={{
                      transitionDelay: `${idx * 55}ms`,
                      ...(isFeatured
                        ? { border: `2px solid ${activeWorld.accentHex}` }
                        : {}),
                    }}
                  >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="font-fraunces font-extrabold text-[#121821] text-[24px]">
                        {tier.name}
                      </h3>
                      {isFeatured && (
                        <span
                          className="inline-flex items-center gap-1 text-[10.5px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg text-white border-[1.5px] border-[#121821] transition-colors duration-300"
                          style={{
                            backgroundColor: activeWorld.accentHex,
                          }}
                        >
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                          Most Popular
                        </span>
                      )}
                    </div>

                    <p className="text-[13.5px] text-[#121821]/70 mb-6">{tier.tagline}</p>

                    <div className="flex items-baseline gap-1.5 mb-7 tabular-nums">
                      <span className="font-fraunces font-black text-[#121821] text-[44px] leading-none tracking-[-0.03em]">
                        {price === 0 ? 'Free' : `$${price}`}
                      </span>
                      {price > 0 && (
                        <span className="text-[13px] font-semibold text-[#121821]/60">
                          /mo {billingCycle === 'annual' ? 'billed yearly' : ''}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-3 mb-8 pt-6 border-t-[1.5px] border-[#121821]/15">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[13.5px] font-medium text-[#121821]/85"
                        >
                          <span
                            className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border border-[#121821] transition-colors duration-300"
                            style={{
                              backgroundColor: isFeatured
                                ? activeWorld.accentHex
                                : '#EEF4FB',
                              color: isFeatured ? '#FFFFFF' : '#121821',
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
                    className={`w-full py-3.5 px-6 rounded-lg font-extrabold text-[13.5px] border-[1.5px] border-[#121821] transition-[transform,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(18,24,33,0.16)] active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121821] focus-visible:ring-offset-2 ${
                      isFeatured
                        ? 'bg-[var(--dd-accent)] hover:bg-[var(--dd-accent-hover)] text-white'
                        : 'bg-[#121821] hover:bg-[#1E293B] text-white'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </article>
              );
            })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
