import { useEffect, useRef, useState } from 'react';

/**
 * Reveals an element once it enters the viewport, respecting prefers-reduced-motion.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.06
) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/**
 * Applies a subtle continuous vertical parallax transform as the element travels
 * through the viewport.
 */
export function useScrollParallax<T extends HTMLElement = HTMLDivElement>(
  intensity = 18
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;

    const update = () => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        // Normalized -1 (below viewport) to +1 (above viewport), 0 at center
        const center = rect.top + rect.height * 0.5;
        const progress = Math.max(-1, Math.min(1, (vh * 0.5 - center) / (vh * 0.75)));
        const y = progress * intensity;
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [intensity]);

  return ref;
}
