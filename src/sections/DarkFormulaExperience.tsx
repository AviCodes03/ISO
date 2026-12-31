import { useEffect, useRef } from 'react';
import { gsap } from '@/animations/gsapConfig';
import { ISODifference } from '@/sections/ISODifference';
import { Ingredients } from '@/sections/Ingredients';

/**
 * Coordinates the transition from the dramatic dark crimson-macro ISODifference
 * experience into the independent, brighter blush-and-lavender Formula studio.
 *
 * The sticky `edit-crimson-macro.jpg` background is strictly scoped to
 * ISODifference so ISODifference remains completely unchanged while Ingredients
 * opens cleanly into its own luminous editorial studio world.
 */
export function DarkFormulaExperience() {
  const macroWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = macroWrapperRef.current;
    if (!wrapper) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Gentle continuous breathing drift behind ISODifference only
        gsap.fromTo(
          '[data-shared-macro-bg]',
          { scale: 1.0, yPercent: -1.5 },
          {
            scale: 1.07,
            yPercent: 2.0,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        );
      }, wrapper);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      {/* Dramatic Dark Macro Wrapper — Strictly behind The ISO Difference */}
      <div
        ref={macroWrapperRef}
        className="relative z-0 w-full overflow-x-clip bg-[#090609]"
      >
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

          {/* Primary dark black + deep burgundy vignette preserving lip texture & contrast */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(74,7,29,0.34)_0%,rgba(9,6,9,0.72)_60%,rgba(9,6,9,0.94)_100%)]" />

          {/* Smooth vertical edge fades for seamless transitions from Hero and into Formula */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,6,9,0.92)_0%,rgba(9,6,9,0.44)_15%,rgba(74,7,29,0.22)_50%,rgba(9,6,9,0.58)_84%,rgba(9,6,9,0.96)_100%)]" />
        </div>

        <div className="relative z-10 w-full">
          <ISODifference />
        </div>
      </div>

      {/* Independent Blush, Dusty Rose & Muted Lavender Formula Studio */}
      <Ingredients />
    </>
  );
}
