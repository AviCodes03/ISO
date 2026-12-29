import { useLayoutEffect, useRef } from 'react';
import { ISO_MOTION, gsap, ScrollTrigger } from '@/animations/gsapConfig';
import { HERO_LIPSTICK_METRICS, HeroLipstickLayers } from './HeroLipstickLayers';

export type LipstickJourneyStage =
  | 'hero'
  | 'philosophy'
  | 'formula'
  | 'collection-ready';

/**
 * Normalized scroll progress thresholds (0.00 -> 1.00 across #main-content)
 * exported so the upcoming Collection section can continue seamlessly from Stage D.
 */
export const LIPSTICK_STAGES = {
  heroExitEnd: 0.2,
  philosophyEnd: 0.5,
  formulaOpenEnd: 0.88,
  collectionReady: 1.0,
} as const;

function resolveStage(progress: number): LipstickJourneyStage {
  if (progress < LIPSTICK_STAGES.heroExitEnd) return 'hero';
  if (progress < LIPSTICK_STAGES.philosophyEnd) return 'philosophy';
  if (progress < LIPSTICK_STAGES.formulaOpenEnd) return 'formula';
  return 'collection-ready';
}

/**
 * Single persistent scroll-driven Hero lipstick journey:
 *   Stage A — Hero Transition:     Lifts out of the model's application pose (open, angled)
 *                                  and transitions into the next section as the cap seats closed.
 *   Stage B — Brand Philosophy:    Glides downward through the warm ivory editorial gutter.
 *   Stage C — Product Features:    Mechanically separates the cap and progressively extends
 *                                  the velvet-satin burgundy bullet in direct sync with scroll.
 *   Stage D — Collection Ready:    Settles fully opened at a prominent presentation scale,
 *                                  ready to hand off to the upcoming Collection & shade selector.
 */
export function PersistentLipstick() {
  const trackRef = useRef<HTMLDivElement>(null);
  const actorRef = useRef<HTMLDivElement>(null);
  const bulletRef = useRef<HTMLImageElement>(null);
  const capRef = useRef<HTMLImageElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const actor = actorRef.current;
    const bullet = bulletRef.current;
    const cap = capRef.current;
    const shadow = shadowRef.current;
    const main = document.getElementById('main-content');

    if (!track || !actor || !bullet || !cap || !shadow || !main) {
      return;
    }

    const mm = gsap.matchMedia();

    const buildJourney = (config: {
      // Stage A — Hero hand/application exit
      heroX: () => number;
      heroY: () => number;
      heroRot: number;
      heroScale: number;
      // Stage B — Brand Philosophy descent
      philEntryX: () => number;
      philEntryY: () => number;
      philEndX: () => number;
      philEndY: () => number;
      philRot: number;
      philScale: number;
      // Stage C — Product Features mechanical reveal
      formulaX: () => number;
      formulaY: () => number;
      formulaScale: number;
      // Stage D — Collection-ready presentation state
      finalX: () => number;
      finalY: () => number;
      finalScale: number;
      parkCapBeside: boolean;
      peakOpacity: number;
    }) => {
      // Start matching the Hero application state: open, angled, hidden at scrollY = 0
      // so the pristine Hero campaign photograph remains completely unobstructed on load.
      gsap.set(actor, {
        xPercent: -50,
        yPercent: -50,
        x: config.heroX,
        y: config.heroY,
        rotation: config.heroRot,
        scale: config.heroScale,
        opacity: 0,
        force3D: true,
      });
      gsap.set(bullet, {
        yPercent: 0, // Open — matching Hero photograph
        force3D: true,
      });
      gsap.set(cap, {
        xPercent: 0,
        yPercent: HERO_LIPSTICK_METRICS.capLiftClearYPercent,
        rotation: -6,
        opacity: 0,
        force3D: true,
      });
      gsap.set(shadow, {
        opacity: 0.4,
        scaleX: 0.9,
      });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: main,
          start: 'top top',
          end: 'bottom bottom',
          scrub: ISO_MOTION.scrub.smooth,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            actor.dataset.journeyStage = resolveStage(self.progress);
          },
        },
      });

      /* ------------------------------------------------------------------ */
      /*  STAGE A (0.00 -> 0.20): Separate from Hero & fall into next section */
      /* ------------------------------------------------------------------ */
      // Fade in cleanly right as the user begins scrolling off the Hero scene
      tl.to(
        actor,
        {
          opacity: config.peakOpacity,
          duration: 0.06,
          ease: 'power1.out',
        },
        0.02,
      )
        // Drift out of the Hero application angle toward the calm editorial spine
        .to(
          actor,
          {
            x: config.philEntryX,
            y: config.philEntryY,
            rotation: -5,
            scale: config.philScale,
            duration: 0.16,
            ease: 'power2.inOut',
          },
          0.04,
        )
        // Seat the matching burgundy cap down smoothly onto the gold collar
        .to(
          cap,
          {
            opacity: 1,
            duration: 0.05,
            ease: 'power1.out',
          },
          0.09,
        )
        .to(
          cap,
          {
            xPercent: 0,
            yPercent: 0,
            rotation: 0,
            duration: 0.1,
            ease: 'power2.inOut',
          },
          0.1,
        )
        // Tuck the bullet cleanly inside as the cap clicks flush onto the collar
        .to(
          bullet,
          {
            yPercent: HERO_LIPSTICK_METRICS.bulletRetractYPercent,
            duration: 0.08,
            ease: 'power2.in',
          },
          0.1,
        )

        /* ------------------------------------------------------------------ */
        /*  STAGE B (0.20 -> 0.50): Glide closed through Brand Philosophy     */
        /* ------------------------------------------------------------------ */
        .to(
          actor,
          {
            x: config.philEndX,
            y: config.philEndY,
            rotation: config.philRot,
            scale: config.philScale,
            duration: 0.3,
            ease: 'none',
          },
          0.2,
        )
        .to(
          shadow,
          {
            opacity: 0.65,
            scaleX: 1,
            duration: 0.3,
          },
          0.2,
        )

        /* ------------------------------------------------------------------ */
        /*  STAGE C (0.50 -> 0.88): Product Features mechanical opening       */
        /* ------------------------------------------------------------------ */
        // Center and steady the lipstick upright inside the deep burgundy gutter
        .to(
          actor,
          {
            x: config.formulaX,
            y: config.formulaY,
            rotation: 0,
            scale: config.formulaScale,
            duration: 0.38,
            ease: 'power2.inOut',
          },
          0.5,
        )
        // Phase C1 (0.52 -> 0.68): Cap glides straight vertically up off the gold collar
        .to(
          cap,
          {
            yPercent: HERO_LIPSTICK_METRICS.capLiftClearYPercent,
            xPercent: 0,
            rotation: 0,
            duration: 0.16,
            ease: 'power2.inOut',
          },
          0.52,
        )
        // Phase C2 (0.60 -> 0.84): Velvet-satin burgundy bullet extends smoothly upward
        .to(
          bullet,
          {
            yPercent: 0,
            duration: 0.24,
            ease: 'power2.out',
          },
          0.6,
        );

      // Phase C3 (0.68 -> 0.88): Cap parks cleanly beside base (desktop XL)
      // or lifts away softly so tight tablet/mobile edges stay unobstructed.
      if (config.parkCapBeside) {
        tl.to(
          cap,
          {
            xPercent: HERO_LIPSTICK_METRICS.capParkedXPercent,
            yPercent: HERO_LIPSTICK_METRICS.capParkedYPercent,
            rotation: 0,
            opacity: 0.96,
            duration: 0.2,
            ease: 'power2.inOut',
          },
          0.68,
        );
      } else {
        tl.to(
          cap,
          {
            yPercent: HERO_LIPSTICK_METRICS.capLiftClearYPercent - 18,
            opacity: 0,
            duration: 0.16,
            ease: 'power2.in',
          },
          0.68,
        );
      }

      /* ------------------------------------------------------------------ */
      /*  STAGE D (0.88 -> 1.00): Fully opened, poised for Collection       */
      /* ------------------------------------------------------------------ */
      tl.to(
        actor,
        {
          x: config.finalX,
          y: config.finalY,
          rotation: 0,
          scale: config.finalScale,
          duration: 0.12,
          ease: 'power2.out',
        },
        0.88,
      ).to(
        shadow,
        {
          opacity: 0.85,
          scaleX: config.parkCapBeside ? 1.55 : 1.15,
          duration: 0.12,
        },
        0.88,
      );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    };

    // Desktop XL (1280px+): Emerges from Hero application pose (~61vw, 41vh, -24°),
    // descends through Brand Philosophy open center gutter (cx), opens mechanically in
    // Product Features gutter (cx - 56), and parks cap cleanly beside base ready for Collection.
    mm.add('(min-width: 1280px) and (prefers-reduced-motion: no-preference)', () =>
      buildJourney({
        heroX: () => window.innerWidth * 0.61,
        heroY: () => window.innerHeight * 0.41,
        heroRot: -24,
        heroScale: 0.92,
        philEntryX: () => window.innerWidth * 0.5,
        philEntryY: () => window.innerHeight * 0.36,
        philEndX: () => window.innerWidth * 0.5,
        philEndY: () => window.innerHeight * 0.56,
        philRot: 2.5,
        philScale: 0.96,
        formulaX: () => window.innerWidth * 0.5 - 52,
        formulaY: () => window.innerHeight * 0.62,
        formulaScale: 0.94,
        finalX: () => window.innerWidth * 0.5 - 88,
        finalY: () => window.innerHeight * 0.6,
        finalScale: 0.96,
        parkCapBeside: true,
        peakOpacity: 1,
      }),
    );

    // Tablet & compact laptop (768px–1279px): Clean right-margin path; cap lifts cleanly off
    mm.add(
      '(min-width: 768px) and (max-width: 1279px) and (prefers-reduced-motion: no-preference)',
      () =>
        buildJourney({
          heroX: () => window.innerWidth * 0.72,
          heroY: () => window.innerHeight * 0.36,
          heroRot: -18,
          heroScale: 0.88,
          philEntryX: () => window.innerWidth - 46,
          philEntryY: () => window.innerHeight * 0.36,
          philEndX: () => window.innerWidth - 46,
          philEndY: () => window.innerHeight * 0.56,
          philRot: 2,
          philScale: 0.95,
          formulaX: () => window.innerWidth - 46,
          formulaY: () => window.innerHeight * 0.62,
          formulaScale: 1.0,
          finalX: () => window.innerWidth - 48,
          finalY: () => window.innerHeight * 0.6,
          finalScale: 1.06,
          parkCapBeside: false,
          peakOpacity: 0.92,
        }),
    );

    // Mobile (<768px): Slender right-edge rail preventing any collision or horizontal overflow
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () =>
      buildJourney({
        heroX: () => window.innerWidth * 0.74,
        heroY: () => window.innerHeight * 0.32,
        heroRot: -14,
        heroScale: 0.86,
        philEntryX: () => window.innerWidth - 28,
        philEntryY: () => window.innerHeight * 0.38,
        philEndX: () => window.innerWidth - 28,
        philEndY: () => window.innerHeight * 0.56,
        philRot: 1.5,
        philScale: 0.94,
        formulaX: () => window.innerWidth - 28,
        formulaY: () => window.innerHeight * 0.64,
        formulaScale: 1.0,
        finalX: () => window.innerWidth - 30,
        finalY: () => window.innerHeight * 0.62,
        finalScale: 1.08,
        parkCapBeside: false,
        peakOpacity: 0.82,
      }),
    );

    // Reduced motion: keep hidden & static (no scroll-scrubbed movement)
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(actor, { opacity: 0, clearProps: 'transform' });
      actor.dataset.journeyStage = 'reduced-motion';
    });

    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleRefresh, { once: true });

    return () => {
      window.removeEventListener('load', handleRefresh);
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <div
        ref={actorRef}
        data-persistent-lipstick="true"
        data-journey-stage="hero"
        className="absolute top-0 left-0 w-[38px] will-change-transform md:w-[56px] xl:w-[74px]"
      >
        <HeroLipstickLayers
          layerRefs={{
            bulletRef,
            capRef,
            shadowRef,
          }}
        />
      </div>
    </div>
  );
}
