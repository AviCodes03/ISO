import { useEffect, useRef } from 'react';
import { gsap } from '@/animations/gsapConfig';

const DEFINING_PILLARS = [
  {
    index: '01',
    title: 'INDIVIDUALITY',
    line: 'Every shade tells a different story.',
  },
  {
    index: '02',
    title: 'EXPRESSION',
    line: 'Beauty without boundaries.',
  },
  {
    index: '03',
    title: 'CRAFT',
    line: 'Attention to every detail.',
  },
] as const;

const PHILOSOPHY_PARAGRAPHS = [
  'ISO was imagined around a simple belief: beauty should be an expression of individuality.',
  'We celebrate colour, creativity and the confidence to make every shade your own.',
  'Every shade tells a story. Every expression is personal. And every colour has a voice.',
] as const;

/**
 * /our-story — Concise luxury fashion-house brand identity page.
 *   01. The House of ISO (Warm Blush hero, oversized ISO watermark, central portrait)
 *   02. Our Philosophy (spacious Warm Ivory manifesto)
 *   03. What Defines ISO (three-column editorial Deep Burgundy band)
 *   04. Closing Signature (ISO — Colour That Speaks.)
 */
export function OurStoryPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) {
      return;
    }

    document.title = 'Our Story — ISO';

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Staged Creative Hero Sequence: Giant ISO -> Model Cutout -> Asymmetric Copy
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        heroTl
          .from(
            '[data-story-watermark]',
            { opacity: 0, y: 64, duration: 1.3, ease: 'power3.out', clearProps: 'transform,opacity' },
            0.05,
          )
          .from(
            '[data-story-portrait]',
            { opacity: 0, scale: 1.05, y: 24, duration: 1.25, ease: 'power2.out', clearProps: 'transform,opacity' },
            0.38,
          )
          .from(
            '[data-story-hero-text]',
            { opacity: 0, y: 18, duration: 0.9, stagger: 0.14, clearProps: 'transform,opacity' },
            0.82,
          )
          .from(
            '[data-story-scroll]',
            { opacity: 0, y: 8, duration: 0.75, clearProps: 'transform,opacity' },
            1.28,
          );

        // 2. Subtle counter-parallax across giant letters & transparent portrait
        const heroSection = root.querySelector<HTMLElement>('[data-story-hero]');
        if (heroSection) {
          gsap.to('[data-story-watermark]', {
            yPercent: -11,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.65,
            },
          });

          gsap.to('[data-story-portrait-wrap]', {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.55,
            },
          });
        }

        // 3. Restrained scroll reveals for Philosophy, Pillars, and Signature
        gsap.utils.toArray<HTMLElement>('[data-story-reveal]').forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 22,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
      document.title = 'ISO — Colour That Speaks.';
    };
  }, []);

  return (
    <main ref={pageRef} id="main-content" className="relative w-full overflow-x-clip bg-[#F4EEE7] text-[#292521]">
      {/* SECTION 01 — THE HOUSE OF ISO (Creative Layered Typographic Hero) */}
      <section
        id="our-story"
        data-story-hero=""
        aria-labelledby="our-story-page-heading"
        className="relative flex h-[108svh] min-h-[680px] w-full flex-col justify-between overflow-hidden bg-[#EAD0CB] pt-16 text-[#35121F] sm:pt-[4.5rem]"
      >
        {/* Subtle tonal blush-ivory depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(244,238,231,0.62)_0%,rgba(234,208,203,0)_56%),radial-gradient(ellipse_at_8%_88%,rgba(214,164,160,0.48)_0%,rgba(234,208,203,0)_52%),radial-gradient(ellipse_at_94%_14%,rgba(124,53,74,0.12)_0%,rgba(234,208,203,0)_48%)]"
        />

        {/* LAYER 1: Oversized translucent ISO carefully centred behind the model */}
        <span
          data-story-watermark=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center font-display text-[clamp(16rem,56vw,52rem)] font-light leading-[0.74] tracking-[0.06em] whitespace-nowrap text-[#C48B8E]/[0.32] select-none will-change-transform"
        >
          ISO
        </span>

        {/* Prominent Centred Editorial Brand Title Above the Model's Head */}
        <div
          data-story-hero-text=""
          className="relative z-20 mx-auto flex shrink-0 flex-col items-center px-6 pt-2 pb-3 text-center sm:pt-3 sm:pb-4"
        >
          <div className="flex items-center gap-4 sm:gap-6">
            <span aria-hidden="true" className="hidden h-px w-10 bg-[#C5A46D]/75 sm:block" />
            <h1
              id="our-story-page-heading"
              className="font-display text-[clamp(1.75rem,3.6vw,3.15rem)] font-normal leading-none tracking-[0.2em] text-[#35121F] uppercase sm:tracking-[0.24em]"
            >
              The House of<span className="sr-only"> ISO</span>
            </h1>
            <span aria-hidden="true" className="hidden h-px w-10 bg-[#C5A46D]/75 sm:block" />
          </div>
        </div>

        {/* LAYER 2: Larger Transparent Model Cutout (guaranteed clear below heading) */}
        <div
          data-story-portrait-wrap=""
          className="pointer-events-none relative z-10 flex min-h-0 w-full flex-1 items-end justify-center will-change-transform"
        >
          <img
            data-story-portrait=""
            src="/images/iso-our-story-cutout.png"
            alt="Editorial portrait cutout of an adult female model in diagonal sunlight wearing deep matte burgundy lipstick and gold jewellery"
            loading="eager"
            decoding="async"
            draggable={false}
            className="h-full max-h-[960px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_26px_60px_rgba(53,18,31,0.22)] select-none will-change-transform"
          />
        </div>

        {/* LAYER 3: Balanced Left & Right Supporting Editorial Typography */}
        <div className="pointer-events-none absolute inset-0 z-20 mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14">
          {/* Left Asymmetric Statement */}
          <p
            data-story-hero-text=""
            className="absolute bottom-16 left-6 flex flex-col text-left font-display text-[clamp(1.75rem,3.5vw,3.35rem)] font-light leading-[0.98] tracking-[0.04em] text-[#35121F] uppercase sm:bottom-20 sm:left-10 lg:bottom-[20%] lg:left-14"
          >
            <span>Beauty Is</span>
            <span className="pl-5 italic text-[#7C354A] sm:pl-10 lg:pl-14">
              An Expression.
            </span>
          </p>

          {/* Right Poetic Counterweight (Desktop & Tablet) */}
          <div
            data-story-hero-text=""
            className="absolute right-6 top-[46%] hidden max-w-[14rem] flex-col items-end text-right md:flex lg:right-14 lg:top-[50%]"
          >
            <span aria-hidden="true" className="mb-3 h-px w-10 bg-[#C5A46D]" />
            <p className="font-display text-2xl font-light italic leading-[1.25] text-[#35121F] lg:text-[1.75rem]">
              Colour is its language.
            </p>
          </div>

          {/* Mobile Supporting Line tucked cleanly beneath statement */}
          <p
            data-story-hero-text=""
            className="absolute bottom-7 left-6 font-display text-lg font-light italic text-[#7C354A] sm:bottom-10 sm:left-10 md:hidden"
          >
            Colour is its language.
          </p>
        </div>

        {/* Minimal vertical scroll cue at bottom-right */}
        <div
          data-story-scroll=""
          aria-hidden="true"
          className="pointer-events-none absolute right-6 bottom-7 z-20 flex justify-center sm:right-10 lg:right-14"
        >
          <span className="h-11 w-px bg-[linear-gradient(180deg,rgba(53,18,31,0.58)_0%,rgba(53,18,31,0)_100%)]" />
        </div>
      </section>

      {/* SECTION 02 — OUR PHILOSOPHY (Warm Ivory #F4EEE7) */}
      <section
        aria-labelledby="philosophy-heading"
        className="w-full bg-[#F4EEE7] py-28 text-[#292521] sm:py-36 lg:py-40"
      >
        <div
          data-story-reveal=""
          className="mx-auto flex w-full max-w-[920px] flex-col items-center px-6 text-center sm:px-10"
        >
          <div className="mb-6 flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-8 bg-[#C5A46D]" />
            <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#7C354A] uppercase">
              Our Philosophy
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-[#C5A46D]" />
          </div>

          <h2
            id="philosophy-heading"
            className="font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-light leading-[1.03] tracking-[0.06em] text-[#35121F] uppercase"
          >
            Colour That Speaks.
          </h2>

          <div className="mt-10 flex max-w-[38rem] flex-col gap-5 font-sans text-[0.9375rem] font-light leading-[1.9] text-[#292521]/80 sm:text-base">
            {PHILOSOPHY_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03 — WHAT DEFINES ISO (Deep Burgundy #35121F) */}
      <section
        aria-labelledby="defines-iso-heading"
        className="relative w-full bg-[#35121F] py-24 text-[#F4EEE7] sm:py-28 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#C5A46D]/30"
        />

        <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <div data-story-reveal="" className="mb-14 flex items-center gap-4 lg:mb-16">
            <span aria-hidden="true" className="h-px w-8 bg-[#C5A46D]" />
            <h2
              id="defines-iso-heading"
              className="font-sans text-[0.6875rem] font-medium tracking-[0.34em] text-[#C5A46D] uppercase"
            >
              What Defines ISO
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#F4EEE7]/14 md:grid-cols-3 md:divide-x md:divide-y-0">
            {DEFINING_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.index}
                data-story-reveal=""
                className={`flex flex-col py-9 md:py-2 ${
                  idx === 0
                    ? 'md:pr-10'
                    : idx === 1
                      ? 'md:px-10'
                      : 'md:pl-10'
                }`}
              >
                <span className="font-display text-4xl font-light italic leading-none text-[#C5A46D] sm:text-5xl">
                  {pillar.index}
                </span>
                <h3 className="mt-5 font-sans text-[0.75rem] font-medium tracking-[0.3em] text-[#F4EEE7] uppercase">
                  {pillar.title}
                </h3>
                <p className="mt-3 font-display text-2xl font-light italic leading-[1.35] text-[#D6A4A0]">
                  {pillar.line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING — Minimal Brand Signature (Warm Ivory #F4EEE7) */}
      <section
        aria-label="ISO brand signature"
        className="w-full bg-[#F4EEE7] py-24 text-center text-[#35121F] sm:py-28 lg:py-32"
      >
        <div
          data-story-reveal=""
          className="mx-auto flex flex-col items-center px-6"
        >
          <span className="font-display text-[clamp(3.6rem,8vw,6.25rem)] font-light leading-none tracking-[0.26em] text-[#35121F]">
            ISO
          </span>
          <span aria-hidden="true" className="my-5 h-px w-10 bg-[#C5A46D]" />
          <p className="font-sans text-[0.6875rem] font-normal tracking-[0.36em] text-[#7C354A] uppercase">
            Colour That Speaks.
          </p>
        </div>
      </section>
    </main>
  );
}
