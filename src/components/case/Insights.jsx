import { useRef } from 'react'
import { useI18n } from '../../i18n/LanguageContext.jsx'
import { useInView } from './useScene.js'

const bubble = 'M-13-10h26a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5H-3l-7 7V9h-3a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z'

// Два опитування далеко одне від одного, а між ними сигнали спливають і зникають
function Silence() {
  return (
    <>
      <path className="ins__dim" d="M20 132h260" strokeDasharray="2 7" />
      {[38, 262].map((x) => (
        <g key={x} transform={`translate(${x} 104)`}>
          <rect x="-17" y="-24" width="34" height="44" rx="5" />
          <path d="M-9-12h18M-9-3h18M-8 9l4 4 8-9" />
          <circle className="ins__dot" cy="28" r="4" />
        </g>
      ))}
      {[92, 131, 170, 209].map((x, i) => (
        <g key={x} transform={`translate(${x} 104)`}>
          <circle className="ins__dim" cy="28" r="3" />
          <g className="ins__bubble" style={{ '--i': i }}>
            <path d={bubble} />
            <path d="M-7 0h0M0 0h0M7 0h0" strokeWidth="3" />
          </g>
        </g>
      ))}
    </>
  )
}

function People() {
  return [40, 95, 150, 205, 260].map((x) => (
    <g key={x} transform={`translate(${x} 80)`}>
      <circle cy="-14" r="11" />
      <path d="M-19 26v-4a14 14 0 0 1 14-14H5a14 14 0 0 1 14 14v4" />
    </g>
  ))
}

// Лупа рухається вздовж команди: чітко видно лише одну людину, решта в тумані.
// Обрізка їде разом із лупою, а люди всередині — назустріч, тому стоять на місці.
function Lens() {
  return (
    <>
      <clipPath id="ins-lens">
        <circle cx="150" cy="80" r="38" />
      </clipPath>
      <g className="ins__dim">
        <People />
      </g>
      <g className="ins__lens">
        <g clipPath="url(#ins-lens)">
          <circle className="ins__glass" cx="150" cy="80" r="38" />
          <g className="ins__lens ins__lens--back">
            <People />
          </g>
        </g>
        <circle cx="150" cy="80" r="38" />
        <path d="M177 107l19 19" strokeWidth="5" />
      </g>
    </>
  )
}

// Ризик росте стовпець за стовпцем, а дзвінок лунає лише наприкінці
function Alarm() {
  return (
    <>
      <path className="ins__dim" d="M20 140h186M20 52h186" strokeDasharray="2 7" />
      {[14, 26, 42, 62, 96].map((h, i) => (
        <g key={h} className="ins__bar" style={{ '--i': i }}>
          <rect className={i === 4 ? 'ins__solid' : 'ins__glass'} x={28 + i * 36} y={140 - h} width="24" height={h} rx="4" />
        </g>
      ))}
      <g className="ins__dim">
        <path d={bell} />
      </g>
      <g className="ins__bell">
        <path className="ins__glass" d={bell} />
        <path d="M225 66a26 26 0 0 0 0 34M275 66a26 26 0 0 1 0 34" />
      </g>
    </>
  )
}
const bell = 'M234 96c4-4 4-9 4-15a12 12 0 0 1 24 0c0 6 0 11 4 15zM245 101a5 5 0 0 0 10 0M250 69v-5'

const arts = { silence: Silence, lens: Lens, alarm: Alarm }

function Insight({ art, title, text }) {
  const { tr } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, 0.3)
  const Art = arts[art]
  return (
    <li ref={ref} data-playing={inView || undefined}>
      <div className="ins__panel">
        <svg viewBox="0 0 300 160" aria-hidden="true">
          <Art />
        </svg>
      </div>
      <div>
        <h3>{tr(title)}</h3>
        <p>{tr(text)}</p>
      </div>
    </li>
  )
}

// Висновки дослідження: золоті панелі по черзі виходять за лівий і правий край екрана
export default function Insights({ items }) {
  return (
    <ul className="insights">
      {items.map((it) => (
        <Insight key={it.art} {...it} />
      ))}
    </ul>
  )
}
