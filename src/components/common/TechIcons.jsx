export function TechIcon({ id, size = 20, className = '' }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.6',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': true,
  }

  switch (id) {
    case 'python':
      return (
        <svg {...common}>
          <path d="M12 3c-2.8 0-3 1.2-3 2.5V8h6v1H7.5C5.6 9 4 10.6 4 13s1.6 4 3.5 4H9v-2.2C9 13 10.3 11.8 12 11.8h4.2c1.5 0 2.8-1.2 2.8-2.8V5.5C19 4 16.5 3 12 3Z" />
          <circle cx="10.2" cy="5.6" r="0.65" fill="currentColor" stroke="none" />
          <path d="M12 21c2.8 0 3-1.2 3-2.5V16H9v-1h7.5c1.9 0 3.5-1.6 3.5-4s-1.6-4-3.5-4H15v2.2c0 1.8-1.3 3-3 3H7.8C6.3 12.2 5 13.4 5 15v3.5C5 20 7.5 21 12 21Z" />
          <circle cx="13.8" cy="18.4" r="0.65" fill="currentColor" stroke="none" />
        </svg>
      )

    case 'c':
      return (
        <svg {...common}>
          <polygon points="12 2.8 20 7.4 20 16.6 12 21.2 4 16.6 4 7.4 12 2.8" />
          <path d="M15.4 9.5a4.2 4.2 0 1 0 0 5" strokeWidth="1.9" />
        </svg>
      )

    case 'html':
      return (
        <svg {...common}>
          <path d="M4.5 3h15l-1.4 15.2L12 21l-6.1-2.8L4.5 3Z" />
          <path d="M8.4 7.5h7.2l-.3 2.5H8.8l.3 2.6h6l-.5 3.6-2.6.9-2.6-.9-.2-1.6" />
        </svg>
      )

    case 'css':
      return (
        <svg {...common}>
          <path d="M4.5 3h15l-1.4 15.2L12 21l-6.1-2.8L4.5 3Z" />
          <path d="M8.2 7.5h7.6l-.4 3.2H9.2l4.9.1-.4 4.8L12 16.4l-1.8-.8-.2-1.5" />
        </svg>
      )

    case 'javascript':
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M10.5 11.2v5a1.6 1.6 0 0 1-1.6 1.6h-.5" strokeWidth="1.8" />
          <path
            d="M17.2 12a1.7 1.7 0 0 0-1.6-.9c-1 0-1.7.6-1.7 1.4 0 .9.7 1.3 1.7 1.6 1.1.3 1.8.8 1.8 1.8 0 1-.8 1.8-2 1.8-.9 0-1.6-.4-2-1"
            strokeWidth="1.7"
          />
        </svg>
      )

    case 'react':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.7"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.7"
            transform="rotate(120 12 12)"
          />
        </svg>
      )

    case 'sql':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="7.2" ry="2.8" />
          <path d="M4.8 6v12c0 1.55 3.22 2.8 7.2 2.8s7.2-1.25 7.2-2.8V6" />
          <path d="M4.8 12c0 1.55 3.22 2.8 7.2 2.8s7.2-1.25 7.2-2.8" />
        </svg>
      )

    case 'mongodb':
      return (
        <svg {...common}>
          <path d="M12 3c2.4 2.7 4.7 5.7 4.7 9.3 0 3.7-2.2 6.2-4.7 7.7-2.5-1.5-4.7-4-4.7-7.7C7.3 8.7 9.6 5.7 12 3Z" />
          <path d="M12 7v14" />
        </svg>
      )

    case 'aws':
      return (
        <svg {...common}>
          <path d="M7.2 14.5h9.8a3.2 3.2 0 0 0 .4-6.38A4.6 4.6 0 0 0 8.5 7.4a3.6 3.6 0 0 0-1.3 7.1Z" />
          <path d="M5.5 17.4c3.6 2.3 9.4 2.3 13-.2" />
          <path d="M16.5 16.9l2.1.3-.3 2" />
        </svg>
      )

    case 'threejs':
      return (
        <svg {...common}>
          <polygon points="4 4.5 20 8.8 8.3 20.5 4 4.5" />
          <path d="M12 6.65 14.15 14.65 6.15 12.5" />
          <path d="M12 6.65 6.15 12.5" />
          <path d="M14.15 14.65 6.15 12.5" />
        </svg>
      )

    case 'powerbi':
      return (
        <svg {...common}>
          <rect x="4" y="12.5" width="4" height="7.5" rx="1" />
          <rect x="10" y="8.5" width="4" height="11.5" rx="1" />
          <rect x="16" y="4.5" width="4" height="15.5" rx="1" />
        </svg>
      )

    case 'analytics':
      return (
        <svg {...common}>
          <path d="M4 19.5h16" />
          <path d="M4 4.5v15" />
          <path d="m7.5 14.5 3.6-3.6 3 2.7 4.9-5.6" />
          <circle cx="7.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="11.1" cy="10.9" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.1" cy="13.6" r="1" fill="currentColor" stroke="none" />
          <circle cx="19" cy="8" r="1" fill="currentColor" stroke="none" />
        </svg>
      )

    default:
      return null
  }
}
