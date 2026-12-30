import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/LanguageContext.jsx'
import { SITE } from '../data/site.js'
import { shareImage } from './shareImage.js'

// Соцмережі, що приймають посилання. Картинку вони беруть зі сторінки /card/{slug} (див. vite.config.js)
const NETWORKS = [
  ['Telegram', (url, text) => `https://t.me/share/url?url=${url}&text=${text}`],
  ['WhatsApp', (url, text) => `https://wa.me/?text=${text}%20${url}`],
  ['Facebook', (url) => `https://www.facebook.com/sharer/sharer.php?u=${url}`],
  ['LinkedIn', (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${url}`],
  ['X', (url, text) => `https://x.com/intent/post?text=${text}&url=${url}`],
]

// Телефон: системне меню «поділитися» з картинкою (Instagram, Telegram тощо).
// Комп'ютер (або якщо системного меню немає): вікно з картинкою, посиланнями й завантаженням.
export default function ShareCard({ card, numeral, text, birth }) {
  const { t, tr } = useI18n()
  const [image, setImage] = useState(null) // { file, src }
  const [copied, setCopied] = useState(false)
  const dialog = useRef(null)

  const name = tr(card.name)
  const url = `${SITE}/card/${card.slug}`
  const message = t(birth ? 'share.birthText' : 'share.dayText', { name })
  const kicker = t(birth ? 'share.birth' : 'share.day')
  const invite = t('share.invite')

  // Малюємо заздалегідь: iOS відкриває меню лише одразу після натискання
  useEffect(() => {
    let src
    let off = false
    shareImage({ card, numeral, kicker, name, text, invite, link: new URL(SITE).host.replace('www.', '') })
      .then((blob) => {
        if (off) return
        src = URL.createObjectURL(blob)
        setImage({ src, file: new File([blob], `tarot-${card.slug}.jpg`, { type: 'image/jpeg' }) })
      })
      .catch(() => {}) // без картинки лишаються посилання
    return () => {
      off = true
      if (src) URL.revokeObjectURL(src)
    }
  }, [card, numeral, kicker, name, text, invite])

  const share = async () => {
    const data = image && { files: [image.file], text: `${message} ${url}` }
    if (data && window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.(data)) {
      try {
        await navigator.share(data)
        return
      } catch (e) {
        if (e.name === 'AbortError') return // людина сама закрила меню
      }
    }
    setCopied(false)
    dialog.current?.showModal()
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    } catch {
      window.prompt(t('share.copy'), url)
    }
  }

  return (
    <>
      <button type="button" className="tarot__again tarot__share" onClick={share}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 12.500V2.500M6 6L10 2.500L14 6M4 10V17H16V10" />
        </svg>
        {t('share.button')}
      </button>

      <dialog className="share" ref={dialog} aria-labelledby="share-title" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <div className="share__box">
          {image && <img className="share__image" src={image.src} alt="" width="1080" height="1920" />}
          <div className="share__side">
            <h2 id="share-title">{t('share.title')}</h2>
            <ul>
              {NETWORKS.map(([label, link]) => (
                <li key={label}>
                  <a href={link(encodeURIComponent(url), encodeURIComponent(message))} target="_blank" rel="noopener noreferrer">{label}</a>
                </li>
              ))}
              <li>
                <button type="button" onClick={copy}>{t(copied ? 'share.copied' : 'share.copy')}</button>
              </li>
            </ul>
            {image && (
              <>
                <a className="share__save" href={image.src} download={image.file.name}>{t('share.save')}</a>
                <p>{t('share.note')}</p>
              </>
            )}
            <span className="visually-hidden" role="status">{copied ? t('share.copied') : ''}</span>
          </div>
          <button type="button" className="share__close" onClick={() => dialog.current.close()} aria-label={t('share.close')}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4L16 16M16 4L4 16" /></svg>
          </button>
        </div>
      </dialog>
    </>
  )
}
