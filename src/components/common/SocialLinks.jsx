import { ArrowUpRight } from 'lucide-react'
import { SOCIAL_LINKS } from '@/data/profile'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'
import './SocialLinks.css'

const ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
}

export function SocialLinks({
  variant = 'labeled',
  iconSize = 16,
  className = '',
  onPlaceholderClick,
}) {
  return (
    <div className={`social-links social-links--${variant} ${className}`.trim()}>
      {SOCIAL_LINKS.map((link) => {
        const Icon = ICON_MAP[link.id]
        const handleClick = (event) => {
          if (link.isPlaceholder && onPlaceholderClick) {
            event.preventDefault()
            onPlaceholderClick(`${link.label} profile URL can be added in src/data/profile.js.`)
          }
        }

        return (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="social-link"
            aria-label={
              link.isPlaceholder
                ? `${link.label} profile link (placeholder)`
                : link.label
            }
            data-placeholder={link.isPlaceholder || undefined}
            onClick={handleClick}
          >
            {Icon && <Icon size={iconSize} />}
            {variant !== 'icon' && (
              <>
                <span className="social-link__label">{link.label}</span>
                <ArrowUpRight
                  size={13}
                  className="social-link__arrow"
                  aria-hidden="true"
                />
              </>
            )}
          </a>
        )
      })}
    </div>
  )
}
