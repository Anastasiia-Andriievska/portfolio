import { useState } from 'react'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

const { email, linkedin } = profile.contacts

const STAR = 'M0-10l2 8 8 2-8 2-2 8-2-8-8-2 8-2z'

// Задня стінка: відкритий клапан із нічною підкладкою. Лежить під листом.
function EnvelopeBack() {
  return (
    <svg className="mail__back" viewBox="0 0 848 1300" aria-hidden="true">
      <g className="mail__open">
        <path className="mail__lining" d="M8 0L398-192Q424-204 450-192L840 0Z" />
      </g>
      <path className="mail__lining" d="M4 0H844V1300H4Z" />
    </svg>
  )
}

// Передня частина: кишеня із сузір'ями, закритий клапан і печатка. Лежить поверх листа.
function EnvelopeFront() {
  return (
    <svg className="mail__front" viewBox="0 0 848 1300" aria-hidden="true">
      <defs>
        <linearGradient id="mail-violet" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="520">
          <stop offset="0" stopColor="#5a3a9e" />
          <stop offset="1" stopColor="#2b1758" />
        </linearGradient>
      </defs>
      <path className="mail__paper" d="M4 0L398 311Q424 330 450 311L844 0V1300H4Z" />
      <path className="mail__trim" d="M4 24L390 329Q424 354 458 329L844 24" />
      <g className="mail__sky">
        <path d="M58 150L122 214L96 306L196 352L262 300M196 352L230 430" />
        <path d="M790 150L736 226L640 268L668 360L752 392M640 268L586 330" />
        {[[58, 150, 1], [122, 214, 1.5], [96, 306, 0.9], [196, 352, 1.8], [262, 300, 1], [230, 430, 1.1], [790, 150, 1.2], [736, 226, 1], [640, 268, 1.8], [668, 360, 1], [752, 392, 1.4], [586, 330, 1]].map(([x, y, r]) => (
          <path key={x} className="mail__star" transform={`translate(${x} ${y}) scale(${r})`} d={STAR} />
        ))}
      </g>
      <g className="mail__flap">
        <path className="mail__paper" d="M4 0H844L450 325Q424 345 398 325Z" />
        <path className="mail__trim" d="M40 14H808L446 306Q424 322 402 306Z" />
      </g>
      <g className="mail__seal">
        <path d="M424 262c16-7 30 5 41 12s25 16 24 34s5 25-7 39s-23 25-41 24s-29 8-43-1s-30-18-32-37s-7-29 5-43s22-22 53-28z" />
        <circle cx="425" cy="317" r="38" />
        <path className="mail__star" transform="translate(425 317) scale(3)" d={STAR} />
      </g>
    </svg>
  )
}

export default function Contacts() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      window.prompt(t('contacts.copy'), email)
    }
  }

  return (
    <section className="contacts">
      <title>{t('nav.contacts')}</title>
      <div className="contacts__stage">
        <div className="mail">
          <EnvelopeBack />
          <div className="mail__letter">
            <svg className="mail__moons" viewBox="0 0 150 24" aria-hidden="true">
              <path d="M12 3a9 9 0 1 0 0 18a11 11 0 0 1 0-18zM138 3a9 9 0 1 1 0 18a11 11 0 0 0 0-18z" />
              <circle cx="75" cy="12" r="10" />
              <path transform="translate(43 12) scale(0.7)" d={STAR} />
              <path transform="translate(107 12) scale(0.7)" d={STAR} />
            </svg>
            <h1>{t('contacts.title')}</h1>
            <p className="mail__lead">{t('contacts.lead')}</p>
            <a className="mail__email" href={`mailto:${email}`}>{email}</a>
            <div className="mail__buttons">
              <button type="button" onClick={copy}>{t(copied ? 'contacts.copied' : 'contacts.copy')}</button>
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> ({t('contacts.newTab')})</span>
              </a>
            </div>
            <span className="visually-hidden" role="status">{copied ? t('contacts.copied') : ''}</span>
          </div>
          <EnvelopeFront />
        </div>
      </div>
    </section>
  )
}
