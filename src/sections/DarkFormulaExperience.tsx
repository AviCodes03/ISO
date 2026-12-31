import { useEffect, useRef } from 'react';
import { gsap } from '@/animations/gsapConfig';
import { ISODifference } from '@/sections/ISODifference';
import { Ingredients } from '@/sections/Ingredients';

/**
 * Shared Continuous Dark Formula Experience:
 * Wraps BOTH "The ISO Difference" (including its full pinned 3D lipstick choreography)
 * and "Ingredients / Formula" inside ONE continuous background container so the exact
 * same `edit-crimson-macro.jpg` photograph flows uninterrupted from section to section
 * with zero seams or breaks on desktop, tablet, and mobile.
 */
export function DarkFormulaExperience() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Gentle continuous breathing drift across the entire shared macro canvas
        gsap.fromTo(
          '[data-shared-macro-bg]',
          { scale: 1.0, yPercent: -1.5 },
          {
            scale: 1.08,
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        );

        // Smooth atmospheric deepening as the user scrolls from 3D showcase into Ingredients
        const ingredientsEl = wrapper.querySelector<HTMLElement>('#ingredients-formula');
        if (ingredientsEl) {
          gsap.fromTo(
            '[data-shared-macro-depth]',
            { opacity: 0 },
            {
              opacity: 0.34,
              ease: 'none',
              scrollTrigger: {
                trigger: ingredientsEl,
                start: 'top 85%',
                end: 'top 15%',
                scrub: 0.6,
              },
            },
          );
        }
      }, wrapper);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative z-0 w-full overflow-x-clip bg-[#090609]"
    >
      {/* SINGLE continuous sticky background photograph behind BOTH sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-0 -mb-[100svh] h-[100svh] w-full overflow-hidden bg-[#090609]"
      >
        <div
          data-shared-macro-bg=""
          style={{
            backgroundImage: "url('/images/iso-edit/edit-crimson-macro.jpg')",
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
          }}
          className="h-full w-full bg-[position:50%_46%] will-change-transform sm:bg-[position:50%_44%] lg:bg-[position:52%_46%]"
        />

        {/* Primary dark black + deep burgundy vignette preserving lip texture while securing contrast */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(74,7,29,0.34)_0%,rgba(9,6,9,0.72)_60%,rgba(9,6,9,0.94)_100%)]" />

        {/* Vertical cinematic edge fades for seamless transitions from Hero and into Signature Campaign */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,6,9,0.92)_0%,rgba(9,6,9,0.44)_15%,rgba(74,7,29,0.22)_50%,rgba(9,6,9,0.52)_85%,rgba(9,6,9,0.94)_100%)]" />

        {/* Scroll-synced deepening veil as Ingredients comes into focus */}
        <div
          data-shared-macro-depth=""
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,6,9,0.68)_0%,rgba(74,7,29,0.42)_50%,rgba(9,6,9,0.8)_100%)] opacity-0 will-change-opacity"
        />
      </div>

      {/* Sections layered seamlessly over the ONE shared background */}
      <div className="relative z-10 w-full">
        <ISODifference />
        <Ingredients />
      </div>
    </div>
  );
}
