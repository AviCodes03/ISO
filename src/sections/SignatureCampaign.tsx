import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { gsap } from '@/animations/gsapConfig';
import { ISO_COLLECTION, formatINR } from '@/data/collection';
import { HERO_LIPSTICK_METRICS } from '@/components/HeroLipstickLayers';

/**
 * SECTION 03 — SIGNATURE CAMPAIGN
 * Full-screen luxury campaign featuring the exact Hero model poster (iso-campaign-poster.webp)
 * with the transparent layered ISO Signature Burgundy lipstick floating on the left,
 * paired with smooth ScrollTrigger parallax, depth entrance, and subtle hover polish.
 */
export function SignatureCampaign() {
  const sectionRef = useRef<HTMLElement>(null);
  const signature = ISO_COLLECTION.shades[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Model campaign photograph — smooth cinematic reveal + scrubbed depth parallax
        gsap.fromTo(
          '[data-sig-model]',
          { scale: 1.09, yPercent: -3 },
          {
            scale: 1.02,
            yPercent: 3.5,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          },
        );

        // 2. Signature lipstick — graceful entrance glide + subtle vertical counter-parallax
        gsap.from('[data-sig-lipstick-enter]', {
          opacity: 0,
          x: -40,
          y: 28,
          rotation: -6,
          scale: 0.9,
          duration: 1.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        });

        gsap.fromTo(
          '[data-sig-lipstick-float]',
          { y: 24, rotation: -2.2 },
          {
            y: -26,
            rotation: 1.8,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          },
        );

        // 3. Staggered subtle reveal for product typography below the lipstick
        gsap.from('[data-sig-copy]', {
          opacity: 0,
          y: 18,
          duration: 0.9,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            once: true,
          },
        });

        // 4. Subtle metallic specular sweep across the dark burgundy casing
        gsap.fromTo(
          '[data-sig-sheen]',
          { xPercent: -120, opacity: 0.05 },
          {
            xPercent: 180,
            opacity: 0.36,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          },
        );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="signature-campaign"
      aria-labelledby="signature-campaign-heading"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#090609] text-[#F8F1F2] lg:justify-center"
    >
      {/* Full-screen model campaign photograph */}
      <img
        src="/images/iso-campaign-poster.webp"
        alt="ISO Signature Burgundy campaign portrait"
        data-sig-model=""
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[56%_14%] will-change-transform lg:object-[70%_20%]"
      />

      {/* Directional dark almost-black & deep burgundy veil for left-side legibility — keeps model unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(9,6,9,0.22)_0%,rgba(9,6,9,0.06)_36%,rgba(9,6,9,0.8)_66%,rgba(9,6,9,0.96)_100%)] lg:bg-[linear-gradient(90deg,rgba(9,6,9,0.9)_0%,rgba(74,7,29,0.44)_28%,rgba(9,6,9,0.12)_50%,rgba(9,6,9,0)_68%)]"
      />

      {/* Delicate top champagne-gold hairline transition from DarkFormulaExperience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#C6A46A]/32"
      />

      {/* Left-side Signature Burgundy Lipstick + Editorial Details */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1520px] px-6 pb-10 pt-[42svh] sm:px-10 sm:pb-14 lg:px-16 lg:py-16 xl:px-24">
        <div className="flex flex-row items-end gap-6 sm:flex-col sm:items-start sm:gap-0">
          {/* Transparent Layered ISO Signature Lipstick */}
          <div data-sig-lipstick-enter="" className="shrink-0 will-change-transform sm:ml-4">
            <div data-sig-lipstick-float="" className="group relative will-change-transform">
              <div
                role="img"
                aria-label="ISO Signature Burgundy lacquered lipstick with brushed antique-gold collar and deep wine bullet"
                style={{ aspectRatio: HERO_LIPSTICK_METRICS.aspectRatio }}
                className="relative h-[clamp(185px,29svh,250px)] w-auto select-none transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:-translate-y-2 group-hover:scale-[1.035] sm:h-[clamp(260px,46svh,440px)]"
              >
                {/* Soft ambient shadow grounding the product inside the dark studio space */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[2.5%] left-1/2 h-[6%] w-[96%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(8,2,5,0.72)_0%,rgba(8,2,5,0)_74%)] blur-[6px]"
                />

                {/* Bullet layer (clipped behind brushed antique-gold collar) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[62.5%] overflow-hidden"
                >
                  <img
                    src="/images/iso-lipstick-bullet.png"
                    alt=""
                    draggable={false}
                    className="block h-[70.756%] w-full object-fill"
                  />
                </div>

                {/* Lacquered deep burgundy base + brushed antique-gold collar */}
                <img
                  src="/images/iso-lipstick-base.png"
                  alt=""
                  draggable={false}
                  className="pointer-events-none absolute top-[29.2%] left-0 z-20 block h-[70.8%] w-full object-fill drop-shadow-[0_24px_38px_rgba(10,2,6,0.68)]"
                />

                {/* Subtle scroll-linked metallic specular glint across casing */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[6%] top-[30%] bottom-[1%] z-20 overflow-hidden"
                >
                  <div
                    data-sig-sheen=""
                    className="h-full w-[42%] bg-[linear-gradient(90deg,rgba(244,238,231,0)_0%,rgba(244,238,231,0.28)_50%,rgba(197,164,109,0.16)_62%,rgba(244,238,231,0)_100%)] will-change-transform"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Directly Below Lipstick */}
          <div className="flex flex-col items-start pb-1 sm:mt-7 sm:pb-0 lg:mt-8">
            <div data-sig-copy="" className="mb-2 flex items-center gap-3 sm:mb-2.5">
              <span aria-hidden="true" className="h-px w-6 bg-iso-gold sm:w-8" />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-gold uppercase">
                Signature No. {signature.index}
              </span>
            </div>

            <h2
              id="signature-campaign-heading"
              data-sig-copy=""
              className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.04] tracking-[-0.01em] text-iso-ivory"
            >
              {signature.name}
            </h2>

            <p
              data-sig-copy=""
              className="mt-1.5 font-sans text-[0.6875rem] font-light tracking-[0.2em] text-iso-ivory/75 uppercase"
            >
              {signature.shadeLabel}
            </p>

            <span
              data-sig-copy=""
              className="mt-2.5 font-sans text-sm font-normal tracking-[0.08em] text-iso-gold sm:mt-3"
            >
              {formatINR(signature.price)}
            </span>

            <div data-sig-copy="" className="mt-5 sm:mt-6">
              <Link
                to="/product/signature-burgundy"
                className="group/cta relative inline-flex items-center gap-3 pb-1.5 font-sans text-[0.625rem] font-medium tracking-[0.28em] text-iso-ivory uppercase transition-colors duration-300 hover:text-iso-gold"
              >
                <span>Discover The Shade</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-iso-gold transition-transform duration-300 group-hover/cta:translate-x-1"
                  strokeWidth={1.35}
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-iso-gold/60 transition-colors duration-300 group-hover/cta:bg-iso-gold"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
