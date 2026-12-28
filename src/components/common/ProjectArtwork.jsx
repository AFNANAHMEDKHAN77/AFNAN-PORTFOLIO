import './ProjectArtwork.css'

/* Renders a real project screenshot when provided, otherwise an abstract schematic */
export function ProjectArtwork({
  projectId,
  variant = 'card',
  image = null,
  imageAlt = '',
}) {
  if (image) {
    return (
      <div className={`project-art project-art--${variant} project-art--photo`}>
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="project-art__img"
        />
        <div className="project-art__scrim" aria-hidden="true" />
      </div>
    )
  }

  return (
    <div
      className={`project-art project-art--${variant}`}
      aria-hidden="true"
    >
      <div className="project-art__grid" />
      <ArtworkMotif projectId={projectId} />
      <span className="project-art__tag">Schematic</span>
    </div>
  )
}

function ArtworkMotif({ projectId }) {
  switch (projectId) {
    case 'campus-nav':
      return (
        <svg viewBox="0 0 400 220" className="project-art__svg">
          <g stroke="rgba(244,244,245,0.12)" strokeWidth="1" fill="none">
            <path d="M40 165 L120 120 L195 148 L275 82 L355 58" />
            <path d="M40 85 L120 120 L175 60 L275 82 L335 162" />
            <path d="M120 120 L125 182 L245 182 L275 82" />
            <path d="M175 60 L255 34 L355 58" />
          </g>
          <path
            d="M40 165 L120 120 L175 60 L275 82 L355 58"
            stroke="#d6b98c"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="40" cy="165" r="5" fill="#d6b98c" />
          <circle cx="40" cy="165" r="11" stroke="#d6b98c" strokeOpacity="0.35" fill="none" />
          <circle cx="120" cy="120" r="3.5" fill="#18181f" stroke="#d6b98c" strokeWidth="1.5" />
          <circle cx="175" cy="60" r="3.5" fill="#18181f" stroke="#d6b98c" strokeWidth="1.5" />
          <circle cx="275" cy="82" r="3.5" fill="#18181f" stroke="#d6b98c" strokeWidth="1.5" />
          <circle cx="355" cy="58" r="5.5" fill="#09090b" stroke="#e5cca3" strokeWidth="2" />
          <circle cx="195" cy="148" r="2.5" fill="rgba(244,244,245,0.28)" />
          <circle cx="335" cy="162" r="2.5" fill="rgba(244,244,245,0.28)" />
        </svg>
      )

    case 'smart-visitor-counter':
      return (
        <svg viewBox="0 0 400 220" className="project-art__svg">
          <g fill="none" stroke="rgba(244,244,245,0.16)" strokeWidth="1.2">
            <rect x="34" y="84" width="66" height="52" rx="8" />
            <rect x="132" y="64" width="66" height="92" rx="8" stroke="#d6b98c" strokeOpacity="0.55" />
            <rect x="230" y="84" width="62" height="52" rx="8" />
            <ellipse cx="338" cy="88" rx="28" ry="11" stroke="#d6b98c" strokeOpacity="0.65" />
            <path d="M310 88v44c0 6 12.5 11 28 11s28-5 28-11V88" stroke="#d6b98c" strokeOpacity="0.65" />
          </g>
          <path
            d="M100 110h32M198 110h32M292 110h18"
            stroke="#d6b98c"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          <circle cx="67" cy="110" r="9" stroke="#d6b98c" strokeOpacity="0.45" fill="none" />
          <circle cx="67" cy="110" r="3.5" fill="#d6b98c" />
          <path d="M150 110h30M150 94h20M150 126h24" stroke="rgba(244,244,245,0.35)" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="247" y="100" width="28" height="20" rx="3" stroke="#d6b98c" strokeOpacity="0.6" fill="rgba(214,185,140,0.08)" />
        </svg>
      )

    case 'velora':
      return (
        <svg viewBox="0 0 400 220" className="project-art__svg">
          <g fill="none" stroke="rgba(244,244,245,0.16)" strokeWidth="1">
            <circle cx="200" cy="110" r="76" />
            <ellipse cx="200" cy="110" rx="34" ry="76" />
            <ellipse cx="200" cy="110" rx="76" ry="26" />
            <line x1="124" y1="110" x2="276" y2="110" />
            <line x1="200" y1="34" x2="200" y2="186" />
          </g>
          <path
            d="M148 134 Q200 48 258 92"
            stroke="#d6b98c"
            strokeWidth="2"
            strokeDasharray="4 4"
            fill="none"
          />
          <path
            d="M258 92 Q232 142 182 152"
            stroke="#d6b98c"
            strokeWidth="1.4"
            strokeOpacity="0.65"
            fill="none"
          />
          <circle cx="148" cy="134" r="4" fill="#d6b98c" />
          <circle cx="258" cy="92" r="4.5" fill="#09090b" stroke="#e5cca3" strokeWidth="1.8" />
          <circle cx="182" cy="152" r="3" fill="#d6b98c" fillOpacity="0.7" />
        </svg>
      )

    case 'staywise':
      return (
        <svg viewBox="0 0 400 220" className="project-art__svg">
          <g strokeWidth="1.2">
            {[0, 1, 2, 3, 4].map((col) =>
              [0, 1, 2].map((row) => {
                const active =
                  (col === 1 && row === 0) ||
                  (col === 2 && row === 1) ||
                  (col === 3 && row === 0) ||
                  (col === 0 && row === 2) ||
                  (col === 4 && row === 1)
                const x = 66 + col * 56
                const y = 44 + row * 48
                return (
                  <rect
                    key={`${col}-${row}`}
                    x={x}
                    y={y}
                    width="44"
                    height="36"
                    rx="5"
                    fill={
                      active
                        ? 'rgba(214, 185, 140, 0.14)'
                        : 'rgba(244, 244, 245, 0.025)'
                    }
                    stroke={
                      active
                        ? 'rgba(214, 185, 140, 0.65)'
                        : 'rgba(244, 244, 245, 0.14)'
                    }
                  />
                )
              }),
            )}
          </g>
        </svg>
      )

    case 'ipl-analytics':
      return (
        <svg viewBox="0 0 400 180" className="project-art__svg">
          <g fill="rgba(244,244,245,0.08)" stroke="rgba(244,244,245,0.18)" strokeWidth="1">
            <rect x="64" y="106" width="24" height="44" rx="3" />
            <rect x="108" y="84" width="24" height="66" rx="3" />
            <rect x="152" y="96" width="24" height="54" rx="3" />
            <rect
              x="196"
              y="62"
              width="24"
              height="88"
              rx="3"
              fill="rgba(214,185,140,0.18)"
              stroke="#d6b98c"
            />
            <rect x="240" y="76" width="24" height="74" rx="3" />
            <rect
              x="284"
              y="42"
              width="24"
              height="108"
              rx="3"
              fill="rgba(214,185,140,0.14)"
              stroke="rgba(214,185,140,0.75)"
            />
          </g>
          <path
            d="M76 96 L120 74 L164 86 L208 50 L252 66 L296 32"
            fill="none"
            stroke="#d6b98c"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="296" cy="32" r="3.5" fill="#e5cca3" />
        </svg>
      )

    case 'cost-threshold-alarm':
      return (
        <svg viewBox="0 0 400 180" className="project-art__svg">
          <line
            x1="56"
            y1="62"
            x2="344"
            y2="62"
            stroke="#d6b98c"
            strokeWidth="1.5"
            strokeDasharray="6 5"
          />
          <rect
            x="56"
            y="88"
            width="288"
            height="22"
            rx="11"
            fill="rgba(244,244,245,0.04)"
            stroke="rgba(244,244,245,0.16)"
            strokeWidth="1.2"
          />
          <rect
            x="60"
            y="92"
            width="216"
            height="14"
            rx="7"
            fill="rgba(214,185,140,0.45)"
          />
          <circle cx="276" cy="99" r="9" fill="#09090b" stroke="#e5cca3" strokeWidth="2" />
          <path
            d="M308 130c8-8 8-22 0-30M320 138c14-14 14-36 0-48"
            fill="none"
            stroke="#d6b98c"
            strokeOpacity="0.6"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'download-verifier':
      return (
        <svg viewBox="0 0 400 180" className="project-art__svg">
          <g fill="rgba(244,244,245,0.03)" stroke="rgba(244,244,245,0.2)" strokeWidth="1.2">
            <rect x="64" y="42" width="102" height="96" rx="8" />
            <rect x="234" y="42" width="102" height="96" rx="8" stroke="#d6b98c" strokeOpacity="0.55" />
          </g>
          <g stroke="rgba(244,244,245,0.28)" strokeWidth="2" strokeLinecap="round">
            <line x1="86" y1="70" x2="144" y2="70" />
            <line x1="86" y1="90" x2="132" y2="90" />
            <line x1="86" y1="110" x2="140" y2="110" />
            <line x1="256" y1="70" x2="314" y2="70" />
            <line x1="256" y1="90" x2="302" y2="90" />
            <line x1="256" y1="110" x2="310" y2="110" />
          </g>
          <circle cx="200" cy="90" r="18" fill="#09090b" stroke="#d6b98c" strokeWidth="1.6" />
          <path
            d="m192 90 5.5 5.5 11-11"
            fill="none"
            stroke="#e5cca3"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'smart-parking':
      return (
        <svg viewBox="0 0 400 180" className="project-art__svg">
          <g strokeWidth="1.2">
            {[0, 1, 2, 3].map((slot) => {
              const occupied = slot === 0 || slot === 2
              const x = 62 + slot * 72
              return (
                <g key={slot}>
                  <rect
                    x={x}
                    y="40"
                    width="58"
                    height="100"
                    rx="7"
                    fill={
                      occupied
                        ? 'rgba(214,185,140,0.12)'
                        : 'rgba(244,244,245,0.025)'
                    }
                    stroke={
                      occupied
                        ? 'rgba(214,185,140,0.62)'
                        : 'rgba(244,244,245,0.18)'
                    }
                    strokeDasharray={occupied ? undefined : '4 4'}
                  />
                  {occupied && (
                    <rect
                      x={x + 15}
                      y="64"
                      width="28"
                      height="52"
                      rx="5"
                      fill="rgba(214,185,140,0.28)"
                      stroke="#d6b98c"
                    />
                  )}
                </g>
              )
            })}
          </g>
        </svg>
      )

    default:
      return null
  }
}
