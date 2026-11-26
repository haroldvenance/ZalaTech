/**
 * Illustration du Hero : laptop + fusée + mobile + graphique + engrenage.
 * 100 % SVG inline (aucune image à charger), animée en douceur.
 */
export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 560 500"
      role="img"
      aria-label="Fusée décollant d'un ordinateur, avec un téléphone et un graphique de croissance"
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="hz-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B2678" />
          <stop offset="1" stopColor="#12113F" />
        </linearGradient>
        <linearGradient id="hz-purple" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8F73FF" />
          <stop offset="1" stopColor="#4B2BD3" />
        </linearGradient>
        <linearGradient id="hz-rocket" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#DDD8FF" />
        </linearGradient>
        <linearGradient id="hz-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3E1FF" />
          <stop offset="1" stopColor="#B7B2F3" />
        </linearGradient>
        <linearGradient id="hz-chart" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7C5CFF" />
          <stop offset="1" stopColor="#3B6BFF" />
        </linearGradient>
        <filter id="hz-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="14" stdDeviation="13" floodColor="#3B2DB8" floodOpacity="0.28" />
        </filter>
        <filter id="hz-soft" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#3B2DB8" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* Orbite pointillée */}
      <ellipse
        className="orbit"
        cx="280"
        cy="255"
        rx="262"
        ry="205"
        fill="none"
        stroke="#5B3FE4"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeDasharray="4 9"
      />

      {/* Ordinateur */}
      <g filter="url(#hz-shadow)">
        <rect x="110" y="110" width="330" height="218" rx="20" fill="url(#hz-screen)" />
        <path
          d="M78 332 H472 L452 364 Q448 370 441 370 H109 Q102 370 98 364 Z"
          fill="url(#hz-base)"
        />
        <rect x="240" y="332" width="90" height="8" rx="4" fill="#B0ABEE" />
      </g>

      {/* Lignes de code sur l'écran */}
      <g opacity="0.85">
        <rect x="134" y="140" width="70" height="7" rx="3.5" fill="#8C7CFF" />
        <rect x="134" y="158" width="46" height="7" rx="3.5" fill="#4FD8F6" />
        <rect x="190" y="158" width="62" height="7" rx="3.5" fill="#8C7CFF" opacity="0.6" />
        <rect x="134" y="176" width="90" height="7" rx="3.5" fill="#8C7CFF" opacity="0.6" />
        <rect x="134" y="206" width="58" height="7" rx="3.5" fill="#8C7CFF" />
        <rect x="134" y="224" width="40" height="7" rx="3.5" fill="#4FD8F6" />
        <rect x="134" y="242" width="76" height="7" rx="3.5" fill="#8C7CFF" opacity="0.6" />
        <rect x="134" y="272" width="52" height="7" rx="3.5" fill="#8C7CFF" opacity="0.6" />
        <rect x="134" y="290" width="68" height="7" rx="3.5" fill="#4FD8F6" opacity="0.8" />
      </g>

      {/* Fusée */}
      <g className="float-a svg-float" filter="url(#hz-soft)">
        {/* Flamme */}
        <g className="flame">
          <path d="M271 232 Q290 306 309 232 Z" fill="#FFB020" />
          <path d="M279 232 Q290 282 301 232 Z" fill="#FF7A3D" />
        </g>
        {/* Ailerons */}
        <path d="M254 186 L214 254 L256 234 Z" fill="url(#hz-purple)" />
        <path d="M326 186 L366 254 L324 234 Z" fill="url(#hz-purple)" />
        {/* Corps */}
        <path
          d="M290 34 C334 78 344 152 332 226 L248 226 C236 152 246 78 290 34 Z"
          fill="url(#hz-rocket)"
        />
        <path
          d="M312 66 C336 112 340 168 332 226 L314 226 C322 166 320 112 302 58 Z"
          fill="#C9C2FF"
          opacity="0.55"
        />
        {/* Nez */}
        <path d="M290 34 C306 50 318 72 324 96 L256 96 C262 72 274 50 290 34 Z" fill="url(#hz-purple)" />
        {/* Hublot */}
        <circle cx="290" cy="146" r="25" fill="#E9E6FF" />
        <circle cx="290" cy="146" r="19" fill="#2B2A7A" />
        <circle cx="290" cy="146" r="13" fill="#5A8CFF" />
        <circle cx="284" cy="140" r="4.5" fill="#fff" opacity="0.75" />
        {/* Tuyère */}
        <rect x="266" y="224" width="48" height="12" rx="5" fill="#7C6CFF" />
      </g>

      {/* Nuages de fumée */}
      <g fill="#FFFFFF" filter="url(#hz-soft)">
        <circle cx="214" cy="326" r="20" />
        <circle cx="240" cy="312" r="28" />
        <circle cx="270" cy="298" r="34" />
        <circle cx="308" cy="296" r="36" />
        <circle cx="342" cy="312" r="28" />
        <circle cx="364" cy="326" r="19" />
        <circle cx="290" cy="326" r="30" />
      </g>

      {/* Téléphone */}
      <g className="float-b svg-float" filter="url(#hz-shadow)">
        <rect x="388" y="170" width="98" height="172" rx="20" fill="#FFFFFF" stroke="#D8D6F8" strokeWidth="2" />
        <rect x="397" y="183" width="80" height="146" rx="11" fill="#F3F3FF" />
        <rect x="422" y="176" width="30" height="4" rx="2" fill="#D8D6F8" />
        <circle cx="437" cy="232" r="23" fill="none" stroke="#E0DEFF" strokeWidth="9" />
        <circle
          cx="437"
          cy="232"
          r="23"
          fill="none"
          stroke="#35C9F2"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="95 145"
          transform="rotate(-90 437 232)"
        />
        <rect x="408" y="272" width="58" height="6" rx="3" fill="#C9C5F5" />
        <rect x="408" y="286" width="42" height="6" rx="3" fill="#DAD7F8" />
        <rect x="408" y="300" width="52" height="6" rx="3" fill="#DAD7F8" />
      </g>

      {/* Carte graphique */}
      <g className="float-c svg-float" filter="url(#hz-shadow)">
        <rect x="30" y="190" width="156" height="100" rx="15" fill="url(#hz-chart)" />
        <rect x="46" y="204" width="48" height="6" rx="3" fill="#fff" opacity="0.75" />
        <rect x="46" y="217" width="30" height="5" rx="2.5" fill="#fff" opacity="0.4" />
        <path
          d="M46 268 L74 250 L98 258 L128 232 L152 242 L170 220 L170 276 L46 276 Z"
          fill="#fff"
          opacity="0.16"
        />
        <polyline
          points="46,268 74,250 98,258 128,232 152,242 170,220"
          fill="none"
          stroke="#7BEBFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Badge code */}
      <g className="float-b svg-float" filter="url(#hz-shadow)">
        <polygon points="70,58 100,75 100,109 70,126 40,109 40,75" fill="#1E1B5C" />
        <text
          x="70"
          y="100"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fontSize="22"
          fill="#5CE1FF"
        >
          {"</>"}
        </text>
      </g>

      {/* Engrenage */}
      <g className="float-a svg-float" filter="url(#hz-soft)">
        <circle
          cx="478"
          cy="352"
          r="40"
          fill="none"
          stroke="#6A4BF0"
          strokeWidth="13"
          strokeDasharray="14 11.1"
        />
        <circle cx="478" cy="352" r="35" fill="url(#hz-purple)" />
        <circle cx="478" cy="352" r="15" fill="#fff" />
      </g>

      {/* Petits éléments décoratifs */}
      <polygon points="52,318 76,318 64,338" fill="none" stroke="#5B3FE4" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="150" cy="420" r="5" fill="none" stroke="#5B3FE4" strokeWidth="1.5" />
      <circle cx="524" cy="210" r="5" fill="#5B3FE4" />
      <circle cx="116" cy="40" r="4" fill="#2F6BFF" opacity="0.6" />
      <circle cx="262" cy="430" r="4" fill="#2F6BFF" opacity="0.5" />
      <path d="M404 64 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" fill="#5B3FE4" opacity="0.7" />
    </svg>
  );
}
