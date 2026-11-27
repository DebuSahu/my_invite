import React from 'react';

export function SacredGaneshaCrest({ size = 230, className = '' }) {
  const outerPetals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerDots = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`sacred-ganesha-crest ${className}`}
      role="img"
      aria-label="Sacred Shri Ganesha Emblem"
    >
      <defs>
        <linearGradient id="ganesha-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="35%" stopColor="#E6BA53" />
          <stop offset="70%" stopColor="#C48F23" />
          <stop offset="100%" stopColor="#FFE58F" />
        </linearGradient>
        <radialGradient id="ganesha-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFBA42" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#9A142E" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#3B0712" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ganesha-medallion" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#6D1025" />
          <stop offset="75%" stopColor="#3D0613" />
          <stop offset="100%" stopColor="#26030B" />
        </radialGradient>
        <filter id="ganesha-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ambient divine aura */}
      <circle cx="130" cy="130" r="126" fill="url(#ganesha-aura)" />

      {/* Slowly rotating 16-petal lotus chakra */}
      <g className="mandala-spin-slow" style={{ transformOrigin: '130px 130px' }}>
        <circle
          cx="130"
          cy="130"
          r="116"
          stroke="url(#ganesha-gold)"
          strokeWidth="1"
          strokeDasharray="3 5"
          opacity="0.7"
        />
        {outerPetals.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 130 130)`}>
            <path
              d="M130 14 C138 28, 139 40, 130 48 C121 40, 122 28, 130 14 Z"
              fill="url(#ganesha-gold)"
              fillOpacity="0.22"
              stroke="url(#ganesha-gold)"
              strokeWidth="1.2"
            />
          </g>
        ))}
        {innerDots.map((deg) => (
          <circle
            key={`dot-${deg}`}
            cx="130"
            cy="39"
            r="1.8"
            fill="#FFE694"
            transform={`rotate(${deg} 130 130)`}
          />
        ))}
      </g>

      {/* Medallion core */}
      <circle
        cx="130"
        cy="130"
        r="84"
        fill="url(#ganesha-medallion)"
        stroke="url(#ganesha-gold)"
        strokeWidth="2.4"
      />
      <circle
        cx="130"
        cy="130"
        r="77"
        stroke="url(#ganesha-gold)"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />

      {/* Calligraphic Lord Ganesha gold-foil art */}
      <g filter="url(#ganesha-glow)" strokeLinecap="round" strokeLinejoin="round">
        {/* Mukut (Sacred Three-Tiered Crown) */}
        <path
          d="M114 82 Q130 74 146 82"
          stroke="url(#ganesha-gold)"
          strokeWidth="3.2"
          fill="none"
        />
        <path
          d="M118 74 Q130 66 142 74"
          stroke="url(#ganesha-gold)"
          strokeWidth="2.8"
          fill="none"
        />
        <path
          d="M123 66 Q130 58 137 66"
          stroke="url(#ganesha-gold)"
          strokeWidth="2.4"
          fill="none"
        />
        <path
          d="M130 51 L133.5 58 L130 61 L126.5 58 Z"
          fill="url(#ganesha-gold)"
        />

        {/* Graceful Ears */}
        <path
          d="M112 88 C94 82, 83 97, 89 114 C94 126, 108 124, 113 113"
          stroke="url(#ganesha-gold)"
          strokeWidth="3"
          fill="url(#ganesha-gold)"
          fillOpacity="0.12"
        />
        <path
          d="M148 88 C166 82, 177 97, 171 114 C166 126, 152 124, 147 113"
          stroke="url(#ganesha-gold)"
          strokeWidth="3"
          fill="url(#ganesha-gold)"
          fillOpacity="0.12"
        />

        {/* Forehead & Sacred Tilak */}
        <path
          d="M115 89 C122 83, 138 83, 145 89"
          stroke="url(#ganesha-gold)"
          strokeWidth="2.4"
          fill="none"
        />
        <path
          d="M127 89 L127 95 Q130 98 133 95 L133 89"
          stroke="#FF8C32"
          strokeWidth="1.9"
          fill="none"
        />
        <circle cx="130" cy="92.5" r="1.8" fill="#FF6B2B" />

        {/* Serene Eyes */}
        <path
          d="M117 101 Q122 97.5 126 101"
          stroke="url(#ganesha-gold)"
          strokeWidth="2.1"
          fill="none"
        />
        <path
          d="M134 101 Q138 97.5 143 101"
          stroke="url(#ganesha-gold)"
          strokeWidth="2.1"
          fill="none"
        />

        {/* Iconic Curved Trunk (Vamamukhi) */}
        <path
          d="M130 103 C131 124, 131 141, 121 151 C113 158, 101 154, 102 144 C103 137, 111 138, 112 144"
          stroke="url(#ganesha-gold)"
          strokeWidth="5.2"
          fill="none"
        />
        {/* Golden Modak / Blessing Orb */}
        <circle cx="107" cy="144" r="2.2" fill="#FFF3B8" />

        {/* Tusks */}
        <path
          d="M137 112 Q144 119 140 127"
          stroke="#FFF4CC"
          strokeWidth="2.6"
          fill="none"
        />
        <path
          d="M122 113 Q118 117 120 121"
          stroke="#FFF4CC"
          strokeWidth="2.2"
          fill="none"
        />

        {/* Shoulders & Sacred Chest Curve */}
        <path
          d="M95 152 C91 167, 109 175, 130 175 C151 175, 169 167, 165 152"
          stroke="url(#ganesha-gold)"
          strokeWidth="3.2"
          fill="none"
        />
        {/* Sacred Janeu / Garland arc */}
        <path
          d="M111 160 Q130 170 149 160"
          stroke="#FF9D3B"
          strokeWidth="1.6"
          strokeDasharray="2 3"
          fill="none"
        />

        {/* Blooming Lotus Pedestal */}
        <path
          d="M130 179 C136 184, 137 192, 130 197 C123 192, 124 184, 130 179 Z"
          fill="url(#ganesha-gold)"
          fillOpacity="0.88"
        />
        <path
          d="M118 181 C124 186, 123 193, 114 195 C112 189, 114 184, 118 181 Z"
          fill="url(#ganesha-gold)"
          fillOpacity="0.65"
        />
        <path
          d="M142 181 C136 186, 137 193, 146 195 C148 189, 146 184, 142 181 Z"
          fill="url(#ganesha-gold)"
          fillOpacity="0.65"
        />
        <path
          d="M105 186 Q130 202 155 186"
          stroke="url(#ganesha-gold)"
          strokeWidth="1.6"
          fill="none"
        />
      </g>
    </svg>
  );
}

export function LitDiya({ className = '', size = 76 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`lit-diya ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="diya-halo" cx="50%" cy="38%" r="50%">
          <stop offset="0%" stopColor="#FFD86B" stopOpacity="0.6" />
          <stop offset="60%" stopColor="#FF771C" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#FF771C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="diya-brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE999" />
          <stop offset="45%" stopColor="#D49B2A" />
          <stop offset="100%" stopColor="#8B5A12" />
        </linearGradient>
        <linearGradient id="diya-flame-outer" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF7BE" />
          <stop offset="45%" stopColor="#FFA928" />
          <stop offset="100%" stopColor="#E64A19" />
        </linearGradient>
      </defs>

      <circle cx="48" cy="36" r="34" fill="url(#diya-halo)" className="diya-glow-pulse" />

      {/* Animated Flame */}
      <g className="diya-flame-flicker" style={{ transformOrigin: '48px 50px' }}>
        <path
          d="M48 14 C56 26, 61 36, 56 45 C53 50, 43 50, 40 45 C35 36, 40 26, 48 14 Z"
          fill="url(#diya-flame-outer)"
        />
        <path
          d="M48 24 C52 31, 54 38, 51 43 C49 46, 47 46, 45 43 C42 38, 44 31, 48 24 Z"
          fill="#FFFBE0"
        />
      </g>

      {/* Wick */}
      <rect x="46.7" y="47" width="2.6" height="6" rx="1" fill="#3C1E0B" />

      {/* Ornate Brass Diya Bowl */}
      <path
        d="M18 54 C28 52, 68 52, 78 54 C74 68, 63 75, 48 75 C33 75, 22 68, 18 54 Z"
        fill="url(#diya-brass)"
        stroke="#FFF0B2"
        strokeWidth="1.2"
      />
      <path
        d="M22 54 Q48 61 74 54"
        stroke="#7D4908"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M36 75 L32 82 L64 82 L60 75 Z"
        fill="url(#diya-brass)"
        stroke="#FFE58F"
        strokeWidth="1"
      />
    </svg>
  );
}

export function SacredKalash({ size = 84, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kalash-pot" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFF0AE" />
          <stop offset="45%" stopColor="#D69E2E" />
          <stop offset="100%" stopColor="#8C580F" />
        </linearGradient>
        <linearGradient id="mango-leaf" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4CAF50" />
          <stop offset="100%" stopColor="#1B5E20" />
        </linearGradient>
      </defs>

      {/* Five Auspicious Mango Leaves */}
      <path d="M50 38 C42 22, 34 15, 22 18 C27 29, 36 37, 48 40 Z" fill="url(#mango-leaf)" />
      <path d="M50 38 C58 22, 66 15, 78 18 C73 29, 64 37, 52 40 Z" fill="url(#mango-leaf)" />
      <path d="M46 37 C36 27, 25 27, 17 34 C26 40, 37 42, 46 40 Z" fill="#2E7D32" />
      <path d="M54 37 C64 27, 75 27, 83 34 C74 40, 63 42, 54 40 Z" fill="#2E7D32" />

      {/* Sacred Coconut */}
      <ellipse cx="50" cy="28" rx="13" ry="15" fill="#6D3B1A" stroke="#C58B43" strokeWidth="1.2" />
      <path d="M42 22 Q50 18 58 22" stroke="#8C5229" strokeWidth="1.2" fill="none" />
      <circle cx="50" cy="24" r="2.2" fill="#E63946" />

      {/* Neck & Rim */}
      <path
        d="M35 39 L65 39 L60 48 L40 48 Z"
        fill="url(#kalash-pot)"
        stroke="#FFF0B2"
        strokeWidth="1"
      />

      {/* Brass Pot Body */}
      <path
        d="M40 48 C25 56, 23 78, 37 88 C43 92, 57 92, 63 88 C77 78, 75 56, 60 48 Z"
        fill="url(#kalash-pot)"
        stroke="#FFF0B2"
        strokeWidth="1.3"
      />

      {/* Sacred Mauli Thread */}
      <path d="M35 55 Q50 61 65 55" stroke="#B71C1C" strokeWidth="2.5" fill="none" />

      {/* Sacred Om Mark */}
      <text
        x="50"
        y="76"
        textAnchor="middle"
        fill="#5D0A1B"
        fontSize="18"
        fontWeight="700"
        fontFamily="serif"
      >
        ॐ
      </text>

      {/* Base */}
      <path d="M37 90 L63 90 L66 96 L34 96 Z" fill="url(#kalash-pot)" stroke="#FFE484" strokeWidth="1" />
    </svg>
  );
}

export function SwingingToranGarland({ className = '' }) {
  const loops = [0, 1, 2, 3, 4, 5];

  return (
    <div className={`toran-wrapper ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 115"
        preserveAspectRatio="xMidYMin slice"
        className="toran-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="toran-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E6B44B" />
            <stop offset="50%" stopColor="#FFF0A8" />
            <stop offset="100%" stopColor="#D49B2A" />
          </linearGradient>
        </defs>

        {loops.map((i) => {
          const x0 = i * 200;
          const xMid = x0 + 100;
          const x1 = x0 + 200;
          const flowers = [0.16, 0.33, 0.5, 0.67, 0.84];
          return (
            <g key={i}>
              {/* Mango leaves along top */}
              {[0.12, 0.28, 0.44, 0.6, 0.76, 0.92].map((t, li) => {
                const lx = x0 + t * 200;
                return (
                  <path
                    key={`leaf-${li}`}
                    d={`M${lx} 2 C${lx - 7} 16, ${lx - 5} 26, ${lx} 32 C${lx + 5} 26, ${lx + 7} 16, ${lx} 2 Z`}
                    fill={li % 2 === 0 ? '#2E7D32' : '#1B5E20'}
                    stroke="#81C784"
                    strokeOpacity="0.35"
                    strokeWidth="0.7"
                  />
                );
              })}

              {/* Festive Marigold Garland Swag */}
              <path
                d={`M${x0} 8 Q${xMid} 74 ${x1} 8`}
                stroke="#D97706"
                strokeWidth="4"
                fill="none"
              />
              {flowers.map((t, fi) => {
                const fx = x0 + t * 200;
                const fy = 8 + 4 * t * (1 - t) * 33;
                const isCenter = fi === 2;
                return (
                  <g key={`fl-${fi}`}>
                    <circle
                      cx={fx}
                      cy={fy}
                      r={isCenter ? 11 : 8.5}
                      fill={fi % 2 === 0 ? '#F59E0B' : '#EA580C'}
                      stroke="#FDE68A"
                      strokeWidth="1.2"
                    />
                    <circle cx={fx} cy={fy} r={isCenter ? 4.5 : 3.2} fill="#B91C1C" />
                  </g>
                );
              })}

              {/* Hanging Temple Bell at Joint */}
              {i > 0 && (
                <g className="toran-bell-sway" style={{ transformOrigin: `${x0}px 12px` }}>
                  <line x1={x0} y1="8" x2={x0} y2="48" stroke="url(#toran-gold)" strokeWidth="2" />
                  <circle cx={x0} cy="30" r="4" fill="#DC2626" stroke="#FDE68A" strokeWidth="1" />
                  <path
                    d={`M${x0 - 9} 62 C${x0 - 8} 48, ${x0 + 8} 48, ${x0 + 9} 62 Z`}
                    fill="url(#toran-gold)"
                    stroke="#FFF4CC"
                    strokeWidth="1"
                  />
                  <circle cx={x0} cy="65" r="2.8" fill="#FFF0A8" />
                </g>
              )}

                  {/* Hanging Diya Bulb & Marigold Tassel at Center Dip */}
              <g className="toran-tassel-sway" style={{ transformOrigin: `${xMid}px 42px` }}>
                <line x1={xMid} y1="45" x2={xMid} y2="75" stroke="#FCD34D" strokeWidth="1.8" />
                <circle cx={xMid} cy="72" r="5.5" fill="#F59E0B" />
                <circle cx={xMid} cy="83" r="4.5" fill="#DC2626" />
                <circle cx={xMid} cy="92" r="3" fill="#FDE047" />
              </g>

              {/* Twinkling Golden Fairy-Light Sparkles along Swag */}
              <circle
                cx={x0 + 54}
                cy={32}
                r="2.8"
                fill="#FFF8C8"
                className="toran-fairy-bulb"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
              <circle
                cx={x0 + 146}
                cy={32}
                r="2.8"
                fill="#FFE082"
                className="toran-fairy-bulb"
                style={{ animationDelay: `${i * 0.35 + 0.7}s` }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function RoyalDivider({ className = '' }) {
  return (
    <div className={`royal-divider ${className}`} aria-hidden="true">
      <svg viewBox="0 0 560 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="div-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="25%" stopColor="#D4AF37" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#FFF0A6" stopOpacity="1" />
            <stop offset="75%" stopColor="#D4AF37" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M12 22 L236 22" stroke="url(#div-gold)" strokeWidth="1.5" />
        <path d="M324 22 L548 22" stroke="url(#div-gold)" strokeWidth="1.5" />
        <path
          d="M236 22 Q250 10 264 22 Q250 34 236 22 Z"
          fill="#E5B84B"
          fillOpacity="0.3"
          stroke="#F7D774"
          strokeWidth="1.3"
        />
        <path
          d="M324 22 Q310 10 296 22 Q310 34 324 22 Z"
          fill="#E5B84B"
          fillOpacity="0.3"
          stroke="#F7D774"
          strokeWidth="1.3"
        />
        {/* Central Lotus Diamond */}
        <path
          d="M280 5 C288 15, 294 22, 280 39 C266 22, 272 15, 280 5 Z"
          fill="#F5CE62"
          stroke="#FFF3C4"
          strokeWidth="1.2"
          className="divider-lotus-pulse"
        />
        <circle cx="280" cy="22" r="3.5" fill="#7A0F24" />
        <circle cx="218" cy="22" r="2.2" fill="#F5CE62" />
        <circle cx="342" cy="22" r="2.2" fill="#F5CE62" />
      </svg>
    </div>
  );
}

export function VarmalaUnionEmblem({ size = 128 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="varmala-emblem"
      aria-label="Sacred Union Crest M and S"
    >
      <defs>
        <linearGradient id="union-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0B0" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9E6E14" />
        </linearGradient>
      </defs>
      {/* Slowly Spinning Intertwined Floral Wreath */}
      <g className="mandala-spin-slow" style={{ transformOrigin: '70px 70px' }}>
        <circle
          cx="70"
          cy="70"
          r="58"
          stroke="url(#union-gold)"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <circle
            key={deg}
            cx="70"
            cy="12"
            r="3.8"
            fill={deg % 90 === 0 ? '#F59E0B' : '#E11D48'}
            stroke="#FDE68A"
            strokeWidth="0.9"
            transform={`rotate(${deg} 70 70)`}
          />
        ))}
      </g>
      <circle cx="70" cy="70" r="50" fill="#4A0817" stroke="url(#union-gold)" strokeWidth="2.4" />
      <text
        x="47"
        y="78"
        textAnchor="middle"
        fill="#FFE58F"
        fontSize="26"
        fontFamily="Cinzel Decorative, Georgia, serif"
        fontWeight="700"
      >
        M
      </text>
      <text
        x="70"
        y="76"
        textAnchor="middle"
        fill="#FB7185"
        fontSize="16"
        fontFamily="serif"
      >
        ♥
      </text>
      <text
        x="93"
        y="78"
        textAnchor="middle"
        fill="#FFE58F"
        fontSize="26"
        fontFamily="Cinzel Decorative, Georgia, serif"
        fontWeight="700"
      >
        S
      </text>
      <text
        x="70"
        y="102"
        textAnchor="middle"
        fill="#F3D27A"
        fontSize="10"
        letterSpacing="2"
        fontFamily="Cinzel, serif"
      >
        शुभ विवाह
      </text>
    </svg>
  );
}

export function PalaceDomeIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`palace-illustration ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="palace-gold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FCE79C" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#B8831E" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {/* Left Chhatri Pavilion */}
      <path d="M90 110 Q115 72 140 110 Z" fill="url(#palace-gold)" stroke="#F6D365" strokeWidth="1.2" />
      <line x1="115" y1="72" x2="115" y2="60" stroke="#F6D365" strokeWidth="1.5" />
      <rect x="94" y="110" width="42" height="58" fill="#5C0D1F" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M105 168 L105 130 Q115 118 125 130 L125 168 Z" fill="#F59E0B" fillOpacity="0.35" />

      {/* Right Chhatri Pavilion */}
      <path d="M500 110 Q525 72 550 110 Z" fill="url(#palace-gold)" stroke="#F6D365" strokeWidth="1.2" />
      <line x1="525" y1="72" x2="525" y2="60" stroke="#F6D365" strokeWidth="1.5" />
      <rect x="504" y="110" width="42" height="58" fill="#5C0D1F" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M515 168 L515 130 Q525 118 535 130 L535 168 Z" fill="#F59E0B" fillOpacity="0.35" />

      {/* Connecting Palace Walls */}
      <rect x="136" y="120" width="368" height="48" fill="#460816" stroke="#D4AF37" strokeWidth="1.2" />

      {/* Central Grand Royal Dome */}
      <path d="M244 96 C246 46, 394 46, 396 96 Z" fill="url(#palace-gold)" stroke="#FFE58F" strokeWidth="1.5" />
      <line x1="320" y1="54" x2="320" y2="26" stroke="#FFE58F" strokeWidth="2" />
      <circle cx="320" cy="36" r="4" fill="#FFE58F" />
      <rect x="234" y="96" width="172" height="72" fill="#5B0C1E" stroke="#F4D078" strokeWidth="1.4" />

      {/* Flanking Twin Minarets */}
      <path d="M180 105 Q196 76 212 105 Z" fill="url(#palace-gold)" stroke="#F4D078" strokeWidth="1.1" />
      <rect x="184" y="105" width="24" height="63" fill="#4F091A" stroke="#D4AF37" strokeWidth="1.1" />
      <path d="M428 105 Q444 76 460 105 Z" fill="url(#palace-gold)" stroke="#F4D078" strokeWidth="1.1" />
      <rect x="432" y="105" width="24" height="63" fill="#4F091A" stroke="#D4AF37" strokeWidth="1.1" />

      {/* Glowing Jharokha Palace Arches */}
      {[260, 300, 340, 380].map((cx) => (
        <path
          key={cx}
          d={`M${cx - 10} 154 L${cx - 10} 126 Q${cx} 112 ${cx + 10} 126 L${cx + 10} 154 Z`}
          fill="#FBBF24"
          fillOpacity="0.32"
          stroke="#FDE68A"
          strokeWidth="1.1"
        />
      ))}

      {/* Grand Ground Base */}
      <line x1="40" y1="168" x2="600" y2="168" stroke="#F4D078" strokeWidth="2" />
      <line x1="70" y1="175" x2="570" y2="175" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="1" />
    </svg>
  );
}
