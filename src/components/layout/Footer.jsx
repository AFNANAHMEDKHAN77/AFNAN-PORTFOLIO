import { ArrowUp } from 'lucide-react'
import { CONTACT_DATA } from '@/data/contact'
import { PROFILE } from '@/data/profile'
import './Footer.css'

export function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    window.history.replaceState(null, '', '#home')
  }

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__mark">
            {PROFILE.displayName}
            <span className="site-footer__dot" aria-hidden="true" />
          </span>
          <span className="site-footer__credit">{CONTACT_DATA.footerCredit}</span>
        </div>

        <p className="site-footer__copyright">{CONTACT_DATA.copyright}</p>

        <button
          type="button"
          className="site-footer__top"
          onClick={handleBackToTop}
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <span className="site-footer__top-icon" aria-hidden="true">
            <ArrowUp size={14} strokeWidth={1.85} />
          </span>
        </button>
      </div>
    </footer>
  )
}
