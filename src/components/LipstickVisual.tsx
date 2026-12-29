import { useId } from 'react';

export interface LipstickVisualProps {
  className?: string;
  /** Default signature burgundy shade — ready for Phase 4 dynamic shade switching */
  bulletColor?: string;
}

/**
 * Five-layer procedural SVG matching ISO's campaign packaging:
 *   1. Ambient drop shadow   (data-layer="shadow")
 *   2. Lacquered burgundy base (data-layer="base")
 *   3. Brushed antique-gold collar (data-layer="collar")
 *   4. Faceted burgundy bullet (data-layer="bullet", enclosed beneath cap in Phase 3)
 *   5. Separate lacquered burgundy cap (data-layer="cap", positioned for Phase 4 separation)
 *
 * Designed so high-resolution PNG product layers can replace individual groups
 * without rewriting the ScrollTrigger choreography.
 */
export function LipstickVisual({
  className = '',
  bulletColor = '#651F35',
}: LipstickVisualProps) {
  const rawId = useId();
  const id = rawId.replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 120 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`block h-full w-full overflow-visible ${className}`}
    >
      <defs>
        {/* Lacquered deep burgundy cylindrical barrel gradient */}
        <linearGradient id={`${id}-lacquer`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#120409" />
          <stop offset="14%" stopColor="#2A0D18" />
          <stop offset="30%" stopColor="#5B1B30" />
          <stop offset="40%" stopColor="#843149" />
          <stop offset="47%" stopColor="#461425" />
          <stop offset="68%" stopColor="#240B15" />
          <stop offset="86%" stopColor="#17060D" />
          <stop offset="100%" stopColor="#0C0206" />
        </linearGradient>

        {/* Secondary crisp glass-lacquer vertical specular highlight */}
        <linearGradient id={`${id}-specular`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="42%" stopColor="#F5EEE7" stopOpacity="0.28" />
          <stop offset="62%" stopColor="#C47D83" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Brushed antique-gold metallic cylindrical gradient (#C6A46A family) */}
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#59411F" />
          <stop offset="16%" stopColor="#9B7944" />
          <stop offset="34%" stopColor="#DFC690" />
          <stop offset="42%" stopColor="#F2DFB2" />
          <stop offset="52%" stopColor="#C6A46A" />
          <stop offset="72%" stopColor="#8C6A36" />
          <stop offset="88%" stopColor="#B89358" />
          <stop offset="100%" stopColor="#4B3618" />
        </linearGradient>

        {/* Subtle vertical vignette for depth on top dome & base chamfer */}
        <linearGradient id={`${id}-top-sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C47D83" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#120409" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={`${id}-bottom-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D0307" stopOpacity="0" />
          <stop offset="100%" stopColor="#090205" stopOpacity="0.55" />
        </linearGradient>

        {/* Velvet bullet shading gradient (ready for Phase 4 extension) */}
        <linearGradient id={`${id}-bullet-shade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#18040A" stopOpacity="0.55" />
          <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="70%" stopColor="#18040A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0A0205" stopOpacity="0.6" />
        </linearGradient>

        {/* Subtle brushed-metal horizontal micro-grain pattern */}
        <pattern
          id={`${id}-brushed`}
          width="48"
          height="3"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0.7" x2="48" y2="0.7" stroke="#FFF4DC" strokeOpacity="0.09" strokeWidth="0.45" />
          <line x1="0" y1="2.1" x2="48" y2="2.1" stroke="#3D2B12" strokeOpacity="0.14" strokeWidth="0.4" />
        </pattern>

        {/* Soft ambient shadow filter */}
        <filter id={`${id}-drop`} x="-45%" y="-15%" width="190%" height="135%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
          <feOffset dx="0" dy="10" result="offsetBlur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.28" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Soft radial floor shadow under base */}
        <radialGradient id={`${id}-shadow-oval`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#14060B" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#14060B" stopOpacity="0" />
        </radialGradient>

        {/* Clip path for closed cap inner sleeve */}
        <clipPath id={`${id}-cap-clip`}>
          <rect x="31" y="42" width="58" height="130" rx="3" />
        </clipPath>
      </defs>

      {/* LAYER 1: Ambient Shadow */}
      <g data-layer="shadow">
        <ellipse cx="60" cy="308" rx="34" ry="8" fill={`url(#${id}-shadow-oval)`} />
      </g>

      {/* Main tube group with delicate diffused studio shadow */}
      <g filter={`url(#${id}-drop)`}>
        {/* LAYER 2: Lacquered Deep Burgundy Lower Base */}
        <g data-layer="base">
          <rect
            x="31"
            y="186"
            width="58"
            height="112"
            rx="4"
            fill={`url(#${id}-lacquer)`}
          />
          {/* Top inner rim seam highlight */}
          <rect x="31" y="186" width="58" height="1.6" fill="#C6A46A" fillOpacity="0.38" />
          {/* Glossy vertical lacquer reflection */}
          <rect x="48" y="188" width="9" height="108" fill={`url(#${id}-specular)`} />
          {/* Subtle secondary right-edge bounce reflection */}
          <rect x="81" y="188" width="3.5" height="108" fill="#C47D83" fillOpacity="0.14" />
          {/* Lower chamfer depth */}
          <rect x="31" y="274" width="58" height="24" rx="4" fill={`url(#${id}-bottom-shade)`} />
          {/* Fine bottom catchlight */}
          <line
            x1="36"
            y1="296.5"
            x2="84"
            y2="296.5"
            stroke="#C47D83"
            strokeOpacity="0.22"
            strokeWidth="0.7"
          />
        </g>

        {/* LAYER 3: Brushed Antique-Gold Inner Collar (visible waist band when closed) */}
        <g data-layer="collar">
          {/* Upper inner sleeve revealed when cap separates in Phase 4 */}
          <rect x="36" y="122" width="48" height="54" fill={`url(#${id}-gold)`} />
          <rect x="36" y="122" width="48" height="54" fill={`url(#${id}-brushed)`} />

          {/* Exposed precision waist collar ring visible between cap and base */}
          <rect x="31.5" y="172" width="57" height="14" fill={`url(#${id}-gold)`} />
          <rect x="31.5" y="172" width="57" height="14" fill={`url(#${id}-brushed)`} />
          {/* Top & bottom bevel grooves */}
          <line x1="31.5" y1="172.6" x2="88.5" y2="172.6" stroke="#3E2B11" strokeOpacity="0.6" strokeWidth="0.8" />
          <line x1="31.5" y1="174.1" x2="88.5" y2="174.1" stroke="#F7E7C0" strokeOpacity="0.45" strokeWidth="0.6" />
          <line x1="31.5" y1="184.2" x2="88.5" y2="184.2" stroke="#F7E7C0" strokeOpacity="0.35" strokeWidth="0.55" />
          <line x1="31.5" y1="185.6" x2="88.5" y2="185.6" stroke="#2D1E0B" strokeOpacity="0.75" strokeWidth="0.9" />
          {/* Subtle central seam ring groove */}
          <line x1="31.5" y1="179" x2="88.5" y2="179" stroke="#4A3416" strokeOpacity="0.38" strokeWidth="0.7" />
        </g>

        {/* LAYER 4: Faceted Lipstick Bullet (concealed beneath closed cap in Phase 3) */}
        <g data-layer="bullet" clipPath={`url(#${id}-cap-clip)`}>
          <path
            d="M41 124 L41 88 C41 72 56 58 60 57 C64 58 79 72 79 88 L79 124 Z"
            fill={bulletColor}
          />
          <path
            d="M41 124 L41 88 C41 72 56 58 60 57 C64 58 79 72 79 88 L79 124 Z"
            fill={`url(#${id}-bullet-shade)`}
          />
        </g>

        {/* LAYER 5: Separate Lacquered Deep Burgundy Cap (sits completely closed in Phase 3) */}
        <g data-layer="cap">
          <rect
            x="31"
            y="42"
            width="58"
            height="130"
            rx="3.5"
            fill={`url(#${id}-lacquer)`}
          />
          {/* Top crown subtle bevel sheen */}
          <rect x="31" y="42" width="58" height="10" rx="3.5" fill={`url(#${id}-top-sheen)`} />
          <line
            x1="35"
            y1="43.5"
            x2="85"
            y2="43.5"
            stroke="#C47D83"
            strokeOpacity="0.28"
            strokeWidth="0.8"
          />
          {/* Glossy vertical lacquer reflection aligned continuously with base */}
          <rect x="48" y="44" width="9" height="126" fill={`url(#${id}-specular)`} />
          {/* Secondary right-edge warm rim bounce */}
          <rect x="81" y="44" width="3.5" height="126" fill="#C47D83" fillOpacity="0.16" />
          {/* Crisp lower cap lip ring meeting brushed antique-gold collar */}
          <rect x="31" y="170.5" width="58" height="1.5" fill="#C6A46A" fillOpacity="0.55" />
          {/* Ultra-restrained minimal cap sheen line for sculptural precision */}
          <line
            x1="54"
            y1="46"
            x2="54"
            y2="169"
            stroke="#F5EEE7"
            strokeOpacity="0.18"
            strokeWidth="0.9"
          />
        </g>
      </g>
    </svg>
  );
}
