import { ISO_BRAND } from '@/data/brand';
import { ISO_FOOTER } from '@/data/campaign';

/**
 * Phase 6 — Section 3: FOOTER
 * Restrained luxury editorial footer with dynamic copyright year,
 * functional section anchors, and clearly marked social placeholders (no invented URLs).
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-x-clip border-t border-iso-gold/25 bg-[#1F0A12] text-iso-ivory">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-20 pb-12 sm:px-10 sm:pt-24 lg:px-14">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
          {/* Left: Wordmark & Tagline */}
          <div className="flex flex-col items-start md:col-span-5">
            <a
              href="#top"
              className="font-display text-4xl font-light tracking-[0.28em] text-iso-ivory transition-opacity duration-300 hover:opacity-75 sm:text-5xl"
              aria-label="ISO — Return to top"
            >
              {ISO_BRAND.name}
            </a>

            <p className="mt-4 font-sans text-[0.6875rem] font-normal tracking-[0.34em] text-iso-gold uppercase">
              {ISO_BRAND.tagline}
            </p>

            <p className="mt-6 max-w-[24rem] font-sans text-[0.875rem] font-light leading-[1.78] text-iso-ivory/62">
              {ISO_FOOTER.houseNote}
            </p>
          </div>

          {/* Centre: Functional Internal Section Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-col items-start md:col-span-4 md:pl-8"
          >
            <h2 className="mb-6 font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-gold/90 uppercase">
              {ISO_FOOTER.navHeading}
            </h2>

            <ul className="flex flex-col gap-3.5">
              {ISO_FOOTER.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group relative inline-flex py-0.5 font-sans text-xs font-light tracking-[0.22em] text-iso-ivory/75 uppercase transition-colors duration-300 hover:text-iso-ivory focus-visible:text-iso-gold"
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-iso-gold/80 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Social Placeholders (no fabricated account URLs) */}
          <div className="flex flex-col items-start md:col-span-3">
            <h2 className="mb-6 font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-gold/90 uppercase">
              {ISO_FOOTER.socialHeading}
            </h2>

            <ul className="flex flex-col gap-3.5">
              {ISO_FOOTER.socialPlaceholders.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3 font-sans text-xs font-light tracking-[0.2em] text-iso-ivory/50 uppercase"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="h-px w-3 bg-iso-ivory/20" />
                  <span className="text-[0.5625rem] tracking-[0.22em] text-iso-rose/70">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Brand Mark */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-iso-ivory/10 pt-8 sm:mt-20 sm:flex-row sm:items-center">
          <p className="font-sans text-[0.6875rem] font-light tracking-[0.2em] text-iso-ivory/50 uppercase">
            © {currentYear} {ISO_BRAND.name}. All rights reserved.
          </p>

          <p className="font-sans text-[0.625rem] font-light tracking-[0.26em] text-iso-gold/75 uppercase">
            Signature Edition
          </p>
        </div>
      </div>
    </footer>
  );
}
