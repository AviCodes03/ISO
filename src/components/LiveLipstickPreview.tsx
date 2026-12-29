import { HERO_LIPSTICK_METRICS } from './HeroLipstickLayers';

interface LiveLipstickPreviewProps {
  /** Selected bullet shade in #RRGGBB format */
  hex: string;
  /** Accessible alt description for the open lipstick preview */
  alt?: string;
  className?: string;
  /** Whether to render a subtle contact shadow beneath the base */
  showShadow?: boolean;
}

/**
 * Live photorealistic lipstick preview reusing the exact extracted Hero transparent PNG layers:
 *   - iso-lipstick-bullet.png (grayscale luminance + alpha-masked hex tint preserves real wax texture)
 *   - iso-lipstick-base.png   (unchanged lacquered burgundy base & brushed antique-gold collar)
 *
 * Only the lipstick bullet pigment changes; packaging, gold collar, shadows, and lighting stay identical.
 */
export function LiveLipstickPreview({
  hex,
  alt = 'Live preview of custom ISO lipstick shade',
  className = '',
  showShadow = true,
}: LiveLipstickPreviewProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      style={{ aspectRatio: HERO_LIPSTICK_METRICS.aspectRatio }}
      className={`relative select-none ${className}`}
    >
      {/* Subtle contact shadow */}
      {showShadow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[2.5%] left-1/2 h-[5%] w-[88%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(14,4,9,0.52)_0%,rgba(14,4,9,0)_74%)] blur-[5px]"
        />
      )}

      {/* Bullet layer (strictly behind brushed antique-gold collar) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[62.5%] overflow-hidden"
      >
        <div className="relative isolate h-[70.756%] w-full">
          {/* Neutralized real photographic velvet-satin luminance base */}
          <img
            src="/images/iso-lipstick-bullet.png"
            alt=""
            draggable={false}
            className="block h-full w-full object-fill [filter:grayscale(1)_contrast(1.06)_brightness(1.72)]"
          />

          {/* Exact-silhouette masked pigment tint using multiply blend so real highlights & micro-grain survive */}
          <div
            className="absolute inset-0 transition-colors duration-200"
            style={{
              backgroundColor: hex,
              mixBlendMode: 'multiply',
              WebkitMaskImage: "url('/images/iso-lipstick-bullet.png')",
              maskImage: "url('/images/iso-lipstick-bullet.png')",
              WebkitMaskSize: '100% 100%',
              maskSize: '100% 100%',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            }}
          />

          {/* Whisper-soft satin sheen restoration for very deep shades */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.28) 0%, rgba(255,255,255,0.42) 32%, rgba(255,255,255,0) 56%, rgba(0,0,0,0.34) 100%)',
              WebkitMaskImage: "url('/images/iso-lipstick-bullet.png')",
              maskImage: "url('/images/iso-lipstick-bullet.png')",
              WebkitMaskSize: '100% 100%',
              maskSize: '100% 100%',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            }}
          />
        </div>
      </div>

      {/* Original untouched lacquered burgundy base + brushed antique-gold collar */}
      <img
        src="/images/iso-lipstick-base.png"
        alt=""
        draggable={false}
        className="pointer-events-none absolute top-[29.2%] left-0 z-20 block h-[70.8%] w-full object-fill drop-shadow-[0_14px_26px_rgba(10,3,6,0.36)]"
      />
    </div>
  );
}
