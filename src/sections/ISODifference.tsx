import { useLayoutEffect, useRef } from 'react';
import { gsap } from '@/animations/gsapConfig';
import { ISO_DIFFERENCE } from '@/data/difference';
import {
  HERO_LIPSTICK_METRICS,
  HeroLipstickLayers,
} from '@/components/HeroLipstickLayers';

/**
 * THE ISO DIFFERENCE — Energetic, scroll-driven 3D commercial product choreography.
 *
 * Unlike a stationary rotating display, the signature ISO lipstick dynamically
 * zooms, flies diagonally, zigzags across 3D depth (x, y, z, rotation, rotateX,
 * rotateY, scale), sheds its cap mid-flight, extends its velvet-satin bullet, and
 * sweeps cleanly into an upright, fully open centrepiece as features 01–04 reveal.
 *
 * Scrubbed at 0.4 via one coordinated GSAP ScrollTrigger timeline so scrolling
 * physically drives every directional change — and reverses naturally upward.
 */
export function ISODifference() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const lipstickWrapRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const engraveRef = useRef<HTMLSpanElement>(null);
  const bulletRef = useRef<HTMLImageElement>(null);
  const capRef = useRef<HTMLImageElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const dialOuterRef = useRef<SVGSVGElement>(null);
  const dialRingRef = useRef<SVGCircleElement>(null);
  const featureRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Mobile refs (simplified diagonal zigzag above stacked vertical list)
  const mobileWrapRef = useRef<HTMLDivElement>(null);
  const mobileLipstickRef = useRef<HTMLDivElement>(null);
  const mobileBulletRef = useRef<HTMLImageElement>(null);
  const mobileCapRef = useRef<HTMLImageElement>(null);
  const mobileShadowRef = useRef<HTMLDivElement>(null);
  const mobileTrailRef = useRef<SVGPathElement>(null);
  const mobileFeatureRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [f1, f2, f3, f4] = ISO_DIFFERENCE.stages;
  const RING_R = 194;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_R;

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    /* -------------------------------------------------------------------- */
    /*  DESKTOP (≥ 1024px) — Full 3D Zigzag Commercial Trajectory           */
    /* -------------------------------------------------------------------- */
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const section = sectionRef.current;
      const stage = desktopStageRef.current;
      const lipstick = lipstickWrapRef.current;
      const trail = trailRef.current;
      const sheen = sheenRef.current;
      const engrave = engraveRef.current;
      const bullet = bulletRef.current;
      const cap = capRef.current;
      const shadow = shadowRef.current;
      const dialOuter = dialOuterRef.current;
      const dialRing = dialRingRef.current;

      if (
        !section ||
        !stage ||
        !lipstick ||
        !bullet ||
        !cap ||
        !shadow ||
        !dialOuter ||
        !dialRing
      ) {
        return;
      }

      const features = featureRefs.current;
      const lines = lineRefs.current;
      const dots = dotRefs.current;

      const trailLength = trail ? trail.getTotalLength() : 0;
      if (trail && trailLength > 0) {
        gsap.set(trail, {
          strokeDasharray: trailLength,
          strokeDashoffset: trailLength,
          opacity: 0.72,
        });
      }

      // Opening distant pose — lower-left, tilted sharply, small & closed
      gsap.set(lipstick, {
        x: -95,
        y: 78,
        z: -260,
        rotation: -30,
        rotateX: 20,
        rotateY: -24,
        scale: 0.48,
        opacity: 0.35,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
        force3D: true,
      });
      gsap.set(bullet, {
        yPercent: HERO_LIPSTICK_METRICS.bulletRetractYPercent,
        force3D: true,
      });
      gsap.set(cap, {
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        force3D: true,
      });
      gsap.set(shadow, { opacity: 0.35, scaleX: 0.85 });
      gsap.set(dialOuter, { rotation: 0, opacity: 0.3 });
      gsap.set(dialRing, {
        strokeDasharray: RING_CIRCUMFERENCE,
        strokeDashoffset: RING_CIRCUMFERENCE,
        opacity: 0.55,
      });
      if (sheen) gsap.set(sheen, { xPercent: -60, opacity: 0.15 });
      if (engrave) gsap.set(engrave, { opacity: 0.65 });

      features.forEach((el) => {
        if (el) gsap.set(el, { autoAlpha: 0, y: 18 });
      });
      lines.forEach((el) => {
        if (el) gsap.set(el, { scaleX: 0 });
      });
      dots.forEach((el) => {
        if (el) gsap.set(el, { scale: 0, opacity: 0 });
      });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=320%',
          pin: stage,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const revealFeature = (index: number, at: number) => {
        const dot = dots[index];
        const line = lines[index];
        const feature = features[index];
        if (dot) tl.to(dot, { scale: 1, opacity: 1, duration: 0.035, ease: 'power2.out' }, at);
        if (line) tl.to(line, { scaleX: 1, duration: 0.065, ease: 'power2.inOut' }, at + 0.01);
        if (feature) {
          tl.to(feature, { autoAlpha: 1, y: 0, duration: 0.085, ease: 'power2.out' }, at + 0.03);
        }
      };

      /* ------------------------------------------------------------------ */
      /*  OPENING (0.00 -> 0.14): Fast 3D zoom-in + controlled overshoot    */
      /* ------------------------------------------------------------------ */
      tl.to(
        lipstick,
        {
          x: 20,
          y: -14,
          z: 75,
          rotation: 8,
          rotateX: -8,
          rotateY: 12,
          scale: 1.12,
          opacity: 1,
          duration: 0.095,
          ease: 'power3.out',
        },
        0,
      )
        .to(
          lipstick,
          {
            x: 0,
            y: 0,
            z: 20,
            rotation: -4,
            rotateX: 4,
            rotateY: 0,
            scale: 0.98,
            duration: 0.045,
            ease: 'power2.inOut',
          },
          0.095,
        )
        .to(dialOuter, { opacity: 0.72, rotation: 18, duration: 0.14 }, 0);

      /* ------------------------------------------------------------------ */
      /*  MOVEMENT 01 (0.14 -> 0.32): Diagonal sweep -> UPPER-RIGHT         */
      /*  Feature 01 Rich Pigment reveals on the LEFT                       */
      /* ------------------------------------------------------------------ */
      tl.to(
        lipstick,
        {
          x: 118,
          y: -84,
          z: 48,
          rotation: 22,
          rotateX: -12,
          rotateY: 18,
          scale: 1.06,
          duration: 0.14,
          ease: 'power2.inOut',
        },
        0.14,
      )
        .to(
          lipstick,
          {
            x: 96,
            y: -62,
            z: 36,
            rotation: 14,
            rotateX: -6,
            rotateY: 10,
            scale: 1.02,
            duration: 0.04,
            ease: 'power1.out',
          },
          0.28,
        )
        .to(dialRing, { strokeDashoffset: RING_CIRCUMFERENCE * 0.74, duration: 0.18 }, 0.14)
        .to(dialOuter, { rotation: 40, duration: 0.18 }, 0.14);
      if (trail && trailLength > 0) {
        tl.to(trail, { strokeDashoffset: trailLength * 0.72, duration: 0.18 }, 0.14);
      }
      if (sheen) tl.to(sheen, { xPercent: 55, opacity: 0.45, duration: 0.18 }, 0.14);
      revealFeature(0, 0.18);

      /* ------------------------------------------------------------------ */
      /*  MOVEMENT 02 (0.32 -> 0.54): Diagonal slash -> LOWER-LEFT          */
      /*  Cap begins separating mid-flight | Feature 02 reveals on RIGHT    */
      /* ------------------------------------------------------------------ */
      tl.to(
        lipstick,
        {
          x: -116,
          y: 82,
          z: -32,
          rotation: -26,
          rotateX: 14,
          rotateY: -18,
          scale: 0.95,
          duration: 0.22,
          ease: 'power2.inOut',
        },
        0.32,
      )
        .to(
          cap,
          {
            yPercent: -68,
            xPercent: 8,
            rotation: -9,
            duration: 0.2,
            ease: 'power2.inOut',
          },
          0.35,
        )
        .to(dialRing, { strokeDashoffset: RING_CIRCUMFERENCE * 0.48, duration: 0.22 }, 0.32)
        .to(dialOuter, { rotation: 76, duration: 0.22 }, 0.32);
      if (trail && trailLength > 0) {
        tl.to(trail, { strokeDashoffset: trailLength * 0.46, duration: 0.22 }, 0.32);
      }
      if (sheen) tl.to(sheen, { xPercent: -55, opacity: 0.38, duration: 0.22 }, 0.32);
      revealFeature(1, 0.38);

      /* ------------------------------------------------------------------ */
      /*  MOVEMENT 03 (0.54 -> 0.78): Sharp whip UPPER-LEFT -> sweep RIGHT  */
      /*  Bullet extends progressively | Feature 03 reveals on LEFT         */
      /* ------------------------------------------------------------------ */
      tl.to(
        lipstick,
        {
          x: -94,
          y: -90,
          z: 58,
          rotation: -14,
          rotateX: -14,
          rotateY: 14,
          scale: 1.07,
          duration: 0.11,
          ease: 'power2.inOut',
        },
        0.54,
      )
        .to(
          lipstick,
          {
            x: 108,
            y: -24,
            z: 34,
            rotation: 18,
            rotateX: 8,
            rotateY: -12,
            scale: 1.04,
            duration: 0.13,
            ease: 'power2.inOut',
          },
          0.65,
        )
        .to(
          cap,
          {
            yPercent: HERO_LIPSTICK_METRICS.capLiftClearYPercent - 6,
            xPercent: 48,
            rotation: 12,
            duration: 0.14,
            ease: 'power2.inOut',
          },
          0.54,
        )
        .to(
          bullet,
          {
            yPercent: 18,
            duration: 0.22,
            ease: 'power1.inOut',
          },
          0.54,
        )
        .to(dialRing, { strokeDashoffset: RING_CIRCUMFERENCE * 0.22, duration: 0.24 }, 0.54)
        .to(dialOuter, { rotation: 112, duration: 0.24 }, 0.54);
      if (trail && trailLength > 0) {
        tl.to(trail, { strokeDashoffset: trailLength * 0.18, duration: 0.24 }, 0.54);
      }
      if (sheen) tl.to(sheen, { xPercent: 45, opacity: 0.44, duration: 0.24 }, 0.54);
      revealFeature(2, 0.58);

      /* ------------------------------------------------------------------ */
      /*  MOVEMENT 04 (0.78 -> 0.94): Final sweep -> UPRIGHT CENTRE HERO    */
      /*  Cap parks cleanly beside base | Bullet 100% | Feature 04 RIGHT    */
      /* ------------------------------------------------------------------ */
      tl.to(
        lipstick,
        {
          x: -24, // Optically centres open base + detached cap pair
          y: 0,
          z: 0,
          rotation: 0,
          rotateX: 0,
          rotateY: 0,
          scale: 1.06,
          duration: 0.16,
          ease: 'power3.out',
        },
        0.78,
      )
        .to(
          cap,
          {
            xPercent: HERO_LIPSTICK_METRICS.capParkedXPercent + 10,
            yPercent: HERO_LIPSTICK_METRICS.capParkedYPercent,
            rotation: 0,
            scale: 0.96,
            opacity: 0.98,
            duration: 0.16,
            ease: 'power3.out',
          },
          0.78,
        )
        .to(
          bullet,
          {
            yPercent: 0,
            duration: 0.14,
            ease: 'power2.out',
          },
          0.78,
        )
        .to(shadow, { opacity: 0.85, scaleX: 1.55, duration: 0.16 }, 0.78)
        .to(dialRing, { strokeDashoffset: 0, duration: 0.16 }, 0.78)
        .to(dialOuter, { rotation: 140, duration: 0.16 }, 0.78);
      if (trail && trailLength > 0) {
        tl.to(trail, { strokeDashoffset: 0, opacity: 0.28, duration: 0.16 }, 0.78);
      }
      if (sheen) tl.to(sheen, { xPercent: 0, opacity: 0.18, duration: 0.16 }, 0.78);
      if (engrave) tl.to(engrave, { opacity: 0.76, duration: 0.16 }, 0.78);
      revealFeature(3, 0.8);

      /* Calm final resting hold (0.94 -> 1.00) */
      tl.to({}, { duration: 0.06 }, 0.94);

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    /* -------------------------------------------------------------------- */
    /*  MOBILE & TABLET (< 1024px) — Energetic Simplified Diagonal Sweep    */
    /* -------------------------------------------------------------------- */
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      const wrap = mobileWrapRef.current;
      const lip = mobileLipstickRef.current;
      const bullet = mobileBulletRef.current;
      const cap = mobileCapRef.current;
      const shadow = mobileShadowRef.current;
      const trail = mobileTrailRef.current;

      if (!wrap || !lip || !bullet || !cap || !shadow) {
        return;
      }

      const trailLen = trail ? trail.getTotalLength() : 0;
      if (trail && trailLen > 0) {
        gsap.set(trail, {
          strokeDasharray: trailLen,
          strokeDashoffset: trailLen,
        });
      }

      gsap.set(lip, {
        x: -44,
        y: 36,
        z: -120,
        rotation: -22,
        rotateX: 12,
        rotateY: -16,
        scale: 0.68,
        transformPerspective: 900,
        force3D: true,
      });
      gsap.set(bullet, { yPercent: HERO_LIPSTICK_METRICS.bulletRetractYPercent });
      gsap.set(cap, { xPercent: 0, yPercent: 0, rotation: 0, opacity: 1 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: wrap,
          start: 'top 78%',
          end: 'bottom 42%',
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        lip,
        {
          x: 56,
          y: -40,
          z: 36,
          rotation: 18,
          rotateX: -10,
          rotateY: 14,
          scale: 1.02,
          duration: 0.25,
          ease: 'power2.out',
        },
        0,
      )
        .to(
          lip,
          {
            x: -54,
            y: 38,
            z: -20,
            rotation: -20,
            rotateX: 10,
            rotateY: -12,
            scale: 0.96,
            duration: 0.25,
            ease: 'power2.inOut',
          },
          0.25,
        )
        .to(
          cap,
          {
            yPercent: HERO_LIPSTICK_METRICS.capLiftClearYPercent,
            xPercent: 18,
            rotation: -8,
            duration: 0.28,
            ease: 'power2.inOut',
          },
          0.26,
        )
        .to(
          lip,
          {
            x: 42,
            y: -26,
            z: 24,
            rotation: 12,
            rotateX: -6,
            rotateY: 8,
            scale: 1.04,
            duration: 0.24,
            ease: 'power2.inOut',
          },
          0.5,
        )
        .to(bullet, { yPercent: 0, duration: 0.34, ease: 'power2.out' }, 0.44)
        .to(
          cap,
          {
            xPercent: HERO_LIPSTICK_METRICS.capParkedXPercent + 8,
            yPercent: HERO_LIPSTICK_METRICS.capParkedYPercent,
            rotation: 0,
            opacity: 0.95,
            duration: 0.26,
            ease: 'power3.out',
          },
          0.66,
        )
        .to(
          lip,
          {
            x: -22,
            y: 0,
            z: 0,
            rotation: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 1.02,
            duration: 0.26,
            ease: 'power3.out',
          },
          0.74,
        )
        .to(shadow, { scaleX: 1.5, opacity: 0.8, duration: 0.26 }, 0.7);
      if (trail && trailLen > 0) {
        tl.to(trail, { strokeDashoffset: 0, opacity: 0.32, duration: 1 }, 0);
      }

      const featureTweens = mobileFeatureRefs.current
        .filter((el): el is HTMLDivElement => el !== null)
        .map((el) =>
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                end: 'top 60%',
                scrub: 0.4,
              },
            },
          ),
        );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
        featureTweens.forEach((ft) => {
          ft.scrollTrigger?.kill();
          ft.kill();
        });
      };
    });

    /* -------------------------------------------------------------------- */
    /*  REDUCED MOTION — Clean static fully open presentation               */
    /* -------------------------------------------------------------------- */
    mm.add('(prefers-reduced-motion: reduce)', () => {
      if (bulletRef.current) gsap.set(bulletRef.current, { yPercent: 0 });
      if (capRef.current) {
        gsap.set(capRef.current, {
          xPercent: HERO_LIPSTICK_METRICS.capParkedXPercent + 10,
          yPercent: HERO_LIPSTICK_METRICS.capParkedYPercent,
          opacity: 0.96,
        });
      }
      if (lipstickWrapRef.current) {
        gsap.set(lipstickWrapRef.current, { x: -24, y: 0, opacity: 1, clearProps: 'rotate' });
      }
      featureRefs.current.forEach((el) => el && gsap.set(el, { autoAlpha: 1, y: 0 }));
      lineRefs.current.forEach((el) => el && gsap.set(el, { scaleX: 1 }));
      dotRefs.current.forEach((el) => el && gsap.set(el, { scale: 1, opacity: 1 }));

      if (mobileBulletRef.current) gsap.set(mobileBulletRef.current, { yPercent: 0 });
      if (mobileCapRef.current) {
        gsap.set(mobileCapRef.current, {
          xPercent: HERO_LIPSTICK_METRICS.capParkedXPercent + 8,
          yPercent: HERO_LIPSTICK_METRICS.capParkedYPercent,
          opacity: 0.95,
        });
      }
      mobileFeatureRefs.current.forEach((el) => el && gsap.set(el, { autoAlpha: 1, y: 0 }));
    });

    return () => {
      mm.revert();
    };
  }, [RING_CIRCUMFERENCE]);

  const renderDesktopFeature = (
    stage: (typeof ISO_DIFFERENCE.stages)[number],
    index: number,
    side: 'left' | 'right',
  ) => {
    const isLeft = side === 'left';
    return (
      <div
        className={`flex items-center gap-0 ${
          isLeft ? 'flex-row justify-end text-right' : 'flex-row-reverse justify-end text-left'
        }`}
      >
        <div
          ref={(el) => {
            featureRefs.current[index] = el;
          }}
          className={`flex max-w-[20.5rem] flex-col ${isLeft ? 'items-end pr-6' : 'items-start pl-6'}`}
        >
          <span className="font-display text-5xl font-light leading-none tracking-[0.06em] text-[#C6A46A] xl:text-6xl">
            {stage.index}
          </span>
          <h3 className="mt-2 font-display text-[1.85rem] font-light italic leading-[1.08] text-[#F8F1F2] [text-shadow:0_2px_18px_rgba(9,6,9,0.75)] xl:text-[2.15rem]">
            {stage.title}
          </h3>
          <span className="mt-1.5 font-sans text-[0.5625rem] font-medium tracking-[0.26em] text-[#C47D91] uppercase">
            {stage.subtitle}
          </span>
          <p className="mt-3 font-sans text-[0.8125rem] font-light leading-[1.72] text-[#F8F1F2]/82 [text-shadow:0_2px_12px_rgba(9,6,9,0.7)] xl:text-[0.875rem]">
            {stage.description}
          </p>
        </div>

        <div className="relative flex w-12 shrink-0 items-center xl:w-16" aria-hidden="true">
          <span
            ref={(el) => {
              lineRefs.current[index] = el;
            }}
            className={`h-px w-full bg-[#C6A46A]/85 ${isLeft ? 'origin-right' : 'origin-left'}`}
          />
          <span
            ref={(el) => {
              dotRefs.current[index] = el;
            }}
            className={`absolute h-1.5 w-1.5 rounded-full bg-[#C6A46A] shadow-[0_0_10px_rgba(198,164,106,0.65)] ${
              isLeft ? 'right-0' : 'left-0'
            }`}
          />
        </div>
      </div>
    );
  };

  const renderSignatureProduct = (
    bulletTarget: typeof bulletRef,
    capTarget: typeof capRef,
    shadowTarget: typeof shadowRef,
    isDesktopInstance: boolean,
  ) => (
    <div className="relative w-full">
      <HeroLipstickLayers
        layerRefs={{
          bulletRef: bulletTarget,
          capRef: capTarget,
          shadowRef: shadowTarget,
        }}
      />

      {/* Subtle engraved ISO casing wordmark */}
      <span
        ref={isDesktopInstance ? engraveRef : undefined}
        aria-hidden="true"
        className="pointer-events-none absolute top-[82%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 font-display text-[0.58rem] font-light tracking-[0.34em] text-iso-gold/75 uppercase select-none [text-shadow:0_1px_1px_rgba(10,3,6,0.85)] sm:text-[0.65rem] lg:text-[0.7rem]"
      >
        ISO
      </span>

      {/* Subtle metallic specular light sweep synchronized with directional sweeps */}
      {isDesktopInstance && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[4%] top-[29.5%] bottom-[0.5%] z-20 overflow-hidden"
        >
          <div
            ref={sheenRef}
            className="h-full w-[44%] bg-[linear-gradient(90deg,rgba(245,238,231,0)_0%,rgba(245,238,231,0.2)_48%,rgba(198,164,106,0.14)_58%,rgba(245,238,231,0)_100%)]"
          />
        </div>
      )}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="the-iso-difference"
      aria-labelledby="iso-difference-heading"
      className="relative w-full overflow-x-clip bg-transparent text-[#F8F1F2]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#C6A46A]/35"
      />

      {/* Subtle atmospheric rose-burgundy rim glow so the lacquered lipstick pops off the dark macro canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(196,125,145,0.16)_0%,rgba(74,7,29,0.18)_28%,rgba(9,6,9,0)_56%)]"
      />

      {/* ---------------- DESKTOP SYMMETRICAL PINNED STAGE (lg+) ---------------- */}
      <div
        ref={desktopStageRef}
        className="relative hidden min-h-svh w-full flex-col justify-between px-10 py-14 lg:flex xl:px-14"
      >
        <header className="relative z-10 mx-auto flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A]" />
            <span className="font-sans text-[0.625rem] font-medium tracking-[0.32em] text-[#C6A46A] uppercase">
              {ISO_DIFFERENCE.eyebrow}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A]" />
          </div>
          <h2
            id="iso-difference-heading"
            className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-light leading-[1.04] tracking-[-0.015em] text-[#F8F1F2] [text-shadow:0_4px_24px_rgba(9,6,9,0.75)]"
          >
            {ISO_DIFFERENCE.headingLead}{' '}
            <span className="italic font-light text-[#C47D91]">
              {ISO_DIFFERENCE.headingAccent}
            </span>
          </h2>
        </header>

        {/* 3-Column Symmetrical Stage: [01 / 03] — 3D Flight Stage — [02 / 04] */}
        <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] grid-cols-[1fr_minmax(380px,460px)_1fr] items-center gap-0">
          <div className="flex flex-col justify-between gap-20 py-4 xl:gap-28">
            {renderDesktopFeature(f1, 0, 'left')}
            {renderDesktopFeature(f3, 2, 'left')}
          </div>

          {/* Central 3D Flight Stage with Subtle Zigzag Champagne-Gold Light Trail */}
          <div
            style={{ perspective: '1100px' }}
            className="relative flex h-[460px] items-center justify-center xl:h-[520px]"
          >
            {/* Subtle decorative outer orbit */}
            <svg
              ref={dialOuterRef}
              viewBox="0 0 420 420"
              aria-hidden="true"
              className="pointer-events-none absolute h-[380px] w-[380px] xl:h-[430px] xl:w-[430px]"
            >
              <circle
                cx="210"
                cy="210"
                r="204"
                fill="none"
                stroke="rgba(198,164,106,0.28)"
                strokeWidth="0.75"
                strokeDasharray="3 11"
              />
            </svg>

            <svg
              viewBox="0 0 420 420"
              aria-hidden="true"
              className="pointer-events-none absolute h-[350px] w-[350px] -rotate-90 xl:h-[396px] xl:w-[396px]"
            >
              <circle
                ref={dialRingRef}
                cx="210"
                cy="210"
                r={RING_R}
                fill="none"
                stroke="rgba(198,164,106,0.58)"
                strokeWidth="0.9"
              />
            </svg>

            {/* Subtle zigzag champagne-gold flight trail matching the lipstick path */}
            <svg
              viewBox="-220 -240 440 480"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <path
                ref={trailRef}
                d="M -95 78 C -30 30, 60 -55, 118 -84 C 45 -20, -65 30, -116 82 C -125 -10, -118 -60, -94 -90 C -18 -75, 58 -52, 108 -24 C 55 -12, 10 -4, -24 0"
                fill="none"
                stroke="rgba(198,164,106,0.52)"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>

            {/* Flying Signature ISO Lipstick */}
            <div
              ref={lipstickWrapRef}
              className="relative z-10 w-[94px] drop-shadow-[0_20px_42px_rgba(9,6,9,0.78)] will-change-transform xl:w-[104px]"
            >
              {renderSignatureProduct(bulletRef, capRef, shadowRef, true)}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-20 py-4 xl:gap-28">
            {renderDesktopFeature(f2, 1, 'right')}
            {renderDesktopFeature(f4, 3, 'right')}
          </div>
        </div>

        <div className="relative z-10 mx-auto h-4" aria-hidden="true" />
      </div>

      {/* ---------------- MOBILE & TABLET VERTICAL SEQUENCE (< lg) ---------------- */}
      <div
        ref={mobileWrapRef}
        className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 py-24 sm:px-10 sm:py-28 lg:hidden"
      >
        <div className="mb-4 flex items-center gap-3.5">
          <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A]" />
          <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-[#C6A46A] uppercase">
            {ISO_DIFFERENCE.eyebrow}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A]" />
        </div>

        <h2 className="text-center font-display text-[clamp(2.35rem,7vw,3.35rem)] font-light leading-[1.04] text-[#F8F1F2] [text-shadow:0_4px_20px_rgba(9,6,9,0.75)]">
          {ISO_DIFFERENCE.headingLead}{' '}
          <span className="italic font-light text-[#C47D91]">
            {ISO_DIFFERENCE.headingAccent}
          </span>
        </h2>

        {/* Central Dynamic Flight Stage */}
        <div
          style={{ perspective: '900px' }}
          className="relative my-12 flex h-[340px] w-full max-w-[340px] items-center justify-center sm:my-14 sm:h-[380px] sm:max-w-[380px]"
        >
          <svg
            viewBox="-140 -150 280 300"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              ref={mobileTrailRef}
              d="M -44 36 C 5 8, 35 -25, 56 -40 C 12 -10, -24 16, -54 38 C -10 10, 20 -12, 42 -26 C 16 -14, -4 -6, -22 0"
              fill="none"
              stroke="rgba(198,164,106,0.58)"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>

          <div
            ref={mobileLipstickRef}
            className="relative z-10 w-[76px] drop-shadow-[0_18px_36px_rgba(9,6,9,0.78)] will-change-transform sm:w-[86px]"
          >
            {renderSignatureProduct(
              mobileBulletRef,
              mobileCapRef,
              mobileShadowRef,
              false,
            )}
          </div>
        </div>

        {/* Clean Vertical Feature Sequence */}
        <ol className="flex w-full flex-col border-t border-[#F8F1F2]/16">
          {ISO_DIFFERENCE.stages.map((stage, idx) => (
            <li key={stage.index} className="border-b border-[#F8F1F2]/16 py-7 sm:py-8">
              <div
                ref={(el) => {
                  mobileFeatureRefs.current[idx] = el;
                }}
                className="flex items-start gap-5 sm:gap-7"
              >
                <span className="w-12 shrink-0 font-display text-4xl font-light leading-none text-[#C6A46A] sm:text-5xl">
                  {stage.index}
                </span>
                <div className="flex flex-col">
                  <h3 className="font-display text-2xl font-light italic leading-tight text-[#F8F1F2] [text-shadow:0_2px_14px_rgba(9,6,9,0.7)] sm:text-[1.75rem]">
                    {stage.title}
                  </h3>
                  <span className="mt-1 font-sans text-[0.5625rem] font-medium tracking-[0.24em] text-[#C47D91] uppercase">
                    {stage.subtitle}
                  </span>
                  <p className="mt-2.5 font-sans text-[0.875rem] font-light leading-[1.74] text-[#F8F1F2]/80 [text-shadow:0_2px_12px_rgba(9,6,9,0.68)]">
                    {stage.description}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
