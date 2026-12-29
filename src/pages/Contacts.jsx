import { useState } from 'react'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

const { email, linkedin } = profile.contacts

// Конверт: печатка зникає, клапан відкидається, лист виїжджає (рухи в contacts.css).
// Закритий клапан лежить поверх листа, відкритий під ним, тому їх два.
function Envelope({ hello }) {
  return (
    <svg className="envelope" viewBox="0 0 600 620" aria-hidden="true">
      <defs>
        <linearGradient id="env-paper" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="var(--paper)" />
          <stop offset="1" stopColor="var(--paper-2)" />
        </linearGradient>
        <radialGradient id="env-glow">
          <stop offset="0" stopColor="#d9b66f" stopOpacity="0.5" />
          <stop offset="1" stopColor="#d9b66f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="envelope__glow" cx="300" cy="270" r="300" fill="url(#env-glow)" />
      <path className="envelope__open" d="M50 280L284 94Q300 82 316 94L550 280Z" />
      <path className="envelope__inside" d="M50 280H550V600H50Z" />

      <g className="envelope__letter">
        <rect x="88" y="298" width="424" height="284" rx="10" fill="#fffaf0" />
        <rect x="102" y="312" width="396" height="266" rx="5" fill="none" stroke="#d9b66f" strokeWidth="2" />
        <path d="M286 336a21 21 0 1 0 28 28a24 24 0 0 1-28-28z" fill="#d9b66f" />
        <text x="300" y="430" textAnchor="middle">{hello}</text>
        <path d="M186 462H414M216 486H384" stroke="#cbb58a" strokeWidth="4" strokeLinecap="round" />
      </g>

      <path className="envelope__pocket" d="M50 280L284 446Q300 457 316 446L550 280V586Q550 600 536 600H64Q50 600 50 586Z" />
      <path className="envelope__fold" d="M54 596L246 419M546 596L354 419" />
      <g className="envelope__flap">
        <path className="envelope__pocket" d="M50 280H550L316 462Q300 474 284 462Z" />
      </g>
      <g className="envelope__seal">
        <path d="M300 402c14-6 26 4 36 10s22 14 21 30s4 22-6 34s-20 22-36 21s-26 7-38-1s-26-16-28-32s-6-26 4-38s20-19 47-24z" />
        <circle cx="301" cy="450" r="33" />
        <path className="envelope__star" d="M301 424l5 21 21 5-21 5-5 21-5-21-21-5 21-5z" />
      </g>
      {[[96, 190, 15], [508, 150, 20], [170, 60, 11], [452, 44, 13], [560, 236, 9]].map(([x, y, r], i) => (
        <path key={x} className="envelope__spark" style={{ '--i': i }} d={`M${x} ${y - r}l${r * 0.2} ${r * 0.8} ${r * 0.8} ${r * 0.2}-${r * 0.8} ${r * 0.2}-${r * 0.2} ${r * 0.8}-${r * 0.2}-${r * 0.8}-${r * 0.8}-${r * 0.2} ${r * 0.8}-${r * 0.2}z`} />
      ))}
    </svg>
  )
}

export default function Contacts() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)

  // Якщо поштова програма не налаштована, mailto нічого не відкриє, тож адреса ще й копіюється
  const copy = () => navigator.clipboard?.writeText(email).then(() => setCopied(true), () => {})

  return (
    <section className="contacts">
      <title>{t('nav.contacts')}</title>
      <div className="contacts__text">
        <h1>{t('contacts.title')}</h1>
        <p className="contacts__lead">{t('contacts.lead')}</p>
        <div className="contacts__buttons">
          <a href={`mailto:${email}`} onClick={copy}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 5.500H21V18.500H3zM3.500 6L12 13L20.500 6" />
            </svg>
            {t('contacts.email')}
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 10V19M10.500 19V10M10.500 14C10.500 9 18.500 9 18.500 14V19" />
              <circle cx="5" cy="5.500" r="1.200" />
            </svg>
            LinkedIn
            <span className="visually-hidden"> ({t('contacts.newTab')})</span>
          </a>
        </div>
        <p className="contacts__note" role="status">{copied && t('contacts.copied')}</p>
      </div>
      <Envelope hello={t('contacts.hello')} />
    </section>
  )
}
