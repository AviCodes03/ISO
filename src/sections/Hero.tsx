import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { ISO_BRAND, LUXURY_EASE } from '@/data/brand';
import { ScrollIndicator } from '@/components/ScrollIndicator';

/**
 * Homepage Hero — Full-viewport cinematic looping campaign video.
 * - Starts muted for browser autoplay compliance and loops while visible.
 * - Automatically pauses & stops audio when scrolled out of view or tab is hidden.
 * - Automatically resumes looping when returning to the Hero.
 * - Single elegant Mute/Unmute button at bottom-left (no Skip, no Play/Pause).
 * - Respects prefers-reduced-motion by showing the official campaign poster instead.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isMuted, setIsMuted] = useState(true);
  const [hasUserUnmuted, setHasUserUnmuted] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const inViewRef = useRef(true);

  const syncPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion || videoError) {
      return;
    }

    const shouldPlay = inViewRef.current && !document.hidden;

    if (shouldPlay) {
      // Only keep audio active after deliberate user unmute while Hero is visible
      video.muted = !hasUserUnmuted;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser blocks unmuted resume, gracefully fall back to muted loop
          video.muted = true;
          setIsMuted(true);
          video.play().catch(() => {});
        });
      }
    } else {
      video.pause();
      video.muted = true;
    }
  }, [prefersReducedMotion, videoError, hasUserUnmuted]);

  // Observe Hero viewport visibility to pause/stop audio offscreen and resume when returning
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion || videoError) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inViewRef.current = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.15 },
    );

    observer.observe(section);

    const handleVisibilityChange = () => syncPlayback();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Kick off initial muted loop cleanly
    syncPlayback();

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion, videoError, syncPlayback]);

  // Pause & clean up video on unmount (e.g. route navigation to /our-story or /the-iso-edit)
  useEffect(() => {
    const video = videoRef.current;
    return () => {
      if (video) {
        video.pause();
        video.muted = true;
      }
    };
  }, []);

  const handleToggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion || videoError) {
      return;
    }

    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    setHasUserUnmuted(!nextMuted);
    video.muted = nextMuted;

    if (!nextMuted && video.paused && inViewRef.current) {
      video.play().catch(() => {});
    }
  }, [isMuted, prefersReducedMotion, videoError]);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="ISO campaign hero"
      className="relative flex min-h-svh w-full flex-col justify-end overflow-hidden bg-[#090609] text-[#F8F1F2] lg:justify-center"
    >
      {/* Full-viewport looping campaign video with official poster fallback */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#090609]">
        <img
          src={ISO_BRAND.heroPoster}
          alt="ISO luxury lipstick campaign portrait featuring deep burgundy lips against a dark burgundy backdrop"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[56%_14%] transition-opacity duration-700 sm:object-[60%_16%] lg:object-center ${
            !prefersReducedMotion && videoReady && !videoError ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {!prefersReducedMotion && !videoError && (
          <video
            ref={videoRef}
            src={ISO_BRAND.heroVideo}
            poster={ISO_BRAND.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoError(true)}
            className="h-full w-full object-cover object-center"
          />
        )}

        {/* Restrained edge scrims strictly preserving legibility & seamless transition into dark canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(9,6,9,0.72)_0%,rgba(9,6,9,0.32)_30%,rgba(9,6,9,0)_52%)] lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(9,6,9,0.48)_0%,rgba(9,6,9,0)_24%,rgba(9,6,9,0.1)_52%,rgba(9,6,9,0.78)_80%,rgba(9,6,9,0.96)_100%)] lg:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(9,6,9,0.58)_0%,rgba(9,6,9,0)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(9,6,9,0)_0%,rgba(9,6,9,0.92)_100%)]"
        />
      </div>

      {/* Minimal ISO Branding Only — video remains the main attraction */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col items-start px-6 pt-32 pb-28 sm:px-10 sm:pb-32 lg:px-14 lg:py-28">
        <div className="flex max-w-md flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: LUXURY_EASE }}
            className="mb-4 flex items-center gap-3.5 sm:mb-5"
          >
            <span aria-hidden="true" className="h-px w-8 bg-iso-gold/85" />
            <span className="font-sans text-[0.625rem] font-normal tracking-[0.3em] text-iso-gold uppercase sm:text-[0.6875rem]">
              {ISO_BRAND.heroEyebrow}
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: '24%' }}
              animate={{ opacity: 1, y: '0%' }}
              transition={{ duration: 1.05, delay: 0.3, ease: LUXURY_EASE }}
              className="font-display text-[clamp(4.5rem,15vw,10rem)] font-light leading-[0.86] tracking-[0.2em] text-iso-ivory select-none"
            >
              {ISO_BRAND.name}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.46, ease: LUXURY_EASE }}
            className="mt-4 font-sans text-xs font-light tracking-[0.34em] text-iso-ivory/90 uppercase sm:mt-5 sm:text-[0.8125rem]"
          >
            {ISO_BRAND.tagline}
          </motion.p>
        </div>
      </div>

      {/* Single elegant bottom-left Mute / Unmute control */}
      {!prefersReducedMotion && !videoError && (
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute campaign video' : 'Mute campaign video'}
          aria-pressed={!isMuted}
          className="absolute bottom-6 left-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-iso-ivory/35 bg-[#16050B]/40 text-iso-ivory/90 backdrop-blur-sm transition-colors duration-300 hover:border-iso-gold hover:text-iso-gold focus-visible:border-iso-gold sm:bottom-9 sm:left-10"
        >
          {isMuted ? (
            <VolumeX className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.3} aria-hidden="true" />
          ) : (
            <Volume2 className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.3} aria-hidden="true" />
          )}
        </button>
      )}

      <ScrollIndicator className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 sm:bottom-9" />
    </section>
  );
}
