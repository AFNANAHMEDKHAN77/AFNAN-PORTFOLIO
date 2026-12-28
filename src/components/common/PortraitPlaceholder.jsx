import { User } from 'lucide-react'
import './PortraitPlaceholder.css'

const SIZE_PIXELS = {
  sm: 68,
  md: 86,
  lg: 120,
}

export function PortraitPlaceholder({
  src = null,
  alt = 'Profile portrait',
  label = 'Portrait placeholder',
  size = 'md',
}) {
  const px = SIZE_PIXELS[size] ?? SIZE_PIXELS.md

  if (src) {
    return (
      <figure
        className={`portrait-frame portrait-frame--photo portrait-frame--${size}`}
      >
        <div className="portrait-frame__media">
          <img
            src={src}
            alt={alt}
            width={px}
            height={px}
            loading="eager"
            decoding="async"
            className="portrait-frame__img"
          />
        </div>
      </figure>
    )
  }

  return (
    <figure
      className={`portrait-frame portrait-frame--placeholder portrait-frame--${size}`}
      aria-label={`${label} — actual photo not yet provided`}
    >
      <div className="portrait-frame__media">
        <User
          size={size === 'lg' ? 32 : 24}
          strokeWidth={1.5}
          className="portrait-frame__icon"
          aria-hidden="true"
        />
      </div>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  )
}
