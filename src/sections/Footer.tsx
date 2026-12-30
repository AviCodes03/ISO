import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ISO_BRAND } from '@/data/brand';
import { ISO_FOOTER } from '@/data/campaign';
import { ISO_COLLECTION } from '@/data/collection';
import { useCart } from '@/hooks/useCart';

const DISCOVER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'The ISO Edit', to: '/the-iso-edit' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'The Collection', to: '/#the-collection' },
] as const;

const CARE_ITEMS = [
  'Shipping & Returns',
  'Ingredient Policy',
  'Terms & Privacy',
  'Contact',
] as const;

/**
 * Editorial split-block ISO footer inspired by bold luxury house architecture:
 *   1. Wine (#742D42) 4-column directory block paired with obsidian-burgundy newsletter panel
 *   2. Compact meta row (dynamic copyright + signature line)
 *   3. Monumental full-width I · S · O wordmark band & wide-tracked tagline
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const { openCustomModal } = useCart();

  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setIsSubscribed(false);
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    if (!consent) {
      setIsSubscribed(false);
      setStatusMessage('Please confirm consent to receive ISO updates.');
      return;
    }

    setIsSubscribed(true);
    setStatusMessage('Thank you — you are on the list for ISO house notes.');
    setEmail('');
    setConsent(false);
  };

  return (
    <footer className="relative w-full overflow-x-clip bg-[#15060C] text-iso-ivory">
      {/* 1. Top Color-Blocked Split Band */}
      <div className="grid w-full grid-cols-1 lg:grid-cols-12">
        {/* LEFT: Rich Wine Navigation Block */}
        <div className="bg-iso-wine px-6 py-11 text-iso-ivory sm:px-10 sm:py-12 lg:col-span-7 lg:px-12 lg:py-14 xl:px-14">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:gap-x-6 xl:gap-x-8">
            {/* SHOP */}
            <nav aria-label="Shop shades">
              <h2 className="mb-4 font-sans text-[0.625rem] font-medium tracking-[0.22em] text-iso-gold uppercase">
                Shop
              </h2>
              <ul className="flex flex-col gap-2.5">
                {ISO_COLLECTION.shades.map((shade) => (
                  <li key={shade.id}>
                    <Link
                      to={`/product/${shade.id}`}
                      className="font-sans text-[0.6875rem] font-normal tracking-[0.14em] text-iso-ivory/90 uppercase transition-colors duration-300 hover:text-iso-gold"
                    >
                      {shade.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/collection"
                    className="font-sans text-[0.6875rem] font-medium tracking-[0.14em] text-iso-ivory uppercase underline underline-offset-4 transition-colors duration-300 hover:text-iso-gold"
                  >
                    Shop All
                  </Link>
                </li>
              </ul>
            </nav>

            {/* DISCOVER */}
            <nav aria-label="Discover ISO">
              <h2 className="mb-4 font-sans text-[0.625rem] font-medium tracking-[0.22em] text-iso-gold uppercase">
                Discover
              </h2>
              <ul className="flex flex-col gap-2.5">
                {DISCOVER_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="font-sans text-[0.6875rem] font-normal tracking-[0.14em] text-iso-ivory/90 uppercase transition-colors duration-300 hover:text-iso-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={openCustomModal}
                    className="cursor-pointer text-left font-sans text-[0.6875rem] font-normal tracking-[0.14em] text-iso-ivory/90 uppercase transition-colors duration-300 hover:text-iso-gold"
                  >
                    Custom Studio
                  </button>
                </li>
              </ul>
            </nav>

            {/* CLIENT CARE */}
            <div>
              <h2 className="mb-4 font-sans text-[0.625rem] font-medium tracking-[0.22em] text-iso-gold uppercase">
                Client Care
              </h2>
              <ul className="flex flex-col gap-2.5">
                {CARE_ITEMS.map((label) => (
                  <li
                    key={label}
                    className="font-sans text-[0.6875rem] font-normal tracking-[0.14em] text-iso-ivory/65 uppercase"
                  >
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            {/* SOCIALS (honest placeholders — no fabricated URLs) */}
            <div>
              <h2 className="mb-4 font-sans text-[0.625rem] font-medium tracking-[0.22em] text-iso-gold uppercase">
                Socials
              </h2>
              <ul className="flex flex-col gap-2.5">
                {ISO_FOOTER.socialPlaceholders.map((item) => (
                  <li
                    key={item.label}
                    className="flex flex-wrap items-center gap-2 font-sans text-[0.6875rem] font-normal tracking-[0.14em] text-iso-ivory/75 uppercase"
                  >
                    <span>{item.label}</span>
                    <span className="text-[0.5625rem] tracking-[0.16em] text-iso-gold/75">
                      · {item.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* RIGHT: Obsidian Burgundy Newsletter Panel */}
        <div className="flex flex-col justify-center bg-[#15060C] px-6 py-11 sm:px-10 sm:py-12 lg:col-span-5 lg:px-10 lg:py-14 xl:px-14">
          <h2 className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-medium tracking-[0.06em] leading-none text-iso-ivory uppercase">
            Keep Up With ISO
          </h2>

          <p className="mt-3 font-sans text-xs font-light tracking-[0.04em] text-iso-ivory/68">
            First access to new shades, limited campaigns, and house notes.
          </p>

          <form onSubmit={handleSubscribe} noValidate className="mt-6 flex flex-col gap-3.5">
            <div className="flex w-full flex-col sm:flex-row">
              <label htmlFor="iso-footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="iso-footer-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (statusMessage) {
                    setStatusMessage(null);
                  }
                }}
                placeholder="EMAIL ADDRESS"
                className="h-11 flex-1 border border-iso-ivory/20 bg-iso-ivory/[0.06] px-4 font-sans text-[0.6875rem] tracking-[0.16em] text-iso-ivory placeholder:text-iso-ivory/40 focus:border-iso-gold focus:outline-none sm:border-r-0"
              />
              <button
                type="submit"
                className="h-11 shrink-0 cursor-pointer bg-iso-wine px-7 font-sans text-[0.6875rem] font-medium tracking-[0.22em] text-iso-ivory uppercase transition-colors duration-300 hover:bg-iso-gold hover:text-iso-burgundy"
              >
                Subscribe
              </button>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked);
                  if (statusMessage) {
                    setStatusMessage(null);
                  }
                }}
                className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#C6A46A]"
              />
              <span className="font-sans text-[0.625rem] font-light leading-[1.55] tracking-[0.08em] text-iso-ivory/58 uppercase">
                Yes, email me new editions and updates from ISO. I can unsubscribe at any time.
              </span>
            </label>

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className={`font-sans text-[0.6875rem] font-light ${
                  isSubscribed ? 'text-iso-gold' : 'text-iso-rose'
                }`}
              >
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* 2. Compact Legal & Signature Row */}
      <div className="flex flex-col items-start justify-between gap-2 border-t border-iso-ivory/8 bg-[#120409] px-6 py-4 sm:flex-row sm:items-center sm:px-10 lg:px-12 xl:px-14">
        <p className="font-sans text-[0.625rem] font-light tracking-[0.2em] text-iso-ivory/48 uppercase">
          © {currentYear} {ISO_BRAND.name}. All rights reserved.
        </p>

        <p className="font-sans text-[0.625rem] font-light tracking-[0.24em] text-iso-gold/75 uppercase">
          {ISO_BRAND.tagline}
        </p>
      </div>

      {/* 3. Monumental Oversized Wordmark Band */}
      <div
        aria-hidden="true"
        className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,rgba(74,30,45,0.28)_0%,rgba(16,5,9,1)_72%)] px-4 pt-6 pb-8 select-none sm:px-8 sm:pt-8 sm:pb-10"
      >
        <div className="flex w-full items-center justify-center gap-[4vw] font-display text-[clamp(6.8rem,26vw,22rem)] font-medium italic leading-[0.8] tracking-[0.06em] text-iso-ivory/[0.14] sm:gap-[6vw]">
          <span>I</span>
          <span className="h-[clamp(0.65rem,2vw,1.6rem)] w-[clamp(0.65rem,2vw,1.6rem)] bg-iso-ivory/[0.14]" />
          <span>S</span>
          <span className="h-[clamp(0.65rem,2vw,1.6rem)] w-[clamp(0.65rem,2vw,1.6rem)] bg-iso-ivory/[0.14]" />
          <span>O</span>
        </div>

        <div className="mt-4 flex w-full max-w-[1440px] items-center justify-between px-2 font-sans text-[clamp(0.55rem,1.5vw,1.35rem)] font-normal tracking-[0.36em] text-iso-ivory/[0.18] uppercase sm:mt-6 sm:tracking-[0.55em]">
          <span>Colour</span>
          <span>That</span>
          <span>Speaks</span>
        </div>
      </div>
    </footer>
  );
}
