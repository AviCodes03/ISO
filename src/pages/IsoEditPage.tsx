import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Expand } from 'lucide-react';
import { gsap } from '@/animations/gsapConfig';
import { ISO_MODEL_SHOWCASE, type ShowcaseModel } from '@/data/isoEdit';
import {
  CampaignLightbox,
  type LightboxSlide,
} from '@/components/CampaignLightbox';

/**
 * /the-iso-edit — Bold Multi-Model Luxury Showcase Gallery.
 * Features ONLY the user's selected portraits + Signature campaign poster
 * arranged in dynamic multi-image editorial bands across alternating surfaces.
 */
export function IsoEditPage() {
  const pageRef = useRef<HTMLElement | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { slides, indexMap } = useMemo(() => {
    const collected: LightboxSlide[] = [];
    const map = new Map<string, number>();

    const allModels: ShowcaseModel[] = [
      ...ISO_MODEL_SHOWCASE.groupOne.models,
      ...ISO_MODEL_SHOWCASE.groupTwo.models,
    ];

    allModels.forEach((m) => {
      map.set(m.id, collected.length);
      collected.push({
        id: m.id,
        image: m.src,
        alt: m.alt,
        eyebrow: `PORTRAIT ${m.index} · ${m.mood}`,
        title: m.title,
      });
    });

    const sig = ISO_MODEL_SHOWCASE.signature;
    map.set(sig.id, collected.length);
    collected.push({
      id: sig.id,
      image: sig.src,
      alt: sig.alt,
      eyebrow: `PORTRAIT ${sig.index} · ${sig.eyebrow}`,
      title: sig.title,
      caption: sig.mood,
    });

    return { slides: collected, indexMap: map };
  }, []);

  const openSlide = (id: string) => {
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
            0.25,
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
            0.58,
          )
          .from(
            '[data-hero-desc]',
            { opacity: 0, y: 16, duration: 1.0, clearProps: 'transform,opacity' },
            1.22,
          )
          .from(
            '[data-hero-scroll]',
            { opacity: 0, y: 8, duration: 0.8, clearProps: 'transform,opacity' },
            1.55,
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

        // 2. Smooth staggered reveals & subtle scrubbed parallax across showcase galleries
        gsap.utils.toArray<HTMLElement>('[data-showcase-parallax]').forEach((img) => {
          const wrapper = img.parentElement;
          if (!wrapper) return;
          gsap.fromTo(
            img,
            { yPercent: -2.5, scale: 1.05 },
            {
              yPercent: 2.5,
              scale: 1.05,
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

        // Dedicated top-safe full-screen parallax for Signature poster (never clips top of face)
        const sigImg = root.querySelector<HTMLElement>('[data-sig-full-parallax]');
        if (sigImg && sigImg.parentElement) {
          gsap.fromTo(
            sigImg,
            { scale: 1.02, yPercent: 0 },
            {
              scale: 1.06,
              yPercent: 2,
              ease: 'none',
              scrollTrigger: {
                trigger: sigImg.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          );
        }

        gsap.utils.toArray<HTMLElement>('[data-showcase-reveal]').forEach((el) => {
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

  const renderModelCard = (model: ShowcaseModel, dark: boolean, staggerClass = '') => (
    <figure
      key={model.id}
      data-showcase-reveal=""
      className={`group flex flex-col ${staggerClass}`}
    >
      <button
        type="button"
        onClick={() => openSlide(model.id)}
        aria-label={`Inspect ${model.title} full-screen portrait`}
        className={`relative block w-full overflow-hidden text-left ${
          dark ? 'bg-[#1D0810]' : 'bg-iso-burgundy/10'
        } ${model.aspectClass}`}
      >
        <img
          src={model.src}
          alt={model.alt}
          data-showcase-parallax=""
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.09] ${model.objectPosition}`}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(16,4,9,0)_0%,rgba(16,4,9,0.68)_100%)]"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-4 font-sans text-[0.5625rem] tracking-[0.28em] text-iso-ivory/85"
        >
          {model.index}
        </span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center border border-iso-ivory/35 bg-[#19060D]/45 text-iso-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
        </span>

        <span className="pointer-events-none absolute bottom-4 left-4 font-display text-2xl font-light italic text-iso-ivory sm:text-[1.7rem]">
          {model.title}
        </span>
      </button>

      <figcaption
        className={`mt-3 flex items-center justify-between border-t pt-2.5 font-sans text-[0.625rem] tracking-[0.22em] uppercase ${
          dark
            ? 'border-iso-ivory/14 text-iso-ivory/65'
            : 'border-iso-burgundy/14 text-iso-charcoal/70'
        }`}
      >
        <span>{model.mood}</span>
      </figcaption>
    </figure>
  );

  const { about, groupOne, groupTwo, signature } = ISO_MODEL_SHOWCASE;

  return (
    <main
      ref={pageRef}
      id="main-content"
      className="relative w-full overflow-x-clip bg-iso-burgundy text-iso-ivory"
    >
      {/* 1. FULL-SCREEN CINEMATIC HERO */}
      <section
        data-hero-section=""
        aria-label="The ISO Edit model showcase hero"
        className="relative flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-[#18060C]"
      >
        <div
          data-hero-parallax-wrap=""
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <img
            src={ISO_MODEL_SHOWCASE.hero.image}
            alt={ISO_MODEL_SHOWCASE.hero.alt}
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
            {ISO_MODEL_SHOWCASE.hero.eyebrow}
          </span>

          <div className="mt-4 overflow-hidden">
            <h1
              data-hero-title=""
              style={{ textShadow: '0 4px 28px rgba(10, 2, 6, 0.55)' }}
              className="font-display text-[clamp(3.2rem,10.5vw,9.5rem)] font-light leading-[0.94] tracking-[0.14em] text-iso-ivory/90 uppercase will-change-transform"
            >
              {ISO_MODEL_SHOWCASE.hero.title}
            </h1>
          </div>

          <p
            data-hero-desc=""
            className="mt-7 max-w-[32rem] font-display text-lg font-light italic tracking-[0.02em] text-iso-ivory/82 sm:text-2xl"
          >
            {ISO_MODEL_SHOWCASE.hero.statement}
          </p>
        </div>

        <div
          data-hero-scroll=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex justify-center will-change-transform"
        >
          <span className="relative block h-12 w-px overflow-hidden bg-iso-ivory/22">
            <span
              data-hero-scroll-pulse=""
              className="absolute inset-x-0 top-0 block h-5 w-full bg-[linear-gradient(180deg,rgba(197,164,109,0)_0%,rgba(197,164,109,0.95)_50%,rgba(197,164,109,0)_100%)] will-change-transform"
            />
          </span>
        </div>
      </section>

      {/* 1B. ABOUT THE ISO EDIT — Luxury Asymmetric Campaign Manifesto */}
      <section
        aria-labelledby="about-iso-edit-heading"
        className="relative w-full overflow-hidden border-t border-iso-gold/30 bg-[#210912] py-24 text-iso-ivory sm:py-28 lg:py-32"
      >
        {/* Subtle sculptural background glow & faint editorial watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_30%,rgba(214,164,160,0.16)_0%,rgba(33,9,18,0)_58%)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-10 font-display text-[clamp(8rem,22vw,20rem)] font-light italic leading-none tracking-[0.06em] text-iso-ivory/[0.035] select-none"
        >
          EDIT
        </span>

        <div
          data-showcase-reveal=""
          className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
            {/* Left Monumental Heading */}
            <div className="lg:col-span-6">
              <div className="mb-5 flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-10 bg-iso-gold" />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-iso-gold uppercase">
                  {about.eyebrow}
                </span>
              </div>

              <h2
                id="about-iso-edit-heading"
                className="font-display text-[clamp(3rem,6vw,5.4rem)] font-light leading-[0.98] tracking-[-0.015em] text-iso-ivory"
              >
                {about.headingLead}
                <br />
                <span className="italic text-iso-rose">{about.headingAccent}</span>
              </h2>
            </div>

            {/* Right Editorial Manifesto with Gold Hairline */}
            <div className="border-l border-iso-gold/45 pl-6 sm:pl-8 lg:col-span-6 lg:pb-2">
              <div className="flex max-w-[34rem] flex-col gap-5 font-sans text-[0.9375rem] font-light leading-[1.9] text-iso-ivory/80">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Minimal Three-Pillar House Ledger */}
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-iso-ivory/12 pt-8 sm:grid-cols-3 lg:mt-20">
            {about.pillars.map((pillar) => (
              <div key={pillar.index} className="flex items-baseline gap-4">
                <span className="font-display text-2xl font-light italic text-iso-gold">
                  {pillar.index}
                </span>
                <div>
                  <h3 className="font-sans text-[0.6875rem] font-medium tracking-[0.26em] text-iso-ivory uppercase">
                    {pillar.label}
                  </h3>
                  <p className="mt-1 font-sans text-xs font-light text-iso-ivory/60">
                    {pillar.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. GALLERY BAND ONE — Dusty Blush Pink (#EAD2CF) · The Colour of Boldness */}
      <section
        aria-labelledby="showcase-group-one"
        className="relative w-full bg-[#EAD2CF] py-24 text-iso-charcoal sm:py-28 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(244,238,231,0.55)_0%,rgba(234,210,207,0)_60%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14">
          <div
            data-showcase-reveal=""
            className="mb-14 flex flex-col items-start justify-between gap-4 border-b border-iso-burgundy/18 pb-7 lg:mb-16 lg:flex-row lg:items-end"
          >
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
                  {groupOne.eyebrow}
                </span>
              </div>
              <h2
                id="showcase-group-one"
                className="font-display text-[clamp(2.6rem,5vw,4.4rem)] font-light italic leading-[1.02] text-iso-burgundy"
              >
                {groupOne.heading}
              </h2>
            </div>

            <p className="max-w-[24rem] font-display text-xl font-light italic text-iso-burgundy/75">
              {groupOne.sub}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:items-start lg:gap-12">
            {renderModelCard(groupOne.models[0], false)}
            {renderModelCard(groupOne.models[1], false, 'md:-mt-4 lg:-mt-8')}
            {renderModelCard(groupOne.models[2], false, 'md:mt-10 lg:mt-14')}
          </div>
        </div>
      </section>

      {/* 3. GALLERY BAND TWO — Rich Wine Rose (#5B1F34) · Three Sculptural Portraits */}
      <section
        aria-labelledby="showcase-group-two"
        className="relative w-full bg-[#5B1F34] py-24 text-iso-ivory sm:py-28 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_28%,rgba(197,164,109,0.12)_0%,rgba(91,31,52,0)_58%),radial-gradient(ellipse_at_88%_78%,rgba(53,18,31,0.55)_0%,rgba(91,31,52,0)_62%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14">
          <div
            data-showcase-reveal=""
            className="mb-14 flex flex-col items-start justify-between gap-4 border-b border-iso-ivory/18 pb-7 lg:mb-16 lg:flex-row lg:items-end"
          >
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-gold uppercase">
                  {groupTwo.eyebrow}
                </span>
              </div>
              <h2
                id="showcase-group-two"
                className="font-display text-[clamp(2.4rem,4.6vw,4rem)] font-light leading-[1.02] text-iso-ivory"
              >
                {groupTwo.heading}
              </h2>
            </div>

            <p className="max-w-[24rem] font-display text-xl font-light italic text-iso-rose">
              {groupTwo.sub}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:items-start lg:gap-12">
            {renderModelCard(groupTwo.models[0], true, 'md:mt-8 lg:mt-12')}
            {renderModelCard(groupTwo.models[1], true)}
            {renderModelCard(groupTwo.models[2], true, 'md:mt-14 lg:mt-20')}
          </div>
        </div>
      </section>

      {/* 4. FULL-SCREEN SIGNATURE CAMPAIGN POSTER — Full-Bleed 100svh, Top-Safe Framing */}
      <section
        aria-label="The Signature Campaign"
        className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#1B070F]"
      >
        <button
          type="button"
          onClick={() => openSlide(signature.id)}
          aria-label={`Inspect ${signature.title} full-screen campaign`}
          className="group relative block h-full w-full text-left"
        >
          <img
            src={signature.src}
            alt={signature.alt}
            data-sig-full-parallax=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[58%_top] will-change-transform md:object-[center_top]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,rgba(18,5,10,0)_0%,rgba(18,5,10,0.72)_100%)]"
          />
          <div className="pointer-events-none absolute bottom-8 left-6 sm:bottom-12 sm:left-10 lg:left-14">
            <span className="block font-sans text-[0.5625rem] tracking-[0.3em] text-iso-gold uppercase">
              {signature.index} · {signature.eyebrow}
            </span>
            <span className="mt-1 block font-display text-3xl font-light italic text-iso-ivory sm:text-5xl">
              {signature.title}
            </span>
            <span className="mt-1 block font-sans text-[0.6875rem] font-light tracking-[0.18em] text-iso-ivory/78 uppercase">
              {signature.mood}
            </span>
          </div>
        </button>
      </section>

      {/* 5. MINIMAL CLOSING STATEMENT — Warm Ivory (#F4EEE7) */}
      <section className="w-full bg-iso-ivory py-20 text-center text-iso-charcoal sm:py-24">
        <div data-showcase-reveal="" className="mx-auto flex max-w-[40rem] flex-col items-center px-6">
          <span className="font-sans text-[0.625rem] font-medium tracking-[0.32em] text-iso-wine uppercase">
            ISO Model Showcase
          </span>
          <p className="mt-4 font-display text-3xl font-light italic text-iso-burgundy sm:text-5xl">
            Bold faces. Unmistakable colour.
          </p>
          <Link
            to="/collection"
            className="group mt-9 inline-flex items-center gap-3 border-b border-iso-gold pb-1.5 font-sans text-[0.625rem] font-medium tracking-[0.28em] text-iso-burgundy uppercase transition-colors duration-300 hover:text-iso-wine"
          >
            <span>Explore The Collection</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-iso-gold transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.35}
              aria-hidden="true"
            />
          </Link>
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
