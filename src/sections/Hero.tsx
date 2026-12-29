import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { ISO_BRAND, LUXURY_EASE } from '@/data/brand';
import { ScrollIndicator } from '@/components/ScrollIndicator';

const HERO_VIDEO_SRC = '/videos/iso-campaign-intro.mp4';
const HERO_POSTER_SRC = '/images/iso-campaign-poster.webp';

interface HeroProps {
  /** Ensures Hero video never plays or outputs audio while the Intro overlay is active */
  isIntroActive?: boolean;
}

/**
 * Full-screen luxury editorial campaign hero.
 * Opens on the official supplied 16:9 poster image with left-aligned ISO branding.
 * Smoothly transitions into /videos/iso-campaign-intro.mp4 (with sound) on PLAY CAMPAIGN,
 * and returns cleanly to the official poster when playback ends for repeated replay.
 */
export function Hero({ isIntroActive = false }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasActivePlayback, setHasActivePlayback] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [videoError, setVideoError] = useState(false);

  // Strictly guarantee Hero video is paused and silent whenever the Intro overlay is active
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isIntroActive) {
      return;
    }
    video.pause();
    video.muted = true;
    setIsPlaying(false);
    setHasActivePlayback(false);
  }, [isIntroActive]);

  // Synchronize React state with native Hero video events
  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const handlePlay = () => {
      setIsPlaying(true);
      setHasActivePlayback(true);
    };
    const handlePause = () => {
      setIsPlaying(false);
    };
    const handleEnded = () => {
      setIsPlaying(false);
      // Smoothly return to the official supplied poster after playback completes
      setHasActivePlayback(false);
      video.currentTime = 0;
    };
    const handleError = () => {
      setVideoError(true);
      setIsPlaying(false);
      setHasActivePlayback(false);
    };
    const handleVolumeChange = () => {
      setIsMuted(video.muted || video.volume === 0);
    };

    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('error', handleError);
    video.addEventListener('volumechange', handleVolumeChange);

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('error', handleError);
      video.removeEventListener('volumechange', handleVolumeChange);
    };
  }, []);

  const handlePlayCampaign = useCallback(() => {
    const video = videoRef.current;
    if (!video || isIntroActive || videoError) {
      return;
    }

    if (video.paused || video.ended) {
      // Starting fresh or replaying always begins cleanly from 0:00 with audio enabled
      if (!hasActivePlayback || video.ended) {
        video.currentTime = 0;
        video.muted = false;
        setIsMuted(false);
      } else {
        video.muted = isMuted;
      }

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setHasActivePlayback(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [isIntroActive, videoError, hasActivePlayback, isMuted]);

  const handleToggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  }, []);

  return (
    <section
      id="top"
      aria-label="ISO campaign hero"
      className="relative flex min-h-svh w-full flex-col justify-end overflow-hidden bg-[#16050B] text-iso-ivory lg:justify-center"
    >
      {/* Full-bleed Campaign Video & Official Poster Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#16050B]">
        {!videoError && (
          <video
            ref={videoRef}
            src={HERO_VIDEO_SRC}
            poster={HERO_POSTER_SRC}
            playsInline
            preload="auto"
            loop={false}
            muted={isMuted}
            className="h-full w-full object-cover object-center"
          />
        )}

        {/* Official Supplied Campaign Poster — preserved verbatim, fades cleanly during playback & restores on end */}
        <AnimatePresence>
          {(!hasActivePlayback || videoError) && (
            <motion.img
              key="iso-hero-poster"
              src={HERO_POSTER_SRC}
              alt="ISO luxury lipstick campaign portrait featuring deep burgundy lips against a dark burgundy backdrop"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[56%_14%] sm:object-[60%_16%] lg:object-center"
            />
          )}
        </AnimatePresence>

        {/* Minimal edge scrims strictly to protect legibility without altering the model */}
        {/* Desktop: delicate feather confined to the left negative space */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(22,5,11,0.72)_0%,rgba(22,5,11,0.34)_30%,rgba(22,5,11,0)_52%)] lg:block"
        />
        {/* Mobile & portrait tablet: lower-frame vignette preserving the model's face above */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(22,5,11,0.42)_0%,rgba(22,5,11,0)_24%,rgba(22,5,11,0.12)_48%,rgba(22,5,11,0.78)_74%,rgba(22,5,11,0.95)_100%)] lg:hidden"
        />
        {/* Subtle top vignette for seamless transparent Navbar integration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(22,5,11,0.52)_0%,rgba(22,5,11,0)_100%)]"
        />
      </div>

      {/* Left-Side Editorial ISO Branding (keeps model's face completely unobstructed) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col items-start px-6 pt-32 pb-28 sm:px-10 sm:pb-32 lg:px-14 lg:py-28">
        <div className="flex max-w-md flex-col items-start lg:max-w-[26rem]">
          {/* 1. Small gold eyebrow text at top */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
            className="mb-5 flex items-center gap-3.5 sm:mb-6"
          >
            <span aria-hidden="true" className="h-px w-8 bg-iso-gold/85" />
            <span className="font-sans text-[0.625rem] font-normal tracking-[0.3em] text-iso-gold uppercase sm:text-[0.6875rem]">
              {ISO_BRAND.heroEyebrow}
            </span>
          </motion.div>

          {/* 2. Large elegant ISO wordmark in Cormorant Garamond */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: '24%' }}
              animate={{ opacity: 1, y: '0%' }}
              transition={{ duration: 1.1, delay: 0.34, ease: LUXURY_EASE }}
              className="font-display text-[clamp(4.5rem,16vw,10.5rem)] font-light leading-[0.86] tracking-[0.2em] text-iso-ivory select-none"
            >
              {ISO_BRAND.name}
            </motion.h1>
          </div>

          {/* 3. Tagline underneath in refined uppercase DM Sans */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.52, ease: LUXURY_EASE }}
            className="mt-4 font-sans text-xs font-light tracking-[0.34em] text-iso-ivory/92 uppercase sm:mt-5 sm:text-[0.8125rem]"
          >
            {ISO_BRAND.tagline}
          </motion.p>

          {/* 4. Subtle antique-gold horizontal divider */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.64, ease: LUXURY_EASE }}
            className="my-6 h-px w-16 origin-left bg-iso-gold/80 sm:my-7"
          />

          {/* 5. Primary CTA: DISCOVER THE COLLECTION + Secondary CTA: PLAY CAMPAIGN */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.74, ease: LUXURY_EASE }}
            className="flex flex-col items-start gap-5"
          >
            <a
              href={ISO_BRAND.ctaHref}
              className="group relative inline-flex items-center gap-4 pb-2 font-sans text-[0.6875rem] font-medium tracking-[0.26em] text-iso-ivory uppercase transition-colors duration-300 hover:text-iso-gold focus-visible:text-iso-gold sm:text-xs"
            >
              <span>{ISO_BRAND.ctaLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-iso-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                strokeWidth={1.35}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-px bg-iso-ivory/35"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-iso-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </a>

            {!isIntroActive && !videoError && (
              <button
                type="button"
                onClick={handlePlayCampaign}
                aria-label={isPlaying ? 'Pause campaign film' : 'Play campaign film with sound'}
                className="group inline-flex items-center gap-3.5 font-sans text-[0.6875rem] font-normal tracking-[0.26em] text-iso-gold uppercase transition-colors duration-300 hover:text-iso-ivory focus-visible:text-iso-ivory sm:text-xs"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-iso-gold/70 transition-colors duration-300 group-hover:border-iso-ivory">
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
                  ) : (
                    <Play
                      className="h-3.5 w-3.5 translate-x-[0.5px]"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span>{isPlaying ? 'Pause' : 'Play Campaign'}</span>
              </button>
            )}
          </motion.div>
        </div>
      </div>

      {/* Bottom-right subtle Mute / Unmute control while campaign video is active */}
      {!isIntroActive && !videoError && hasActivePlayback && (
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute campaign film' : 'Mute campaign film'}
          aria-pressed={!isMuted}
          className="absolute right-6 bottom-6 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-iso-ivory/30 bg-[#16050B]/45 text-iso-ivory/90 backdrop-blur-sm transition-colors duration-300 hover:border-iso-gold hover:text-iso-gold sm:right-10 sm:bottom-9"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" strokeWidth={1.3} aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" strokeWidth={1.3} aria-hidden="true" />
          )}
        </motion.button>
      )}

      {/* Bottom Scroll Indicator */}
      <ScrollIndicator className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 sm:bottom-9" />
    </section>
  );
}
