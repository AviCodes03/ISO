import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Expand } from 'lucide-react';
import { gsap } from '@/animations/gsapConfig';
import { ISO_EDIT_ARCHIVE, type CampaignPlate } from '@/data/isoEdit';
import {
  CampaignLightbox,
  type LightboxSlide,
} from '@/components/CampaignLightbox';

type PlateSurface = 'dark' | 'ivory' | 'pink';

/**
 * /the-iso-edit — Bold Luxury Campaign Archive.
 * Inspired by international fashion & beauty house journals: alternating dark
 * dramatic & light editorial colour bands, asymmetric proportions, full-bleed
 * plates, zero repetitive 3-column grids, zero pricing or shopping UI.
 */
export function IsoEditPage() {
  const pageRef = useRef<HTMLElement | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allPlates = useMemo<CampaignPlate[]>(
    () => [
      ISO_EDIT_ARCHIVE.about.plate,
      ISO_EDIT_ARCHIVE.monolith.plate,
      ISO_EDIT_ARCHIVE.artOfColour.feature,
      ISO_EDIT_ARCHIVE.artOfColour.macroTop,
      ISO_EDIT_ARCHIVE.artOfColour.macroBottom,
      ISO_EDIT_ARCHIVE.facesOfIso.leftHero,
      ISO_EDIT_ARCHIVE.facesOfIso.rightVertical,
      ISO_EDIT_ARCHIVE.facesOfIso.lowerFeature,
      ISO_EDIT_ARCHIVE.boundaries.leadPortrait,
      ISO_EDIT_ARCHIVE.boundaries.pairLeft,
      ISO_EDIT_ARCHIVE.boundaries.pairRight,
      ISO_EDIT_ARCHIVE.studyInColour.dominant,
      ISO_EDIT_ARCHIVE.studyInColour.secondary,
      ISO_EDIT_ARCHIVE.studyInColour.accent,
      ISO_EDIT_ARCHIVE.campaigns.plate,
    ],
    [],
  );

  const { slides, indexMap } = useMemo(() => {
    const collected: LightboxSlide[] = [];
    const map = new Map<string, number>();

    allPlates.forEach((plate) => {
      map.set(plate.id, collected.length);
      collected.push({
        id: plate.id,
        image: plate.src,
        alt: plate.alt,
        eyebrow: `PLATE ${plate.index} · ${plate.chapter.toUpperCase()}`,
        title: plate.title,
        caption: `${plate.mood} — ${plate.note}`,
      });
    });

    return { slides: collected, indexMap: map };
  }, [allPlates]);

  const openPlate = (id: string) => {
    const idx = indexMap.get(id);
    if (idx !== undefined) {
      setLightboxIndex(idx);
    }
  };

  useEffect(() => {
    const root = pageRef.current;
    if (!root) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Cinematic opening hero sequence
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

        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTl
          .from(
            '[data-hero-eyebrow]',
            { opacity: 0, y: 14, duration: 0.95, clearProps: 'transform,opacity' },
            0.22,
          )
          .from(
            '[data-hero-title]',
            {
              opacity: 0,
              yPercent: 105,
              duration: 1.25,
              ease: 'power4.out',
              clearProps: 'transform,opacity',
            },
            0.55,
          )
          .from(
            '[data-hero-desc]',
            { opacity: 0, y: 16, duration: 1.0, clearProps: 'transform,opacity' },
            1.18,
          )
          .from(
            '[data-hero-scroll]',
            { opacity: 0, y: 8, duration: 0.8, clearProps: 'transform,opacity' },
            1.5,
          );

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

        // 2. Subtle scrubbed parallax inside editorial frames
        gsap.utils.toArray<HTMLElement>('[data-edit-parallax]').forEach((img) => {
          const wrapper = img.parentElement;
          if (!wrapper) return;
          gsap.fromTo(
            img,
            { yPercent: -2.5, scale: 1.06 },
            {
              yPercent: 2.5,
              scale: 1.06,
              ease: 'none',
              scrollTrigger: {
                trigger: wrapper,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.55,
              },
            },
          );
        });

        // 3. Top-safe parallax for full-bleed campaign plates
        gsap.utils.toArray<HTMLElement>('[data-edit-full-parallax]').forEach((img) => {
          const wrapper = img.parentElement;
          if (!wrapper) return;
          gsap.fromTo(
            img,
            { scale: 1.02, yPercent: 0 },
            {
              scale: 1.06,
              yPercent: 2,
              ease: 'none',
              scrollTrigger: {
                trigger: wrapper,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            },
          );
        });

        // 4. Delicate horizontal rule reveals
        gsap.utils.toArray<HTMLElement>('[data-edit-line]').forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.1,
              ease: 'power3.out',
              transformOrigin: 'left center',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: line,
                start: 'top 90%',
                once: true,
              },
            },
          );
        });

        // 5. Restrained editorial entrance reveals
        gsap.utils.toArray<HTMLElement>('[data-edit-reveal]').forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 28,
            duration: 0.95,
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

  const renderEditorialPlate = (
    plate: CampaignPlate,
    surface: PlateSurface,
    className = '',
    sizesClass = '',
  ) => {
    const captionBorder =
      surface === 'dark'
        ? 'border-[#F5EEE7]/16 text-[#F5EEE7]/70'
        : surface === 'pink'
          ? 'border-[#100B0E]/22 text-[#100B0E]/80'
          : 'border-[#241020]/16 text-[#241020]/72';

    const titleTone =
      surface === 'dark'
        ? 'text-[#F5EEE7]'
        : surface === 'pink'
          ? 'text-[#100B0E]'
          : 'text-[#241020]';

    const indexTone =
      surface === 'dark'
        ? 'text-[#C6A46A]'
        : surface === 'pink'
          ? 'text-[#4A1028]'
          : 'text-[#8B6B38]';

    const frameBg =
      surface === 'dark'
        ? 'bg-[#100B0E]'
        : surface === 'pink'
          ? 'bg-[#241020]/12'
          : 'bg-[#241020]/8';

    return (
      <figure data-edit-reveal="" className={`group flex flex-col ${className}`}>
        <button
          type="button"
          onClick={() => openPlate(plate.id)}
          aria-label={`View ${plate.title} full-screen campaign plate`}
          className={`relative block w-full overflow-hidden text-left ${frameBg} ${plate.aspectClass} ${sizesClass}`}
        >
          <img
            src={plate.src}
            alt={plate.alt}
            data-edit-parallax=""
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.08] ${plate.objectPosition}`}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(16,11,14,0)_0%,rgba(16,11,14,0.62)_100%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 font-sans text-[0.5625rem] tracking-[0.3em] text-[#F5EEE7]/88"
          >
            {plate.index}
          </span>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center border border-[#F5EEE7]/40 bg-[#100B0E]/55 text-[#F5EEE7] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
          >
            <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
          </span>

          <span className="pointer-events-none absolute bottom-4 left-4 font-display text-2xl font-light italic text-[#F5EEE7] sm:text-[1.8rem]">
            {plate.title}
          </span>
        </button>

        <figcaption
          className={`mt-3.5 flex flex-col gap-1 border-t pt-2.5 sm:flex-row sm:items-baseline sm:justify-between ${captionBorder}`}
        >
          <span
            className={`font-sans text-[0.625rem] font-medium tracking-[0.24em] uppercase ${indexTone}`}
          >
            {plate.mood}
          </span>
          <span
            className={`font-display text-[0.95rem] font-light italic opacity-85 ${titleTone}`}
          >
            {plate.note}
          </span>
        </figcaption>
      </figure>
    );
  };

  const {
    hero,
    about,
    monolith,
    artOfColour,
    facesOfIso,
    boundaries,
    studyInColour,
    campaigns,
  } = ISO_EDIT_ARCHIVE;

  return (
    <main
      ref={pageRef}
      id="main-content"
      className="relative w-full overflow-x-clip bg-[#100B0E] text-[#F5EEE7]"
    >
      {/* 00. FULL-SCREEN CINEMATIC HERO — Deep Black (#100B0E) */}
      <section
        data-hero-section=""
        aria-label="The ISO Edit campaign archive hero"
        className="relative flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-[#100B0E]"
      >
        <div
          data-hero-parallax-wrap=""
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <img
            src={hero.image}
            alt={hero.alt}
            data-hero-image=""
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center will-change-transform"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(16,11,14,0.68)_0%,rgba(16,11,14,0.36)_54%,rgba(16,11,14,0.58)_100%)]"
        />

        <div
          data-hero-content=""
          className="relative z-10 flex flex-col items-center px-6 text-center will-change-transform"
        >
          <span
            data-hero-eyebrow=""
            className="font-sans text-[0.6875rem] font-normal tracking-[0.44em] text-[#C6A46A] uppercase"
          >
            {hero.eyebrow}
          </span>

          <div className="mt-4 overflow-hidden">
            <h1
              data-hero-title=""
              style={{ textShadow: '0 6px 32px rgba(10, 4, 8, 0.65)' }}
              className="font-display text-[clamp(3.2rem,10.5vw,9.5rem)] font-light leading-[0.94] tracking-[0.14em] text-[#F5EEE7]/92 uppercase will-change-transform"
            >
              {hero.title}
            </h1>
          </div>

          <p
            data-hero-desc=""
            className="mt-7 max-w-[34rem] font-display text-lg font-light italic tracking-[0.02em] text-[#F5EEE7]/85 sm:text-2xl"
          >
            {hero.statement}
          </p>
        </div>

        <div
          data-hero-scroll=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex justify-center will-change-transform"
        >
          <span className="relative block h-12 w-px overflow-hidden bg-[#F5EEE7]/22">
            <span
              data-hero-scroll-pulse=""
              className="absolute inset-x-0 top-0 block h-5 w-full bg-[linear-gradient(180deg,rgba(198,164,106,0)_0%,rgba(198,164,106,0.95)_50%,rgba(198,164,106,0)_100%)] will-change-transform"
            />
          </span>
        </div>
      </section>

      {/* 01. ABOUT THE ISO EDIT — Soft Ivory (#F5EEE7) · Light Editorial Contrast */}
      <section
        aria-labelledby="about-iso-edit-heading"
        className="relative w-full overflow-hidden bg-[#F5EEE7] py-24 text-[#100B0E] sm:py-28 lg:py-36"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
            {/* Editorial Manifesto Column */}
            <div data-edit-reveal="" className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-4">
                <span
                  data-edit-line=""
                  aria-hidden="true"
                  className="h-px w-12 bg-[#C6A46A]"
                />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#4A1028] uppercase">
                  {about.eyebrow}
                </span>
              </div>

              <h2
                id="about-iso-edit-heading"
                className="font-display text-[clamp(3.1rem,6.8vw,6.2rem)] font-light leading-[0.93] tracking-[-0.015em] text-[#100B0E]"
              >
                {about.headingLead}
                <br />
                <span className="italic text-[#4A1028]">{about.headingAccent}</span>
              </h2>

              <p className="mt-8 max-w-[34rem] font-display text-2xl font-light italic leading-[1.35] text-[#241020] sm:text-[1.75rem]">
                {about.pullLine}
              </p>

              <div className="mt-8 flex max-w-[36rem] flex-col gap-5 border-l border-[#C6A46A]/80 pl-6 font-sans text-[0.9375rem] font-light leading-[1.9] text-[#241020]/82 sm:pl-8">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#241020]/14 pt-8 sm:grid-cols-3">
                {about.pillars.map((pillar) => (
                  <div key={pillar.index} className="flex items-baseline gap-3.5">
                    <span className="font-display text-2xl font-light italic text-[#8B6B38]">
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="font-sans text-[0.625rem] font-medium tracking-[0.26em] text-[#100B0E] uppercase">
                        {pillar.label}
                      </h3>
                      <p className="mt-1 font-sans text-xs font-light leading-relaxed text-[#241020]/68">
                        {pillar.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Paired Vertical Sunlit Portrait */}
            <div className="lg:col-span-5 lg:pl-4">
              {renderEditorialPlate(about.plate, 'ivory')}
            </div>
          </div>
        </div>
      </section>

      {/* 02. FULL-BLEED CHIAROSCURO MONOLITH — Deep Black (#100B0E) */}
      <section
        aria-labelledby="monolith-heading"
        className="relative w-full overflow-hidden bg-[#100B0E] py-20 sm:py-24 lg:py-28"
      >
        <div
          data-edit-reveal=""
          className="mx-auto mb-10 flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-6 sm:px-10 md:flex-row md:items-end lg:px-14"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span
                data-edit-line=""
                aria-hidden="true"
                className="h-px w-8 bg-[#C6A46A]"
              />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#C6A46A] uppercase">
                {monolith.eyebrow}
              </span>
            </div>
            <h2
              id="monolith-heading"
              className="font-display text-[clamp(2.8rem,5.4vw,4.8rem)] font-light italic leading-[0.98] text-[#F5EEE7]"
            >
              {monolith.heading}
            </h2>
          </div>

          <p className="max-w-[24rem] font-display text-xl font-light italic text-[#C98B9C]">
            {monolith.sub}
          </p>
        </div>

        <button
          type="button"
          onClick={() => openPlate(monolith.plate.id)}
          aria-label={`View ${monolith.plate.title} full-screen campaign plate`}
          className="group relative block w-full overflow-hidden bg-[#100B0E] text-left"
        >
          <div className="relative aspect-[1400/781] w-full overflow-hidden">
            <img
              src={monolith.plate.src}
              alt={monolith.plate.alt}
              data-edit-full-parallax=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[42%_26%] will-change-transform"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-[linear-gradient(180deg,rgba(16,11,14,0)_0%,rgba(16,11,14,0.72)_100%)]"
            />
            <div className="pointer-events-none absolute right-6 bottom-6 hidden max-w-[18rem] text-right sm:block md:right-12 md:bottom-10 lg:right-16">
              <span className="block font-sans text-[0.5625rem] tracking-[0.3em] text-[#C6A46A] uppercase">
                {monolith.plate.mood}
              </span>
              <span className="mt-1 block font-display text-2xl font-light italic text-[#F5EEE7] lg:text-3xl">
                {monolith.plate.title}
              </span>
              <span className="mt-1 block font-sans text-xs font-light text-[#F5EEE7]/70">
                {monolith.plate.note}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center border border-[#F5EEE7]/35 bg-[#100B0E]/55 text-[#F5EEE7] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
            >
              <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
            </span>
          </div>
        </button>
      </section>

      {/* 03. CHAPTER I · THE ART OF COLOUR — Dark Plum (#241020) · Asymmetric 7/5 Macro Spread */}
      <section
        aria-labelledby="art-of-colour-heading"
        className="relative w-full overflow-hidden bg-[#241020] py-24 text-[#F5EEE7] sm:py-28 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(73,35,79,0.45)_0%,rgba(36,16,32,0)_58%),radial-gradient(ellipse_at_90%_85%,rgba(74,16,40,0.42)_0%,rgba(36,16,32,0)_60%)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 -right-8 font-display text-[clamp(7rem,20vw,18rem)] font-light italic leading-none tracking-[0.04em] text-[#F5EEE7]/[0.03] select-none"
        >
          COLOUR
        </span>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div
            data-edit-reveal=""
            className="mb-14 flex flex-col items-start justify-between gap-5 border-b border-[#F5EEE7]/14 pb-8 lg:mb-20 lg:flex-row lg:items-end"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span
                  data-edit-line=""
                  aria-hidden="true"
                  className="h-px w-8 bg-[#C6A46A]"
                />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#C6A46A] uppercase">
                  {artOfColour.eyebrow}
                </span>
              </div>
              <h2
                id="art-of-colour-heading"
                className="font-display text-[clamp(2.8rem,5.8vw,5.2rem)] font-light leading-[0.96] text-[#F5EEE7]"
              >
                {artOfColour.headingLead}{' '}
                <span className="italic text-[#C98B9C]">
                  {artOfColour.headingAccent}
                </span>
              </h2>
            </div>

            <p className="max-w-[24rem] font-display text-xl font-light italic text-[#F5EEE7]/78">
              {artOfColour.sub}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            {/* Dominant Vintage Waves Vertical */}
            <div className="lg:col-span-7">
              {renderEditorialPlate(artOfColour.feature, 'dark')}
            </div>

            {/* Stacked Macro Texture Studies */}
            <div className="flex flex-col gap-12 lg:col-span-5 lg:mt-16 lg:gap-16">
              {renderEditorialPlate(artOfColour.macroTop, 'dark')}
              <div className="lg:pl-10">
                {renderEditorialPlate(artOfColour.macroBottom, 'dark')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. CHAPTER II · FACES OF ISO — Bold Dusty Pink (#C98B9C) · Staggered Diptych + Anchor */}
      <section
        aria-labelledby="faces-of-iso-heading"
        className="relative w-full overflow-hidden bg-[#C98B9C] py-24 text-[#100B0E] sm:py-28 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_82%_16%,rgba(245,238,231,0.28)_0%,rgba(201,139,156,0)_55%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div
            data-edit-reveal=""
            className="mb-14 flex flex-col items-start justify-between gap-5 border-b border-[#100B0E]/20 pb-8 lg:mb-20 lg:flex-row lg:items-end"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span
                  data-edit-line=""
                  aria-hidden="true"
                  className="h-px w-8 bg-[#4A1028]"
                />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#4A1028] uppercase">
                  {facesOfIso.eyebrow}
                </span>
              </div>
              <h2
                id="faces-of-iso-heading"
                className="font-display text-[clamp(2.8rem,5.8vw,5.2rem)] font-light leading-[0.96] text-[#100B0E]"
              >
                {facesOfIso.headingLead}{' '}
                <span className="italic text-[#4A1028]">
                  {facesOfIso.headingAccent}
                </span>
              </h2>
            </div>

            <p className="max-w-[24rem] font-display text-xl font-light italic text-[#241020]">
              {facesOfIso.sub}
            </p>
          </div>

          {/* Upper Staggered Diptych */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-6">
              {renderEditorialPlate(facesOfIso.leftHero, 'pink')}
            </div>

            <div className="lg:col-span-5 lg:col-start-8 lg:mt-24">
              {renderEditorialPlate(facesOfIso.rightVertical, 'pink')}
            </div>
          </div>

          {/* Lower Asymmetric Statement + Velvet Nocturne Anchor */}
          <div className="mt-20 grid grid-cols-1 gap-12 lg:mt-28 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div data-edit-reveal="" className="lg:col-span-6 lg:pr-8">
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.32em] text-[#4A1028] uppercase">
                Editorial Note · 08
              </span>
              <blockquote className="mt-5 font-display text-[clamp(2.2rem,4.4vw,4rem)] font-light italic leading-[1.08] text-[#100B0E]">
                {facesOfIso.pullQuote}
              </blockquote>
              <div
                data-edit-line=""
                aria-hidden="true"
                className="mt-8 h-px w-20 bg-[#4A1028]"
              />
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              {renderEditorialPlate(facesOfIso.lowerFeature, 'pink')}
            </div>
          </div>
        </div>
      </section>

      {/* 05. CHAPTER III · BEAUTY WITHOUT BOUNDARIES — Rich Violet (#49234F) */}
      <section
        aria-labelledby="boundaries-heading"
        className="relative w-full overflow-hidden bg-[#49234F] py-24 text-[#F5EEE7] sm:py-28 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_80%,rgba(74,16,40,0.45)_0%,rgba(73,35,79,0)_60%),radial-gradient(ellipse_at_80%_22%,rgba(198,164,106,0.12)_0%,rgba(73,35,79,0)_52%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          {/* Top Offset Heading + Lead Crisp Square Portrait */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div data-edit-reveal="" className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-3">
                <span
                  data-edit-line=""
                  aria-hidden="true"
                  className="h-px w-8 bg-[#C6A46A]"
                />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#C6A46A] uppercase">
                  {boundaries.eyebrow}
                </span>
              </div>

              <h2
                id="boundaries-heading"
                className="font-display text-[clamp(2.8rem,5.4vw,4.9rem)] font-light leading-[0.96] text-[#F5EEE7]"
              >
                {boundaries.headingLead}
                <br />
                <span className="italic text-[#C98B9C]">
                  {boundaries.headingAccent}
                </span>
              </h2>

              <p className="mt-7 max-w-[26rem] border-l border-[#C6A46A]/65 pl-5 font-sans text-[0.9375rem] font-light leading-[1.85] text-[#F5EEE7]/80">
                {boundaries.sub}
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              {renderEditorialPlate(boundaries.leadPortrait, 'dark')}
            </div>
          </div>

          {/* Lower Balanced Pair — Sized Tastefully for Native Resolution Crispness */}
          <div className="mt-20 flex flex-col gap-12 md:flex-row md:items-start md:justify-between lg:mt-28 lg:gap-16">
            <div className="w-full md:w-[44%] md:max-w-[460px]">
              {renderEditorialPlate(boundaries.pairLeft, 'dark')}
            </div>

            <div className="w-full md:mt-20 md:w-[48%] md:max-w-[500px]">
              {renderEditorialPlate(boundaries.pairRight, 'dark')}
            </div>
          </div>
        </div>
      </section>

      {/* 06. CHAPTER IV · A STUDY IN COLOUR — Soft Ivory (#F5EEE7) · Gallery Pause */}
      <section
        aria-labelledby="study-in-colour-heading"
        className="relative w-full overflow-hidden bg-[#F5EEE7] py-24 text-[#100B0E] sm:py-28 lg:py-36"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div
            data-edit-reveal=""
            className="mb-14 flex flex-col items-start justify-between gap-5 border-b border-[#241020]/16 pb-8 lg:mb-20 lg:flex-row lg:items-end"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span
                  data-edit-line=""
                  aria-hidden="true"
                  className="h-px w-8 bg-[#C6A46A]"
                />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#4A1028] uppercase">
                  {studyInColour.eyebrow}
                </span>
              </div>
              <h2
                id="study-in-colour-heading"
                className="font-display text-[clamp(2.8rem,5.8vw,5.2rem)] font-light leading-[0.96] text-[#100B0E]"
              >
                {studyInColour.headingLead}{' '}
                <span className="italic text-[#4A1028]">
                  {studyInColour.headingAccent}
                </span>
              </h2>
            </div>

            <p className="max-w-[24rem] font-display text-xl font-light italic text-[#241020]/78">
              {studyInColour.sub}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            {/* Towering Glossy Plum Portrait */}
            <div className="lg:col-span-7">
              {renderEditorialPlate(studyInColour.dominant, 'ivory')}
            </div>

            {/* Right Column: Secondary Portrait + Offset Glamour Accent */}
            <div className="flex flex-col gap-12 lg:col-span-5 lg:gap-16">
              {renderEditorialPlate(studyInColour.secondary, 'ivory')}

              <div className="flex items-end gap-6 lg:pl-8">
                <span
                  aria-hidden="true"
                  className="hidden shrink-0 font-sans text-[0.5625rem] tracking-[0.32em] text-[#8B6B38] uppercase [writing-mode:vertical-rl] rotate-180 sm:block"
                >
                  {studyInColour.verticalTag}
                </span>
                <div className="w-full max-w-[440px]">
                  {renderEditorialPlate(studyInColour.accent, 'ivory')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. CHAPTER V · THE ISO CAMPAIGNS — Deep Burgundy (#4A1028) + Full-Bleed Finale */}
      <section aria-labelledby="iso-campaigns-heading" className="w-full bg-[#4A1028]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-6 py-16 sm:px-10 md:flex-row md:items-end lg:px-14 lg:py-20">
          <div data-edit-reveal="">
            <div className="mb-3 flex items-center gap-3">
              <span
                data-edit-line=""
                aria-hidden="true"
                className="h-px w-8 bg-[#C6A46A]"
              />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#C6A46A] uppercase">
                {campaigns.eyebrow}
              </span>
            </div>
            <h2
              id="iso-campaigns-heading"
              className="font-display text-[clamp(2.8rem,5.4vw,4.8rem)] font-light italic leading-[0.98] text-[#F5EEE7]"
            >
              {campaigns.heading}
            </h2>
          </div>

          <p
            data-edit-reveal=""
            className="max-w-[26rem] font-sans text-sm font-light leading-relaxed text-[#F5EEE7]/78"
          >
            {campaigns.sub}
          </p>
        </div>

        <button
          type="button"
          onClick={() => openPlate(campaigns.plate.id)}
          aria-label={`View ${campaigns.plate.title} full-screen campaign plate`}
          className="group relative block h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#100B0E] text-left"
        >
          <img
            src={campaigns.plate.src}
            alt={campaigns.plate.alt}
            data-edit-full-parallax=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[58%_top] will-change-transform md:object-[center_top]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(180deg,rgba(16,11,14,0)_0%,rgba(16,11,14,0.78)_100%)]"
          />
          <div className="pointer-events-none absolute bottom-8 left-6 sm:bottom-12 sm:left-10 lg:left-14">
            <span className="block font-sans text-[0.5625rem] tracking-[0.32em] text-[#C6A46A] uppercase">
              PLATE {campaigns.plate.index} · {campaigns.plate.mood}
            </span>
            <span className="mt-1 block font-display text-3xl font-light italic text-[#F5EEE7] sm:text-5xl">
              {campaigns.plate.title}
            </span>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-6 inline-flex h-10 w-10 items-center justify-center border border-[#F5EEE7]/35 bg-[#100B0E]/55 text-[#F5EEE7] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
          >
            <Expand className="h-4 w-4" strokeWidth={1.35} />
          </span>
        </button>
      </section>

      {/* 08. MINIMAL ARCHIVE COLOPHON — Deep Black (#100B0E) */}
      <section className="w-full bg-[#100B0E] py-20 text-center text-[#F5EEE7] sm:py-28">
        <div
          data-edit-reveal=""
          className="mx-auto flex max-w-[42rem] flex-col items-center px-6"
        >
          <span className="font-sans text-[0.625rem] font-medium tracking-[0.36em] text-[#C6A46A] uppercase">
            THE ISO EDIT · ARCHIVE
          </span>
          <p className="mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-light italic leading-[1.06] text-[#F5EEE7]">
            Colour without apology.
          </p>
          <p className="mt-4 max-w-[28rem] font-sans text-xs font-light tracking-[0.06em] text-[#F5EEE7]/60">
            Fifteen plates celebrating individuality, light, and the unmistakable character of ISO.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
            <Link
              to="/our-story"
              className="group inline-flex items-center gap-3 border-b border-[#C6A46A] pb-1.5 font-sans text-[0.625rem] font-medium tracking-[0.28em] text-[#F5EEE7] uppercase transition-colors duration-300 hover:text-[#C6A46A]"
            >
              <span>Our Story</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#C6A46A] transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.35}
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/collection"
              className="group inline-flex items-center gap-3 border-b border-[#F5EEE7]/30 pb-1.5 font-sans text-[0.625rem] font-medium tracking-[0.28em] text-[#F5EEE7]/78 uppercase transition-colors duration-300 hover:border-[#C6A46A] hover:text-[#F5EEE7]"
            >
              <span>The Collection</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#C6A46A] transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.35}
                aria-hidden="true"
              />
            </Link>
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
