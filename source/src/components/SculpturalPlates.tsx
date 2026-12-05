import type { PlateVariant } from '../data/monographData';

interface SculpturalPlateProps {
  variant: PlateVariant;
  className?: string;
}

export function SculpturalPlate({ variant, className = '' }: SculpturalPlateProps) {
  return (
    <svg
      viewBox="0 0 360 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`glow-${variant}`} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#D99B38" stopOpacity="0.18" />
          <stop offset="65%" stopColor="#8C591A" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#0B0A08" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`bronze-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0C878" />
          <stop offset="50%" stopColor="#C98A2C" />
          <stop offset="100%" stopColor="#6D4512" />
        </linearGradient>
      </defs>

      <rect width="360" height="440" fill="#12100D" />
      <rect width="360" height="440" fill={`url(#glow-${variant})`} />

      {/* Archival framing hairlines */}
      <rect x="16" y="16" width="328" height="408" stroke="#2D271F" strokeWidth="1" />
      <line x1="16" y1="388" x2="344" y2="388" stroke="#26211A" strokeWidth="1" />
      <line x1="180" y1="28" x2="180" y2="376" stroke="#221D17" strokeWidth="1" strokeDasharray="3 5" />

      {variant === 'giant-strides' && (
        <g>
          {/* Towering 307cm wood & aluminum column with palm-tapper climbing rope arcs */}
          <rect x="156" y="54" width="48" height="316" stroke={`url(#bronze-${variant})`} strokeWidth="1.5" fill="#1A1611" />
          <line x1="180" y1="54" x2="180" y2="370" stroke="#78582B" strokeWidth="1" />
          {/* Aluminum plate collars */}
          <rect x="142" y="102" width="76" height="22" stroke="#E8C27A" strokeWidth="1.2" fill="#231D15" />
          <rect x="136" y="186" width="88" height="28" stroke="#E8C27A" strokeWidth="1.2" fill="#231D15" />
          <rect x="144" y="274" width="72" height="24" stroke="#E8C27A" strokeWidth="1.2" fill="#231D15" />
          {/* Palm-wine tapper fiber loops */}
          <ellipse cx="180" cy="148" rx="64" ry="18" stroke="#D99B38" strokeWidth="1.4" transform="rotate(-14 180 148)" />
          <ellipse cx="180" cy="242" rx="70" ry="20" stroke="#D99B38" strokeWidth="1.4" transform="rotate(12 180 242)" />
          <ellipse cx="180" cy="328" rx="58" ry="16" stroke="#B68033" strokeWidth="1.2" transform="rotate(-8 180 328)" />
          {/* Crown finial */}
          <polygon points="180,34 198,54 162,54" stroke="#F0C878" strokeWidth="1.4" fill="#2A2116" />
          <circle cx="180" cy="78" r="7" fill="#D99B38" />
        </g>
      )}

      {variant === 'african-scholar' && (
        <g>
          {/* Monumental wooden scholar torso & crowned cranial axis */}
          <circle cx="180" cy="108" r="34" stroke={`url(#bronze-${variant})`} strokeWidth="1.6" fill="#1A1611" />
          <circle cx="180" cy="108" r="20" stroke="#7A5A2E" strokeWidth="1" />
          <path d="M162 66 L180 42 L198 66 Z" stroke="#E8C27A" strokeWidth="1.3" fill="#231D15" />
          {/* Broad geometric timber shoulders */}
          <path d="M104 162 L256 162 L236 276 L124 276 Z" stroke={`url(#bronze-${variant})`} strokeWidth="1.5" fill="#181410" />
          {/* Incised tablet / codex motif */}
          <rect x="150" y="182" width="60" height="74" stroke="#D99B38" strokeWidth="1.2" fill="#211B13" />
          <line x1="162" y1="200" x2="198" y2="200" stroke="#E8C27A" strokeWidth="1" />
          <line x1="162" y1="214" x2="198" y2="214" stroke="#B68033" strokeWidth="1" />
          <line x1="162" y1="228" x2="190" y2="228" stroke="#B68033" strokeWidth="1" />
          {/* Plinth */}
          <rect x="136" y="276" width="88" height="86" stroke="#78582B" strokeWidth="1.2" fill="#14110D" />
          <line x1="136" y1="362" x2="224" y2="362" stroke="#D99B38" strokeWidth="1.8" />
        </g>
      )}

      {variant === 'child-king' && (
        <g>
          {/* Shrine-like prophetic installation with concentric altar halo */}
          <circle cx="180" cy="156" r="88" stroke="#3D3223" strokeWidth="1" />
          <circle cx="180" cy="156" r="64" stroke="#7A5A2E" strokeWidth="1.2" strokeDasharray="4 4" />
          <polygon points="180,54 242,156 180,258 118,156" stroke={`url(#bronze-${variant})`} strokeWidth="1.5" fill="#17130F" />
          {/* Crowned sovereign child core */}
          <path d="M156 132 L166 112 L180 126 L194 112 L204 132 Z" fill="#D99B38" />
          <circle cx="180" cy="160" r="22" stroke="#F0C878" strokeWidth="1.4" fill="#231D15" />
          {/* Shrine pedestal */}
          <rect x="96" y="274" width="168" height="18" stroke="#D99B38" strokeWidth="1.3" fill="#1E1812" />
          <rect x="118" y="292" width="124" height="72" stroke="#6E522B" strokeWidth="1.2" fill="#14110D" />
          <line x1="146" y1="292" x2="146" y2="364" stroke="#4D3A21" strokeWidth="1" />
          <line x1="214" y1="292" x2="214" y2="364" stroke="#4D3A21" strokeWidth="1" />
        </g>
      )}

      {variant === 'ivri-series' && (
        <g>
          {/* Neo-traditional Ivri horned guardian merged with industrial pipeline & oil barrel */}
          <path d="M126 78 C126 128, 234 128, 234 78" stroke="#F0C878" strokeWidth="2" fill="none" />
          <circle cx="180" cy="116" r="26" stroke="#D99B38" strokeWidth="1.5" fill="#1D1711" />
          <circle cx="170" cy="112" r="3" fill="#F0C878" />
          <circle cx="190" cy="112" r="3" fill="#F0C878" />
          {/* Industrial drum torso */}
          <rect x="118" y="156" width="124" height="132" rx="4" stroke={`url(#bronze-${variant})`} strokeWidth="1.6" fill="#181410" />
          <line x1="118" y1="196" x2="242" y2="196" stroke="#D99B38" strokeWidth="1.4" />
          <line x1="118" y1="246" x2="242" y2="246" stroke="#D99B38" strokeWidth="1.4" />
          {/* Pipeline arms & valve wheels */}
          <path d="M84 182 L118 182 M242 182 L276 182" stroke="#B68033" strokeWidth="4" />
          <circle cx="84" cy="182" r="14" stroke="#E8C27A" strokeWidth="1.4" fill="#12100D" />
          <circle cx="276" cy="182" r="14" stroke="#E8C27A" strokeWidth="1.4" fill="#12100D" />
          {/* Mortar anchor feet */}
          <rect x="132" y="288" width="32" height="72" stroke="#78582B" strokeWidth="1.3" fill="#15120E" />
          <rect x="196" y="288" width="32" height="72" stroke="#78582B" strokeWidth="1.3" fill="#15120E" />
        </g>
      )}

      {variant === 'litany-delta' && (
        <g>
          {/* Radial floor topography & pipeline estuary fractures */}
          <ellipse cx="180" cy="216" rx="116" ry="62" stroke="#4D3C25" strokeWidth="1" />
          <ellipse cx="180" cy="216" rx="84" ry="44" stroke="#8C642B" strokeWidth="1.2" />
          <ellipse cx="180" cy="216" rx="46" ry="24" stroke="#D99B38" strokeWidth="1.5" fill="#1B1610" />
          {/* Radiating deltaic lines */}
          <line x1="64" y1="216" x2="296" y2="216" stroke="#D99B38" strokeWidth="1.2" />
          <line x1="180" y1="84" x2="180" y2="348" stroke="#D99B38" strokeWidth="1.2" />
          <line x1="94" y1="138" x2="266" y2="294" stroke="#7A5A2E" strokeWidth="1" />
          <line x1="266" y1="138" x2="94" y2="294" stroke="#7A5A2E" strokeWidth="1" />
          {/* Rising flare / candle ember at center */}
          <path d="M180 96 C194 128, 198 158, 180 184 C162 158, 166 128, 180 96 Z" stroke="#F0C878" strokeWidth="1.4" fill="#2A2013" />
          <circle cx="180" cy="216" r="8" fill="#F0C878" />
        </g>
      )}

      {variant === 'on-my-honour' && (
        <g>
          {/* 54cm faceted lost-wax bronze crest */}
          <polygon points="180,76 238,136 220,284 180,336 140,284 122,136" stroke={`url(#bronze-${variant})`} strokeWidth="1.8" fill="#1B1610" />
          <polygon points="180,104 214,146 202,262 180,302 158,262 146,146" stroke="#E8C27A" strokeWidth="1.1" fill="#241D14" />
          <line x1="122" y1="136" x2="238" y2="136" stroke="#D99B38" strokeWidth="1.2" />
          <line x1="180" y1="76" x2="180" y2="336" stroke="#D99B38" strokeWidth="1.2" />
          <circle cx="180" cy="184" r="18" stroke="#F0C878" strokeWidth="1.5" fill="#12100D" />
          <circle cx="180" cy="184" r="5" fill="#F0C878" />
          <rect x="136" y="346" width="88" height="16" stroke="#7A5A2E" strokeWidth="1.2" fill="#17130F" />
        </g>
      )}

      {variant === 'be-my-guest' && (
        <g>
          {/* 92cm carved teak portal sculpture with negative space windows */}
          <path d="M124 72 C124 52, 236 52, 236 72 L248 354 L112 354 Z" stroke={`url(#bronze-${variant})`} strokeWidth="1.6" fill="#1A1510" />
          {/* Carved negative space voids */}
          <rect x="150" y="96" width="60" height="72" rx="30" stroke="#D99B38" strokeWidth="1.3" fill="#0B0A08" />
          <rect x="156" y="204" width="48" height="96" rx="4" stroke="#B68033" strokeWidth="1.2" fill="#0B0A08" />
          {/* Teak grain contours */}
          <path d="M134 92 C140 180, 132 260, 128 340" stroke="#5A4528" strokeWidth="1" />
          <path d="M226 92 C220 180, 228 260, 232 340" stroke="#5A4528" strokeWidth="1" />
          <circle cx="180" cy="132" r="10" stroke="#F0C878" strokeWidth="1.3" />
        </g>
      )}

      {variant === 'burden-reward' && (
        <g>
          {/* Crouching mortar figure supporting massive petroleum cylinder */}
          {/* Heavy oil cylinder above */}
          <rect x="78" y="88" width="204" height="92" rx="10" stroke={`url(#bronze-${variant})`} strokeWidth="1.8" fill="#1F1912" />
          <ellipse cx="78" cy="134" rx="14" ry="46" stroke="#D99B38" strokeWidth="1.4" fill="#15110C" />
          <ellipse cx="282" cy="134" rx="14" ry="46" stroke="#D99B38" strokeWidth="1.4" fill="#15110C" />
          <line x1="136" y1="88" x2="136" y2="180" stroke="#9C7032" strokeWidth="1.3" />
          <line x1="224" y1="88" x2="224" y2="180" stroke="#9C7032" strokeWidth="1.3" />
          {/* Squatting volumetric mortar shoulders & limbs */}
          <path d="M112 222 L180 188 L248 222 L226 320 L134 320 Z" stroke="#D99B38" strokeWidth="1.5" fill="#181410" />
          <circle cx="180" cy="238" r="20" stroke="#F0C878" strokeWidth="1.4" fill="#12100D" />
          <rect x="108" y="320" width="144" height="36" stroke="#7A5A2E" strokeWidth="1.3" fill="#14110D" />
        </g>
      )}

      {/* Plate archival corner mark */}
      <text
        x="28"
        y="412"
        fill="#8E8475"
        fontSize="10"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="2"
      >
        PLATE · EDEWOR MONOGRAPH
      </text>
      <circle cx="326" cy="408" r="3" stroke="#D99B38" strokeWidth="1.2" />
    </svg>
  );
}

interface IbiekaGlyphProps {
  glyphId: string;
}

export function IbiekaGlyph({ glyphId }: IbiekaGlyphProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12 shrink-0"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="72" height="72" stroke="#30291F" strokeWidth="1" fill="#13110D" />
      {glyphId === 'scholar-pillar' && (
        <g stroke="#D99B38" strokeWidth="1.6">
          <line x1="40" y1="14" x2="40" y2="66" />
          <polygon points="40,14 52,26 28,26" fill="#231C12" />
          <line x1="24" y1="64" x2="56" y2="64" />
        </g>
      )}
      {glyphId === 'covenant-knot' && (
        <g stroke="#D99B38" strokeWidth="1.6">
          <circle cx="32" cy="40" r="14" />
          <circle cx="48" cy="40" r="14" />
          <circle cx="40" cy="40" r="3" fill="#F0C878" />
        </g>
      )}
      {glyphId === 'sanctuary-gate' && (
        <g stroke="#D99B38" strokeWidth="1.6">
          <path d="M22 64 V34 C22 22, 58 22, 58 34 V64" />
          <line x1="40" y1="16" x2="40" y2="56" stroke="#F0C878" />
        </g>
      )}
      {glyphId === 'delta-tributary' && (
        <g stroke="#D99B38" strokeWidth="1.6">
          <path d="M40 66 V40 L20 18 M40 40 L60 18 M40 40 V16" />
        </g>
      )}
      {glyphId === 'palm-ascent' && (
        <g stroke="#D99B38" strokeWidth="1.6">
          <line x1="40" y1="14" x2="40" y2="66" />
          <ellipse cx="40" cy="28" rx="16" ry="5" transform="rotate(-15 40 28)" />
          <ellipse cx="40" cy="48" rx="16" ry="5" transform="rotate(15 40 48)" />
        </g>
      )}
      {glyphId === 'heartwood-ring' && (
        <g stroke="#D99B38" strokeWidth="1.5">
          <circle cx="40" cy="40" r="22" />
          <circle cx="40" cy="40" r="14" />
          <circle cx="40" cy="40" r="6" fill="#D99B38" />
        </g>
      )}
      {glyphId === 'barrel-weight' && (
        <g stroke="#D99B38" strokeWidth="1.6">
          <rect x="20" y="20" width="40" height="24" rx="3" />
          <path d="M24 62 L40 46 L56 62" />
        </g>
      )}
      {glyphId === 'flare-torch' && (
        <g stroke="#D99B38" strokeWidth="1.6">
          <line x1="40" y1="44" x2="40" y2="66" />
          <path d="M40 14 C48 26, 48 36, 40 44 C32 36, 32 26, 40 14 Z" fill="#2A2013" />
        </g>
      )}
      {glyphId === 'ivri-shield' && (
        <g stroke="#D99B38" strokeWidth="1.6">
          <path d="M20 20 C20 38, 60 38, 60 20" />
          <polygon points="40,36 56,52 40,66 24,52" fill="#231C12" />
        </g>
      )}
    </svg>
  );
}
