import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';

export const INTRO_SESSION_KEY = 'iso-intro-seen-v1';
const CONTROLS_HIDE_DELAY_MS = 2200;

const INTRO_POSTER_SRC = '/images/iso-campaign-poster.webp';

export interface IntroVideoProps {
  /** Path to the campaign MP4 video asset */
  src?: string;
  /** Path to the official campaign poster image shown before playback */
  poster?: string;
  /** sessionStorage key controlling once-per-session display */
  sessionKey?: string;
  /** Notifies parent when the intro overlay is dismissed (via end, skip, or error) */
  onComplete?: (reason: 'ended' | 'skipped' | 'error') => void;
}

export function hasSeenIntro(key: string = INTRO_SESSION_KEY): boolean {
  if (typeof window === 'undefined') {
    return true;
  }
  try {
    return window.sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen(key: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.sessionStorage.setItem(key, '1');
  } catch {
    // Ignore restricted sessionStorage environments gracefully
  }
}

/**
 * Full-screen click-to-play cinematic campaign intro overlay.
 * - Does NOT autoplay — opens on a cinematic video cover with a central PLAY button.
 * - Clicking PLAY starts immediately from 0:00 with audio enabled so the opening hook plays.
 * - Top-right SKIP INTRO, bottom-left Mute/Unmute, and auto-hiding central Play/Pause.
 * - Supports Escape key to skip, shows once per session, and respects prefers-reduced-motion.
 */
export function IntroVideo({
  src = '/videos/iso-campaign-intro.mp4',
  poster = INTRO_POSTER_SRC,
  sessionKey = INTRO_SESSION_KEY,
  onComplete,
}: IntroVideoProps) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimerRef = useRef<number | null>(null);
  const hasStartedRef = useRef<boolean>(false);

  const [isVisible, setIsVisible] = useState<boolean>(() => !hasSeenIntro(sessionKey));
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [controlsVisible, setControlsVisible] = useState<boolean>(true);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleControlsHide = useCallback(() => {
    clearHideTimer();
    hideTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
    }, CONTROLS_HIDE_DELAY_MS);
  }, [clearHideTimer]);

  const revealControls = useCallback(() => {
    setControlsVisible(true);
    if (isPlaying) {
      scheduleControlsHide();
    } else {
      clearHideTimer();
    }
  }, [isPlaying, scheduleControlsHide, clearHideTimer]);

  const finishIntro = useCallback(
    (reason: 'ended' | 'skipped' | 'error') => {
      clearHideTimer();
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.muted = true;
      }
      setIsPlaying(false);
      markIntroSeen(sessionKey);
      setIsVisible(false);
      onComplete?.(reason);
    },
    [clearHideTimer, sessionKey, onComplete],
  );

  const togglePlayPause = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (video.paused || video.ended) {
      // Explicit first click always starts cleanly from 0:00 with sound enabled
      if (!hasStartedRef.current || video.ended) {
        video.currentTime = 0;
        video.muted = false;
        setIsMuted(false);
        hasStartedRef.current = true;
        setHasStarted(true);
      }

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setControlsVisible(true);
            scheduleControlsHide();
          })
          .catch(() => {
            setIsPlaying(false);
            setControlsVisible(true);
          });
      }
    } else {
      video.pause();
      setIsPlaying(false);
      setControlsVisible(true);
      clearHideTimer();
    }
  }, [scheduleControlsHide, clearHideTimer]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    revealControls();
  }, [revealControls]);

  // Synchronize React state with native video events & clean up cleanly on unmount
  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const video = videoRef.current;
    if (!video) {
      return;
    }

    const handlePlay = () => {
      setIsPlaying(true);
      scheduleControlsHide();
    };
    const handlePause = () => {
      setIsPlaying(false);
      setControlsVisible(true);
      clearHideTimer();
    };
    const handleEnded = () => {
      finishIntro('ended');
    };
    const handleError = () => {
      // Missing or unplayable file — dismiss intro cleanly so site remains accessible
      finishIntro('error');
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
  }, [isVisible, finishIntro, scheduleControlsHide, clearHideTimer]);

  // Lock background scroll and allow Escape key to skip intro
  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        finishIntro('skipped');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVisible, finishIntro]);

  useEffect(() => clearHideTimer, [clearHideTimer]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="ISO campaign film intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.85,
            ease: LUXURY_EASE,
          }}
          onMouseMove={revealControls}
          onTouchStart={revealControls}
          className="fixed inset-0 z-[100] h-svh w-full overflow-hidden bg-[#0E0408]"
        >
          {/* Full-viewport edge-to-edge campaign video cover (no autoplay) */}
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            playsInline
            preload="auto"
            onClick={togglePlayPause}
            className="h-full w-full cursor-pointer object-cover"
          />

          {/* Official supplied campaign poster overlay before first play */}
          {!hasStarted && (
            <img
              src={poster}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[56%_14%] sm:object-[60%_16%] lg:object-center"
            />
          )}

          {/* Subtle luxury dark vignette while paused on cover for depth & legibility */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(44,16,27,0.22)_0%,rgba(14,4,8,0.68)_100%)] transition-opacity duration-700 ${
              isPlaying ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Top & bottom subtle edge vignettes for control legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(14,4,8,0.58)_0%,rgba(14,4,8,0)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(0deg,rgba(14,4,8,0.58)_0%,rgba(14,4,8,0)_100%)]"
          />

          {/* Top-right: SKIP INTRO */}
          <button
            type="button"
            onClick={() => finishIntro('skipped')}
            aria-label="Skip intro video and enter website"
            className="group absolute top-6 right-6 z-20 inline-flex items-center pb-1.5 font-sans text-[0.6875rem] font-normal tracking-[0.28em] text-iso-ivory/90 uppercase transition-colors duration-300 hover:text-iso-gold focus-visible:text-iso-gold sm:top-9 sm:right-10"
          >
            <span>Skip Intro</span>
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 left-0 h-px bg-iso-ivory/40 transition-colors duration-300 group-hover:bg-iso-gold"
            />
          </button>

          {/* Exact centre: Prominent circular PLAY / PAUSE control */}
          <button
            type="button"
            onClick={togglePlayPause}
            onFocus={revealControls}
            aria-label={
              isPlaying
                ? 'Pause intro video'
                : hasStarted
                  ? 'Resume intro video'
                  : 'Play campaign film with sound'
            }
            className={`group absolute top-1/2 left-1/2 z-20 inline-flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-iso-ivory/45 bg-[#0E0408]/45 text-iso-ivory backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-iso-gold hover:bg-[#0E0408]/65 hover:text-iso-gold focus-visible:opacity-100 sm:h-24 sm:w-24 ${
              controlsVisible || !isPlaying
                ? 'scale-100 opacity-100'
                : 'pointer-events-none scale-95 opacity-0'
            }`}
          >
            {isPlaying ? (
              <Pause className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.2} aria-hidden="true" />
            ) : (
              <Play
                className="h-6 w-6 translate-x-[2px] sm:h-7 sm:w-7"
                strokeWidth={1.2}
                aria-hidden="true"
              />
            )}
          </button>

          {/* Bottom-left: Mute / Unmute control */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute intro video' : 'Mute intro video'}
            aria-pressed={!isMuted}
            className="absolute bottom-6 left-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-iso-ivory/30 bg-[#0E0408]/45 text-iso-ivory/90 backdrop-blur-sm transition-colors duration-300 hover:border-iso-gold hover:text-iso-gold sm:bottom-9 sm:left-10"
          >
            {isMuted ? (
              <VolumeX className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.3} aria-hidden="true" />
            ) : (
              <Volume2 className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.3} aria-hidden="true" />
            )}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
