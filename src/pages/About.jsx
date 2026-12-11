import { profile } from '../data/profile.js'

function Timeline({ items }) {
  return (
    <ul className="timeline">
      {items.map((it, i) => (
        <li key={i}>
          <span className="muted">{it.period}</span>
          <strong>{it.title}</strong>
          <span>{it.place}</span>
          {it.text && <span className="muted"> — {it.text}</span>}
        </li>
      ))}
    </ul>
  )
}

export default function About() {
  return (
    <section className="container section">
      <title>Про мене — Anastasiia</title>
      <meta name="description" content="Історія, досвід, освіта, сертифікати та інструменти." />

      <p className="eyebrow">Про мене</p>
      <h1>{profile.name}</h1>

      <div className="about-grid">
        <div>
          {profile.photo ? (
            <img className="photo" src={profile.photo} alt={`Портрет: ${profile.name}`} loading="lazy" />
          ) : (
            <div className="photo">Фото</div>
          )}
          <p style={{ marginTop: 'var(--space-5)' }}>
            <a className="btn" href={profile.cv} download>
              Завантажити CV
            </a>
          </p>
        </div>

        <div>
          <div className="about-block">
            {profile.story.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>

          <div className="about-block">
            <h2>Досвід</h2>
            <Timeline items={profile.experience} />
          </div>

          <div className="about-block">
            <h2>Освіта</h2>
            <Timeline items={profile.education} />
          </div>

          <div className="about-block">
            <h2>Сертифікати</h2>
            <ul className="timeline">
              {profile.certificates.map((c, i) => (
                <li key={i}>
                  <strong>{c.title}</strong>
                  <span className="muted">
                    {c.issuer}, {c.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-block">
            <h2>Інструменти</h2>
            <ul className="chips">
              {profile.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
