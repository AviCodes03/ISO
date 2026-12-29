import type { RefObject } from 'react';

export interface HeroLipstickRefs {
  rootRef?: RefObject<HTMLDivElement | null>;
  bulletRef?: RefObject<HTMLImageElement | null>;
  capRef?: RefObject<HTMLImageElement | null>;
  shadowRef?: RefObject<HTMLDivElement | null>;
}

export interface HeroLipstickLayersProps {
  className?: string;
  /** Optional refs exposed directly to the ScrollTrigger choreographer */
  layerRefs?: HeroLipstickRefs;
  /**
   * Optional CSS hue/saturation tint ready for future Collection shade selection.
   * Default undefined preserves the exact photographed Signature Burgundy shade.
   */
  bulletFilter?: string;
}

/**
 * Exact pixel-calibrated ratios derived from the transparent PNG cutouts
 * extracted from the Hero lipstick reference (iso-hero-campaign.jpg):
 *   - Unified closed/opened reference canvas: 248 × 952
 *   - Base + stepped brushed antique-gold collar: 248 × 674 (starts at y = 278)
 *   - Gold flange → burgundy base seam: y = 595 (baseStartRelY = 317)
 *   - Bullet + 140px extruded stem: 248 × 421 (tip at y = 0 when extended)
 *   - Detached cap scaled to exact base diameter (238/248): 238 × 599
 */
export const HERO_LIPSTICK_METRICS = {
  aspectRatio: '248 / 952',
  bulletRetractYPercent: 66.5, // Slides tip 2px inside the brushed gold collar mouth
  capLiftClearYPercent: -102, // Clears bullet tip completely before lateral move
  capParkedXPercent: 108, // Stands upright right beside the base on desktop XL
  capParkedYPercent: 59.5, // Aligns cap bottom flush with burgundy base bottom
} as const;

/**
 * Photorealistic layered Hero lipstick product component.
 * Uses true 32-bit transparent PNG layers extracted from the Hero lipstick design:
 *   1. shadow  — soft ambient oval shadow
 *   2. bullet  — velvety burgundy teardrop bullet (clipped strictly behind collar/base)
 *   3. base    — lacquered deep burgundy base + stepped antique-gold collar with detent bumps
 *   4. cap     — matching lacquered deep burgundy cylindrical cap
 */
export function HeroLipstickLayers({
  className = '',
  layerRefs,
  bulletFilter,
}: HeroLipstickLayersProps) {
  return (
    <div
      ref={layerRefs?.rootRef}
      style={{ aspectRatio: HERO_LIPSTICK_METRICS.aspectRatio }}
      className={`relative w-full select-none ${className}`}
    >
      {/* LAYER 1: Ambient contact shadow */}
      <div
        ref={layerRefs?.shadowRef}
        data-layer="shadow"
        className="pointer-events-none absolute -bottom-[2.5%] left-1/2 h-[5%] w-[88%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(18,5,10,0.42)_0%,rgba(18,5,10,0)_72%)] blur-[4px]"
      />

      {/* LAYER 2: Clipped Velvet-Satin Burgundy Bullet (behind gold collar & base) */}
      <div
        data-layer="bullet-mask"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[62.5%] overflow-hidden"
      >
        <img
          ref={layerRefs?.bulletRef}
          data-layer="bullet"
          src="/images/iso-lipstick-bullet.png"
          alt=""
          draggable={false}
          style={bulletFilter ? { filter: bulletFilter } : undefined}
          className="block h-[70.756%] w-full object-fill will-change-transform"
        />
      </div>

      {/* LAYER 3: Lacquered Deep Burgundy Base + Stepped Brushed Antique-Gold Collar */}
      <img
        data-layer="base"
        src="/images/iso-lipstick-base.png"
        alt=""
        draggable={false}
        className="pointer-events-none absolute top-[29.2%] left-0 z-20 block h-[70.8%] w-full object-fill drop-shadow-[0_14px_24px_rgba(14,4,9,0.28)]"
      />

      {/* LAYER 4: Matching Lacquered Deep Burgundy Cap */}
      <img
        ref={layerRefs?.capRef}
        data-layer="cap"
        src="/images/iso-lipstick-cap.png"
        alt=""
        draggable={false}
        className="pointer-events-none absolute -top-[0.21%] left-[2.02%] z-30 block h-[62.92%] w-[95.97%] object-fill drop-shadow-[0_12px_20px_rgba(14,4,9,0.24)] will-change-transform"
      />
    </div>
  );
}
