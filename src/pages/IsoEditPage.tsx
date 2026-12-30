import { useEffect, useMemo, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import { gsap } from '@/animations/gsapConfig';
import { ISO_EDIT_ARCHIVE } from '@/data/isoEdit';
import {
  CampaignLightbox,
  type LightboxSlide,
} from '@/components/CampaignLightbox';

/**
 * /the-iso-edit — ISO's Luxury Editorial Campaign Archive.
 * Pure media and portrait storytelling experience:
 *   - No product prices, no Add to Bag buttons, no shopping cards, no product specs.
 *   - Preserves user-supplied model photographs verbatim alongside distinct fair-skinned,
 *     olive, East Asian, South Asian, and deep brown-skinned adult (21+) campaign portraits.
 */
export function IsoEditPage() {
  const pageRef = useRef<HTMLElement | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Build full-screen lightbox index covering every unique archive plate
  const { slides, indexLookup } = useMemo(() => {
    const collected: LightboxSlide[] = [];
    const lookup = new Map<string, number>();

    const register = (
      id: string,
      image: string,
      alt: string,
      eyebrow: string,
      title: string,
      caption: string,
    ) => {
      lookup.set(id, collected.length);
      collected.push({ id, image, alt, eyebrow, title, caption });
    };

    register(
      ISO_EDIT_ARCHIVE.about.plate.id,
      ISO_EDIT_ARCHIVE.about.plate.src,
      ISO_EDIT_ARCHIVE.about.plate.alt,
      ISO_EDIT_ARCHIVE.about.plate.label,
      ISO_EDIT_ARCHIVE.about.plate.title,
      ISO_EDIT_ARCHIVE.about.plate.caption,
    );
    register(
      ISO_EDIT_ARCHIVE.featured.id,
      ISO_EDIT_ARCHIVE.featured.src,
      ISO_EDIT_ARCHIVE.featured.alt,
      ISO_EDIT_ARCHIVE.featured.label,
      ISO_EDIT_ARCHIVE.featured.title,
      ISO_EDIT_ARCHIVE.featured.caption,
    );
    register(
      ISO_EDIT_ARCHIVE.diptych.left.id,
      ISO_EDIT_ARCHIVE.diptych.left.src,
      ISO_EDIT_ARCHIVE.diptych.left.alt,
      ISO_EDIT_ARCHIVE.diptych.left.label,
      ISO_EDIT_ARCHIVE.diptych.left.title,
      ISO_EDIT_ARCHIVE.diptych.left.caption,
    );
    register(
      ISO_EDIT_ARCHIVE.diptych.right.id,
      ISO_EDIT_ARCHIVE.diptych.right.src,
      ISO_EDIT_ARCHIVE.diptych.right.alt,
      ISO_EDIT_ARCHIVE.diptych.right.label,
      ISO_EDIT_ARCHIVE.diptych.right.title,
      ISO_EDIT_ARCHIVE.diptych.right.caption,
    );
    register(
      ISO_EDIT_ARCHIVE.widePoster.id,
      ISO_EDIT_ARCHIVE.widePoster.src,
      ISO_EDIT_ARCHIVE.widePoster.alt,
      ISO_EDIT_ARCHIVE.widePoster.label,
      ISO_EDIT_ARCHIVE.widePoster.title,
      ISO_EDIT_ARCHIVE.widePoster.caption,
    );
    for (const item of ISO_EDIT_ARCHIVE.triadArt.items) {
      register(item.id, item.src, item.alt, item.label, item.title, item.caption);
    }
    register(
      ISO_EDIT_ARCHIVE.beyondOrdinary.wide.id,
      ISO_EDIT_ARCHIVE.beyondOrdinary.wide.src,
      ISO_EDIT_ARCHIVE.beyondOrdinary.wide.alt,
      ISO_EDIT_ARCHIVE.beyondOrdinary.wide.label,
      ISO_EDIT_ARCHIVE.beyondOrdinary.wide.title,
      ISO_EDIT_ARCHIVE.beyondOrdinary.wide.caption,
    );
    register(
      ISO_EDIT_ARCHIVE.beyondOrdinary.tall.id,
      ISO_EDIT_ARCHIVE.beyondOrdinary.tall.src,
      ISO_EDIT_ARCHIVE.beyondOrdinary.tall.alt,
      ISO_EDIT_ARCHIVE.beyondOrdinary.tall.label,
      ISO_EDIT_ARCHIVE.beyondOrdinary.tall.title,
      ISO_EDIT_ARCHIVE.beyondOrdinary.tall.caption,
    );
    register(
      ISO_EDIT_ARCHIVE.quietStudies.left.id,
      ISO_EDIT_ARCHIVE.quietStudies.left.src,
      ISO_EDIT_ARCHIVE.quietStudies.left.alt,
      ISO_EDIT_ARCHIVE.quietStudies.left.label,
      ISO_EDIT_ARCHIVE.quietStudies.left.title,
      ISO_EDIT_ARCHIVE.quietStudies.left.caption,
    );
    register(
      ISO_EDIT_ARCHIVE.quietStudies.right.id,
      ISO_EDIT_ARCHIVE.quietStudies.right.src,
      ISO_EDIT_ARCHIVE.quietStudies.right.alt,
      ISO_EDIT_ARCHIVE.quietStudies.right.label,
      ISO_EDIT_ARCHIVE.quietStudies.right.title,
      ISO_EDIT_ARCHIVE.quietStudies.right.caption,
    );
    register(
      ISO_EDIT_ARCHIVE.macroApplication.id,
      ISO_EDIT_ARCHIVE.macroApplication.src,
      ISO_EDIT_ARCHIVE.macroApplication.alt,
      ISO_EDIT_ARCHIVE.macroApplication.label,
      ISO_EDIT_ARCHIVE.macroApplication.title,
      ISO_EDIT_ARCHIVE.macroApplication.caption,
    );
    for (const item of ISO_EDIT_ARCHIVE.silentPortraits.items) {
      register(item.id, item.src, item.alt, item.label, item.title, item.caption);
    }
    register(
      ISO_EDIT_ARCHIVE.closing.id,
      ISO_EDIT_ARCHIVE.closing.src,
      ISO_EDIT_ARCHIVE.closing.alt,
      ISO_EDIT_ARCHIVE.closing.label,
      ISO_EDIT_ARCHIVE.closing.heading,
      ISO_EDIT_ARCHIVE.closing.caption,
    );

    return { slides: collected, indexLookup: lookup };
  }, []);

  const openSlide = (id: string) => {
    const idx = indexLookup.get(id);
    if (idx !== undefined) {
      setLightboxIndex(idx);
    }
  };

  // GSAP ScrollTrigger subtle parallax + restrained reveals respecting reduced motion
  useEffect(() => {
    const root = pageRef.current;
    if (!root) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero opening film sequence — image scale settles over 2.8s with subtle depth drift
        gsap.fromTo(
          '[data-hero-image]',
          { scale: 1.1, yPercent: 1.5 },
          {
            scale: 1,
            yPercent: 0,
            duration: 2.8,
            ease: 'power2.out',
            force3D: true,
          },
        );

        // 2. Staged typography sequence: ISO PRESENTS -> THE ISO EDIT -> description -> scroll line
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTl
          .from('[data-hero-eyebrow]', {
            opacity: 0,
            y: 14,
            duration: 0.95,
            clearProps: 'transform,opacity',
          }, 0.25)
          .from('[data-hero-title]', {
            opacity: 0,
            yPercent: 105,
            duration: 1.25,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          }, 0.58)
          .from('[data-hero-desc]', {
            opacity: 0,
            y: 16,
            duration: 1.0,
            clearProps: 'transform,opacity',
          }, 1.22)
          .from('[data-hero-scroll]', {
            opacity: 0,
            y: 8,
            duration: 0.8,
            clearProps: 'transform,opacity',
          }, 1.55);

        // 3. Minimal scroll indicator travelling highlight loop
        gsap.fromTo(
          '[data-hero-scroll-pulse]',
          { yPercent: -110 },
          {
            yPercent: 280,
            duration: 2.2,
            repeat: -1,
            ease: 'power1.inOut',
          },
        );

        // 4. Dedicated Hero scroll-out parallax (wrapper separate from load scale to avoid conflicts)
        const heroSection = root.querySelector<HTMLElement>('[data-hero-section]');
        if (heroSection) {
          gsap.to('[data-hero-parallax-wrap]', {
            yPercent: 9,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });

          gsap.to(['[data-hero-content]', '[data-hero-scroll]'], {
            opacity: 0,
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: '65% top',
              scrub: 0.5,
            },
          });
        }

        gsap.utils.toArray<HTMLElement>('[data-archive-parallax]').forEach((img) => {
          const wrapper = img.parentElement;
          if (!wrapper) {
            return;
          }
          gsap.fromTo(
            img,
            { yPercent: -3, scale: 1.06 },
            {
              yPercent: 3,
              scale: 1.06,
              ease: 'none',
              scrollTrigger: {
                trigger: wrapper,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-archive-reveal]').forEach((el) => {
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

    return () => mm.revert();
  }, []);

  const renderPhoto = (
    id: string,
    src: string,
    alt: string,
    aspectClass: string,
    objectPosition = 'object-top',
    useParallax = true,
  ) => (
    <button
      type="button"
      onClick={() => openSlide(id)}
      aria-label={`Inspect full-screen photograph: ${alt}`}
      className={`group relative block w-full overflow-hidden bg-[#1A070F] text-left ${aspectClass}`}
    >
      <img
        src={src}
        alt={alt}
        data-archive-parallax={useParallax ? '' : undefined}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover will-change-transform ${objectPosition}`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center border border-iso-ivory/35 bg-[#19060D]/45 text-iso-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
      >
        <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
      </span>
    </button>
  );

  const renderCaption = (
    label: string,
    title: string,
    caption: string,
    dark = false,
  ) => (
    <figcaption
      className={`mt-4 border-t pt-3 ${
        dark ? 'border-iso-ivory/15' : 'border-iso-gold/30'
      }`}
    >
      <span
        className={`block font-sans text-[0.5625rem] font-medium tracking-[0.28em] uppercase ${
          dark ? 'text-iso-gold' : 'text-iso-wine'
        }`}
      >
        {label}
      </span>
      <span
        className={`mt-1 block font-display text-2xl font-light italic ${
          dark ? 'text-iso-ivory' : 'text-iso-burgundy'
        }`}
      >
        {title}
      </span>
      <span
        className={`mt-0.5 block font-sans text-xs font-light ${
          dark ? 'text-iso-ivory/62' : 'text-iso-burgundy/65'
        }`}
      >
        {caption}
      </span>
    </figcaption>
  );

  const renderBandHeading = (label: string, heading: string, dark = false) => (
    <div data-archive-reveal className="mb-12 flex flex-col items-start lg:mb-14">
      <div className="mb-3 flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
        <span
          className={`font-sans text-[0.625rem] font-medium tracking-[0.3em] uppercase ${
            dark ? 'text-iso-gold' : 'text-iso-wine'
          }`}
        >
          {label}
        </span>
      </div>
      <h2
        className={`font-display text-[clamp(2.2rem,4.4vw,3.75rem)] font-light leading-[1.04] tracking-[0.01em] ${
          dark ? 'text-iso-ivory' : 'text-iso-burgundy'
        }`}
      >
        {heading}
      </h2>
    </div>
  );

  const { about, featured, diptych, widePoster, triadArt, beyondOrdinary, quietStudies, macroApplication, silentPortraits, closing } =
    ISO_EDIT_ARCHIVE;

  return (
    <main
      ref={pageRef}
      id="main-content"
      className="relative w-full overflow-x-clip bg-iso-burgundy text-iso-ivory"
    >
      {/* 1. FULL-SCREEN EDITORIAL HERO */}
      <section
        data-hero-section=""
        aria-label="The ISO Edit campaign archive hero"
        className="relative flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-[#18060C]"
      >
        <div
          data-hero-parallax-wrap=""
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <img
            src={ISO_EDIT_ARCHIVE.hero.image}
            alt={ISO_EDIT_ARCHIVE.hero.alt}
            data-hero-image=""
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center will-change-transform"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(16,4,9,0.62)_0%,rgba(16,4,9,0.34)_54%,rgba(16,4,9,0.5)_100%)]"
        />

        <div
          data-hero-content=""
          className="relative z-10 flex flex-col items-center px-6 text-center will-change-transform"
        >
          <span
            data-hero-eyebrow=""
            className="font-sans text-[0.6875rem] font-normal tracking-[0.42em] text-iso-ivory/82 uppercase"
          >
            {ISO_EDIT_ARCHIVE.hero.eyebrow}
          </span>

          <div className="mt-4 overflow-hidden">
            <h1
              data-hero-title=""
              style={{ textShadow: '0 4px 28px rgba(10, 2, 6, 0.55)' }}
              className="font-display text-[clamp(3.2rem,10.5vw,9.5rem)] font-light leading-[0.94] tracking-[0.14em] text-iso-ivory/90 uppercase will-change-transform"
            >
              {ISO_EDIT_ARCHIVE.hero.title}
            </h1>
          </div>

          <p
            data-hero-desc=""
            className="mt-7 max-w-[30rem] font-display text-lg font-light italic tracking-[0.02em] text-iso-ivory/80 sm:text-2xl"
          >
            {ISO_EDIT_ARCHIVE.hero.statement}
          </p>
        </div>

        {/* Minimal animated vertical scroll line indicator */}
        <div
          data-hero-scroll=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex justify-center will-change-transform"
        >
          <span className="relative block h-12 w-px overflow-hidden bg-iso-ivory/22">
            <span
              data-hero-scroll-pulse=""
              className="absolute inset-x-0 top-0 block h-5 w-full bg-[linear-gradient(180deg,rgba(198,164,106,0)_0%,rgba(198,164,106,0.95)_50%,rgba(198,164,106,0)_100%)] will-change-transform"
            />
          </span>
        </div>
      </section>

      {/* 1B. ABOUT THE ISO EDIT — Editorial Journal Introduction + Supplied Portrait */}
      <section
        aria-labelledby="about-iso-edit-heading"
        className="w-full border-t border-iso-gold/25 bg-iso-burgundy py-24 text-iso-ivory sm:py-32 lg:py-36"
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
          <div data-archive-reveal className="flex flex-col items-start lg:col-span-6">
            <div className="mb-5 flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-iso-gold sm:w-10" />
              <span className="font-sans text-[0.6875rem] font-medium tracking-[0.3em] text-iso-gold uppercase">
                {about.eyebrow}
              </span>
            </div>

            <h2
              id="about-iso-edit-heading"
              className="font-display text-[clamp(2.4rem,4.6vw,4.15rem)] font-light leading-[1.04] tracking-[0.01em] text-iso-ivory"
            >
              {about.heading}
            </h2>

            <div className="mt-8 flex max-w-[33rem] flex-col gap-5 font-sans text-[0.9375rem] font-light leading-[1.86] text-iso-ivory/76">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <figure data-archive-reveal className="mx-auto w-full max-w-[460px] lg:col-span-5 lg:col-start-8 lg:max-w-none">
            {renderPhoto(
              about.plate.id,
              about.plate.src,
              about.plate.alt,
              'aspect-[2/3]',
              about.plate.objectPosition,
              false,
            )}
            {renderCaption(about.plate.label, about.plate.title, about.plate.caption, true)}
          </figure>
        </div>
      </section>

      {/* 2. THE FACE OF ISO — Featuring the user-supplied official model photograph */}
      <section
        aria-label="The Face of ISO"
        className="w-full bg-iso-ivory py-24 text-iso-burgundy sm:py-32 lg:py-36"
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
          <figure data-archive-reveal className="lg:col-span-6">
            {renderPhoto(
              featured.id,
              featured.src,
              featured.alt,
              'aspect-[4/4.3]',
              featured.objectPosition,
            )}
          </figure>

          <div data-archive-reveal className="flex flex-col items-start lg:col-span-5 lg:col-start-8">
            <div className="mb-5 flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-iso-gold sm:w-10" />
              <span className="font-sans text-[0.6875rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
                {featured.label}
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.5rem,4.8vw,4.25rem)] font-light leading-[1.04] text-iso-burgundy">
              {featured.title}
            </h2>

            <p className="mt-5 max-w-[26rem] font-display text-xl font-light italic leading-[1.5] text-iso-burgundy/75 sm:text-2xl">
              {featured.caption}
            </p>
          </div>
        </div>
      </section>

      {/* 3. BEAUTY IN EVERY SHADE — Deep Burgundy Contrast Diptych */}
      <section
        aria-label="Beauty in Every Shade"
        className="w-full bg-iso-burgundy py-24 text-iso-ivory sm:py-32"
      >
        <div className="mx-auto w-full max-w-[1480px] px-6 sm:px-10 lg:px-14">
          {renderBandHeading(diptych.label, diptych.heading, true)}

          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start lg:gap-12">
            <figure data-archive-reveal className="md:col-span-6">
              {renderPhoto(
                diptych.left.id,
                diptych.left.src,
                diptych.left.alt,
                'aspect-[3/4]',
                diptych.left.objectPosition,
              )}
              {renderCaption(diptych.left.label, diptych.left.title, diptych.left.caption, true)}
            </figure>

            <figure data-archive-reveal className="md:col-span-5 md:col-start-8 md:mt-20">
              {renderPhoto(
                diptych.right.id,
                diptych.right.src,
                diptych.right.alt,
                'aspect-[3/4]',
                diptych.right.objectPosition,
              )}
              {renderCaption(diptych.right.label, diptych.right.title, diptych.right.caption, true)}
            </figure>
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH CAMPAIGN POSTER */}
      <section
        aria-label="An ISO Campaign"
        className="relative w-full overflow-hidden bg-[#16050B]"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden md:h-[92svh] md:min-h-[520px] md:aspect-auto">
          <button
            type="button"
            onClick={() => openSlide(widePoster.id)}
            aria-label={`Inspect full-screen photograph: ${widePoster.title}`}
            className="group relative block h-full w-full text-left"
          >
            <img
              src={widePoster.src}
              alt={widePoster.alt}
              data-archive-parallax=""
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover will-change-transform ${widePoster.objectPosition}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(180deg,rgba(18,5,10,0)_0%,rgba(18,5,10,0.68)_100%)]"
            />
            <div className="pointer-events-none absolute bottom-6 left-6 sm:bottom-10 sm:left-10 lg:left-14">
              <span className="block font-sans text-[0.5625rem] tracking-[0.3em] text-iso-gold uppercase">
                {widePoster.label}
              </span>
              <span className="mt-1 block font-display text-2xl font-light italic text-iso-ivory sm:text-4xl">
                {widePoster.title}
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* 5. THE ART OF COLOUR — Three-Voice Daylight Triad */}
      <section
        aria-label="The Art of Colour"
        className="w-full bg-[#EFE6DC] py-24 text-iso-burgundy sm:py-32"
      >
        <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-10 lg:px-14">
          {renderBandHeading(triadArt.label, triadArt.heading, false)}

          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start lg:gap-10">
            {triadArt.items.map((item, idx) => (
              <figure
                key={item.id}
                data-archive-reveal
                className={
                  idx === 0
                    ? 'md:col-span-5'
                    : idx === 1
                      ? 'md:col-span-4 md:mt-16'
                      : 'md:col-span-3 md:mt-32'
                }
              >
                {renderPhoto(item.id, item.src, item.alt, 'aspect-[3/4]', item.objectPosition)}
                {renderCaption(item.label, item.title, item.caption, false)}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEYOND THE ORDINARY — Gallery Installation + Sculptural Portrait */}
      <section
        aria-label="Beyond The Ordinary"
        className="w-full bg-[#220B16] py-24 text-iso-ivory sm:py-32"
      >
        <div className="mx-auto w-full max-w-[1480px] px-6 sm:px-10 lg:px-14">
          {renderBandHeading(beyondOrdinary.label, beyondOrdinary.heading, true)}

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <figure data-archive-reveal className="lg:col-span-7">
              {renderPhoto(
                beyondOrdinary.wide.id,
                beyondOrdinary.wide.src,
                beyondOrdinary.wide.alt,
                'aspect-[4/3]',
                beyondOrdinary.wide.objectPosition,
              )}
              {renderCaption(
                beyondOrdinary.wide.label,
                beyondOrdinary.wide.title,
                beyondOrdinary.wide.caption,
                true,
              )}
            </figure>

            <figure data-archive-reveal className="lg:col-span-4 lg:col-start-9">
              {renderPhoto(
                beyondOrdinary.tall.id,
                beyondOrdinary.tall.src,
                beyondOrdinary.tall.alt,
                'aspect-[3/4]',
                beyondOrdinary.tall.objectPosition,
              )}
              {renderCaption(
                beyondOrdinary.tall.label,
                beyondOrdinary.tall.title,
                beyondOrdinary.tall.caption,
                true,
              )}
            </figure>
          </div>
        </div>
      </section>

      {/* 7. AN ISO CAMPAIGN — Quiet Sunlit & Evening Pair */}
      <section
        aria-label="Between Light and Shadow"
        className="w-full bg-iso-ivory py-24 text-iso-burgundy sm:py-32"
      >
        <div className="mx-auto w-full max-w-[1480px] px-6 sm:px-10 lg:px-14">
          {renderBandHeading(quietStudies.label, quietStudies.heading, false)}

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <figure data-archive-reveal className="lg:col-span-6">
              {renderPhoto(
                quietStudies.left.id,
                quietStudies.left.src,
                quietStudies.left.alt,
                'aspect-[4/3]',
                quietStudies.left.objectPosition,
              )}
              {renderCaption(
                quietStudies.left.label,
                quietStudies.left.title,
                quietStudies.left.caption,
                false,
              )}
            </figure>

            <figure data-archive-reveal className="lg:col-span-5 lg:col-start-8 lg:mt-14">
              {renderPhoto(
                quietStudies.right.id,
                quietStudies.right.src,
                quietStudies.right.alt,
                'aspect-[3/4]',
                quietStudies.right.objectPosition,
              )}
              {renderCaption(
                quietStudies.right.label,
                quietStudies.right.title,
                quietStudies.right.caption,
                false,
              )}
            </figure>
          </div>
        </div>
      </section>

      {/* 8. FULL-WIDTH MACRO APPLICATION STUDY */}
      <section aria-label="The First Stroke" className="relative w-full overflow-hidden bg-[#18060C]">
        <div className="relative aspect-[16/9] w-full overflow-hidden md:h-[78svh] md:min-h-[460px] md:aspect-auto">
          <button
            type="button"
            onClick={() => openSlide(macroApplication.id)}
            aria-label={`Inspect full-screen photograph: ${macroApplication.title}`}
            className="group relative block h-full w-full text-left"
          >
            <img
              src={macroApplication.src}
              alt={macroApplication.alt}
              data-archive-parallax=""
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover will-change-transform ${macroApplication.objectPosition}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(18,5,10,0)_0%,rgba(18,5,10,0.65)_100%)]"
            />
            <div className="pointer-events-none absolute bottom-6 left-6 sm:bottom-10 sm:left-10 lg:left-14">
              <span className="block font-sans text-[0.5625rem] tracking-[0.3em] text-iso-gold uppercase">
                {macroApplication.label}
              </span>
              <span className="mt-1 block font-display text-2xl font-light italic text-iso-ivory sm:text-4xl">
                {macroApplication.title}
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* 9. SILENT PORTRAITS — Three-Scale Asymmetric Sequence */}
      <section
        aria-label="Silent Portraits"
        className="w-full bg-iso-ivory py-24 text-iso-burgundy sm:py-32"
      >
        <div className="mx-auto w-full max-w-[1480px] px-6 sm:px-10 lg:px-14">
          {renderBandHeading(silentPortraits.label, silentPortraits.heading, false)}

          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start lg:gap-10">
            {silentPortraits.items.map((item, idx) => (
              <figure
                key={item.id}
                data-archive-reveal
                className={
                  idx === 0
                    ? 'md:col-span-4'
                    : idx === 1
                      ? 'md:col-span-4 md:mt-12'
                      : 'md:col-span-4 md:mt-24'
                }
              >
                {renderPhoto(item.id, item.src, item.alt, 'aspect-[3/4]', item.objectPosition)}
                {renderCaption(item.label, item.title, item.caption, false)}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CLOSING ANTHOLOGY — User-Supplied Six-Expression Campaign Plate */}
      <section
        aria-label="Six Expressions Closing Archive"
        className="w-full border-t border-iso-gold/30 bg-iso-burgundy py-24 text-iso-ivory sm:py-32"
      >
        <div className="mx-auto flex w-full max-w-[1360px] flex-col items-center px-6 text-center sm:px-10 lg:px-14">
          <div data-archive-reveal className="mb-4 flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
            <span className="font-sans text-[0.625rem] font-medium tracking-[0.32em] text-iso-gold uppercase">
              {closing.label}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
          </div>

          <h2
            data-archive-reveal
            className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[1.04] text-iso-ivory"
          >
            {closing.heading}
          </h2>

          <p
            data-archive-reveal
            className="mt-4 max-w-[30rem] font-display text-xl font-light italic text-iso-ivory/75 sm:text-2xl"
          >
            {closing.caption}
          </p>

          <div data-archive-reveal className="mt-12 w-full">
            {renderPhoto(
              closing.id,
              closing.src,
              closing.alt,
              'aspect-[3/2]',
              'object-center',
              false,
            )}
          </div>
        </div>
      </section>

      <CampaignLightbox
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </main>
  );
}
