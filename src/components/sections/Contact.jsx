import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  RotateCcw,
  Send,
} from 'lucide-react'
import { CONTACT_DATA } from '@/data/contact'
import { PROFILE } from '@/data/profile'
import { GitHubIcon, LinkedInIcon } from '@/components/common/SocialIcons'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/utils/gsap'
import './Contact.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const SOCIAL_ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
}

const INITIAL_VALUES = {
  name: '',
  email: '',
  message: '',
}

function validateForm(values) {
  const errors = {}
  const trimmedName = values.name.trim()
  const trimmedEmail = values.email.trim()
  const trimmedMessage = values.message.trim()

  if (!trimmedName) {
    errors.name = 'Please enter your name.'
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter a short message.'
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

export function Contact({ onNotify }) {
  const sectionRef = useRef(null)
  const copyTimerRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const [copied, setCopied] = useState(false)
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [submittedMessage, setSubmittedMessage] = useState(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-contact="header"]', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-contact="header-group"]',
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('[data-contact="panel"]', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-contact="grid"]',
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const handleCopyEmail = async () => {
    try {
      await copyTextToClipboard(CONTACT_DATA.email)
      setCopied(true)
      onNotify?.('Email address copied to clipboard.')
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2400)
    } catch {
      onNotify?.(`Could not copy automatically. Email: ${CONTACT_DATA.email}`)
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm(values)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmittedMessage(null)
      return
    }

    setErrors({})
    setSubmittedMessage({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    })
  }

  const handleReset = () => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setSubmittedMessage(null)
  }

  const headingParts = CONTACT_DATA.heading.endsWith('.')
    ? [CONTACT_DATA.heading.slice(0, -1), '.']
    : [CONTACT_DATA.heading, '']

  const prefilledMailto = submittedMessage
    ? `mailto:${CONTACT_DATA.email}?subject=${encodeURIComponent(
        `Portfolio inquiry from ${submittedMessage.name}`,
      )}&body=${encodeURIComponent(
        `${submittedMessage.message}\n\n— ${submittedMessage.name} (${submittedMessage.email})`,
      )}`
    : `mailto:${CONTACT_DATA.email}`

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container contact__container">
        <header className="contact__header" data-contact="header-group">
          <div className="contact__eyebrow" data-contact="header">
            <span className="contact__eyebrow-rule" aria-hidden="true" />
            <span className="contact__eyebrow-text">{CONTACT_DATA.eyebrow}</span>
          </div>

          <h2
            id="contact-heading"
            className="contact__heading"
            data-contact="header"
          >
            {headingParts[0]}
            {headingParts[1] && (
              <span className="contact__heading-dot">{headingParts[1]}</span>
            )}
          </h2>

          <p className="contact__intro" data-contact="header">
            {CONTACT_DATA.introduction}
          </p>
        </header>

        <div className="contact__grid" data-contact="grid">
          {/* Left column: Direct contact channels */}
          <div className="contact__channels" data-contact="panel">
            {/* Primary email card with copy button */}
            <article className="contact-card contact-card--email">
              <div className="contact-card__top">
                <span className="contact-card__icon-badge" aria-hidden="true">
                  <Mail size={18} strokeWidth={1.7} />
                </span>
                <span className="contact-card__label">Email</span>
              </div>

              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="contact-card__email"
              >
                {CONTACT_DATA.email}
              </a>

              <div className="contact-card__email-actions">
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="contact-chip"
                >
                  <span>Open Email</span>
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className={`contact-chip contact-chip--copy ${copied ? 'contact-chip--copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check size={13} strokeWidth={2.2} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} strokeWidth={1.85} aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </article>

            {/* GitHub & LinkedIn cards */}
            <div className="contact__socials">
              {CONTACT_DATA.channels.map((channel) => {
                const Icon = SOCIAL_ICON_MAP[channel.id]
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-card contact-card--social"
                  >
                    <div className="contact-card__social-main">
                      <span
                        className="contact-card__icon-badge"
                        aria-hidden="true"
                      >
                        {Icon && <Icon size={18} />}
                      </span>
                      <div className="contact-card__social-text">
                        <span className="contact-card__label">
                          {channel.label}
                        </span>
                        <span className="contact-card__handle">
                          {channel.handle}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.75}
                      className="contact-card__arrow"
                      aria-hidden="true"
                    />
                  </a>
                )
              })}
            </div>

            <p className="contact__location">
              <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>
                {PROFILE.college}, {PROFILE.location} · B.Tech (AI &amp; ML), Class of{' '}
                {PROFILE.graduationYear}
              </span>
            </p>
          </div>

          {/* Right column: Contact form */}
          <div className="contact-form-panel" data-contact="panel">
            {submittedMessage ? (
              <div className="contact-form-success" role="status" aria-live="polite">
                <span className="contact-form-success__icon" aria-hidden="true">
                  <Check size={20} strokeWidth={2} />
                </span>
                <h3 className="contact-form-success__title">
                  Your message is ready
                </h3>
                <p className="contact-form-success__text">
                  Thanks, {submittedMessage.name}. Click below to send this
                  message directly to {CONTACT_DATA.email} using your email app.
                </p>

                <div className="contact-form-success__actions">
                  <a href={prefilledMailto} className="btn btn--primary">
                    <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={handleReset}
                  >
                    <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>Send Another</span>
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-field">
                  <label htmlFor="contact-name" className="contact-field__label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={handleChange}
                    className={`contact-field__input ${errors.name ? 'contact-field__input--error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                    required
                  />
                  {errors.name && (
                    <span
                      id="contact-name-error"
                      className="contact-field__error"
                      role="alert"
                    >
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email" className="contact-field__label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                    className={`contact-field__input ${errors.email ? 'contact-field__input--error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    required
                  />
                  {errors.email && (
                    <span
                      id="contact-email-error"
                      className="contact-field__error"
                      role="alert"
                    >
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="contact-field">
                  <label
                    htmlFor="contact-message"
                    className="contact-field__label"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your idea, project, or opportunity..."
                    value={values.message}
                    onChange={handleChange}
                    className={`contact-field__input contact-field__textarea ${errors.message ? 'contact-field__input--error' : ''}`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    required
                  />
                  {errors.message && (
                    <span
                      id="contact-message-error"
                      className="contact-field__error"
                      role="alert"
                    >
                      {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn btn--primary contact-form__submit">
                  <span>Send Message</span>
                  <Send size={15} strokeWidth={1.9} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
