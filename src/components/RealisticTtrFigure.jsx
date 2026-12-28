import React from 'react';

export default function RealisticTtrFigure({ phase }) {
  // phase: 'coming' | 'leaning' | 'handover' | 'leaving'
  return (
    <div className={`real-ttr-wrap phase-${phase}`} aria-hidden="true">
      <svg
        className="real-ttr-svg"
        viewBox="0 0 210 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Realistic Skin Shading */}
          <radialGradient id="skinFace" cx="45%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#e4a984" />
            <stop offset="65%" stopColor="#c98860" />
            <stop offset="100%" stopColor="#a86843" />
          </radialGradient>
          <linearGradient id="skinNeck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9c5e3b" />
            <stop offset="100%" stopColor="#c88760" />
          </linearGradient>
          {/* Hair & Mustache */}
          <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e1e22" />
            <stop offset="50%" stopColor="#111114" />
            <stop offset="100%" stopColor="#2c2c32" />
          </linearGradient>
          {/* Tailored Black TTR Coat */}
          <linearGradient id="coatGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#27272c" />
            <stop offset="55%" stopColor="#161619" />
            <stop offset="100%" stopColor="#0c0c0e" />
          </linearGradient>
          <linearGradient id="lapelGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2f2f36" />
            <stop offset="100%" stopColor="#19191d" />
          </linearGradient>
          {/* Trousers */}
          <linearGradient id="pantGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#222328" />
            <stop offset="100%" stopColor="#121316" />
          </linearGradient>
          {/* Brass Button */}
          <radialGradient id="brassGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="60%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#a16207" />
          </radialGradient>
          {/* Ground Shadow */}
          <radialGradient id="groundShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(10,10,12,0.28)" />
            <stop offset="100%" stopColor="rgba(10,10,12,0)" />
          </radialGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="100" cy="330" rx="56" ry="8" fill="url(#groundShadow)" />

        {/* Back Leg */}
        <g className="ttr-leg-back">
          <path
            d="M78 214 L72 275 L70 318 L87 318 L92 272 L98 214 Z"
            fill="url(#pantGrad)"
          />
          {/* Polished Shoe */}
          <path
            d="M68 316 C68 316 88 314 96 320 C102 324 100 328 92 328 L68 328 C64 328 64 320 68 316 Z"
            fill="#0d0d0f"
          />
          <path d="M72 320 C80 319 88 320 93 322" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* Front Leg */}
        <g className="ttr-leg-front">
          <path
            d="M100 214 L106 274 L108 320 L126 320 L124 272 L122 214 Z"
            fill="url(#pantGrad)"
          />
          {/* Polished Shoe */}
          <path
            d="M106 318 C106 318 128 316 138 322 C144 326 141 330 132 330 L106 330 C102 330 102 322 106 318 Z"
            fill="#121215"
          />
          <path d="M111 322 C120 321 128 322 134 324" stroke="rgba(255,255,255,0.26)" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* Left Arm (Holding Railway Chart / Clipboard) */}
        <g className="ttr-arm-left">
          <path
            d="M66 114 C52 136 48 164 56 184 L68 180 C63 162 66 140 76 124 Z"
            fill="url(#coatGrad)"
          />
          {/* White Cuff */}
          <rect x="55" y="177" width="13" height="5" rx="1.5" fill="#f4f4f5" transform="rotate(-14 55 177)" />
          {/* Hand & Fingers */}
          <path
            d="M57 182 C54 188 56 196 63 197 C68 197 71 192 69 184 Z"
            fill="url(#skinFace)"
          />
          {/* Clipboard */}
          <g transform="translate(38, 174) rotate(-8)">
            <rect x="0" y="0" width="26" height="34" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="1" />
            <rect x="3" y="4" width="20" height="27" rx="1.5" fill="#fafafa" />
            <rect x="8" y="-2" width="10" height="5" rx="1.5" fill="#a1a1aa" />
            <line x1="6" y1="10" x2="20" y2="10" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="6" y1="15" x2="18" y2="15" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="6" y1="20" x2="19" y2="20" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="6" y1="25" x2="14" y2="25" stroke="#d71921" strokeWidth="1.5" />
          </g>
        </g>

        {/* Torso / Coat Body (Subtle breathing animation) */}
        <g className="ttr-torso">
          {/* Tailored Black Coat */}
          <path
            d="M65 104 C65 98 80 92 100 92 C120 92 135 98 136 106 L139 216 C125 222 82 222 63 216 Z"
            fill="url(#coatGrad)"
          />
          {/* Crisp White Shirt V-opening */}
          <path
            d="M87 93 L113 93 L100 144 Z"
            fill="#f8fafc"
          />
          {/* Shirt Collar */}
          <path d="M87 92 L95 104 L100 97 L105 104 L113 92 Z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.6" />
          {/* Maroon / Red Tie */}
          <path
            d="M97 99 L103 99 L104 105 L102 138 L100 144 L98 138 L96 105 Z"
            fill="#991b1b"
          />
          <path d="M97 99 L103 99 L101 105 L99 105 Z" fill="#7f1d1d" />

          {/* Coat Lapels */}
          <path d="M87 93 L75 112 L84 116 L79 124 L98 148 Z" fill="url(#lapelGrad)" />
          <path d="M113 93 L125 112 L116 116 L121 124 L102 148 Z" fill="url(#lapelGrad)" />

          {/* Brass Coat Buttons */}
          <circle cx="94" cy="158" r="2.8" fill="url(#brassGrad)" />
          <circle cx="94" cy="176" r="2.8" fill="url(#brassGrad)" />
          <circle cx="94" cy="194" r="2.8" fill="url(#brassGrad)" />

          {/* Golden TTR Nameplate Badge */}
          <g transform="translate(108, 124)">
            <rect x="0" y="0" width="21" height="9" rx="1.5" fill="url(#brassGrad)" stroke="#713f12" strokeWidth="0.5" />
            <text
              x="10.5"
              y="6.7"
              textAnchor="middle"
              fill="#111111"
              fontSize="5.4"
              fontWeight="800"
              fontFamily="Space Mono, monospace"
            >
              TTR
            </text>
          </g>

          {/* Pocket Square */}
          <path d="M112 142 L123 142 L121 137 L115 139 Z" fill="#f1f5f9" />
        </g>

        {/* Neck & Realistic Human Head */}
        <g className="ttr-head-group">
          {/* Neck */}
          <path d="M91 74 L91 96 C96 100 104 100 109 96 L109 74 Z" fill="url(#skinNeck)" />
          {/* Neck shadow under chin */}
          <path d="M91 78 Q100 86 109 78 L109 84 Q100 90 91 84 Z" fill="rgba(75,35,18,0.3)" />

          {/* Ears */}
          <ellipse cx="79" cy="57" rx="4.2" ry="7.5" fill="#bc7a52" />
          <path d="M78 53 C77 56 77 59 79 61" stroke="#8f5432" strokeWidth="1" strokeLinecap="round" />
          <ellipse cx="121" cy="57" rx="4.2" ry="7.5" fill="#bc7a52" />
          <path d="M122 53 C123 56 123 59 121 61" stroke="#8f5432" strokeWidth="1" strokeLinecap="round" />

          {/* Face Contour */}
          <path
            d="M80 42 C80 26 120 26 120 42 L120 58 C120 72 110 81 100 82 C90 81 80 72 80 58 Z"
            fill="url(#skinFace)"
          />

          {/* Hair */}
          <path
            d="M78 46 C76 30 88 21 101 21 C115 21 124 31 122 46 C119 37 112 33 102 33 C90 33 82 37 78 46 Z"
            fill="url(#hairGrad)"
          />
          {/* Subtle Sideburns */}
          <path d="M79 44 L82 44 L82 54 L79 52 Z" fill="#18181b" />
          <path d="M118 44 L121 44 L121 52 L118 54 Z" fill="#18181b" />

          {/* Eyebrows */}
          <path d="M85 45 Q90 42.5 96 44.5" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M104 44.5 Q110 42.5 115 45" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />

          {/* Realistic Eyes + Animated Blink */}
          <g className="ttr-eyes-group">
            {/* Left Eye */}
            <ellipse cx="90.5" cy="51" rx="4.2" ry="2.6" fill="#ffffff" />
            <circle cx="91.2" cy="51" r="1.9" fill="#1f1612" />
            <circle cx="91.8" cy="50.3" r="0.65" fill="#ffffff" />
            {/* Right Eye */}
            <ellipse cx="109.5" cy="51" rx="4.2" ry="2.6" fill="#ffffff" />
            <circle cx="110.2" cy="51" r="1.9" fill="#1f1612" />
            <circle cx="110.8" cy="50.3" r="0.65" fill="#ffffff" />
            {/* Blinking Eyelids */}
            <ellipse className="ttr-eyelid" cx="90.5" cy="51" rx="4.4" ry="2.8" fill="#c98860" />
            <ellipse className="ttr-eyelid" cx="109.5" cy="51" rx="4.4" ry="2.8" fill="#c98860" />
          </g>

          {/* Nose Bridge & Tip */}
          <path d="M100 50 L98.5 60 C98.5 62 101.5 62 102 60" stroke="#995b38" strokeWidth="1.4" strokeLinecap="round" />

          {/* Groomed Mustache */}
          <path
            d="M91 66 C95 63.5 98 64.5 100 65.5 C102 64.5 105 63.5 109 66 C106 68 102 67.5 100 67 C98 67.5 94 68 91 66 Z"
            fill="#18181b"
          />

          {/* Friendly Smile / Mouth */}
          <path d="M95 71 Q100 74.5 105 71" stroke="#7c3a27" strokeWidth="1.5" strokeLinecap="round" />

          {/* Indian Railways Peaked Cap */}
          <g className="ttr-cap-group">
            <path d="M76 32 C78 19 122 19 124 32 L121 37 L79 37 Z" fill="#141418" />
            <rect x="78" y="33" width="44" height="4.5" rx="1" fill="#d71921" />
            {/* Visor / Peak */}
            <path d="M78 37 Q100 43 122 37 Q100 40 78 37 Z" fill="#09090b" />
            {/* Cap Emblem */}
            <circle cx="100" cy="27" r="3.5" fill="url(#brassGrad)" />
          </g>
        </g>

        {/* Right Arm — Resting/Leaning on the Booking Box Edge (or extending Ticket on handover) */}
        <g className="ttr-arm-right">
          <path
            d="M132 108 C148 122 162 142 178 150 L174 162 C154 156 138 136 126 122 Z"
            fill="url(#coatGrad)"
          />
          <rect x="172" y="148" width="6" height="13" rx="1.5" fill="#f4f4f5" transform="rotate(14 172 148)" />
          {/* Hand & Fingers resting on the edge of the booking box */}
          <path
            d="M177 150 C186 150 194 153 194 159 C194 163 186 164 177 161 Z"
            fill="url(#skinFace)"
          />
          <path d="M185 154 L192 155 M185 157 L192 158 M184 160 L190 161" stroke="#a66742" strokeWidth="0.9" strokeLinecap="round" />

          {/* Ticket extended in hand during handover */}
          {phase === 'handover' && (
            <g transform="translate(184, 134) rotate(-10)" className="ttr-hand-ticket">
              <rect x="0" y="0" width="24" height="16" rx="2.5" fill="#ffffff" stroke="#d71921" strokeWidth="1.4" />
              <line x1="3" y1="5" x2="18" y2="5" stroke="#111113" strokeWidth="1.5" />
              <line x1="3" y1="9" x2="14" y2="9" stroke="#71717a" strokeWidth="1.2" />
              <circle cx="19" cy="11" r="2" fill="#d71921" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
