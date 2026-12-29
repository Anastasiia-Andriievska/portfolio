import { useRef } from 'react'
import { useI18n } from '../../i18n/LanguageContext.jsx'
import AgentScene from './AgentScene.jsx'
import CaseVideo from './CaseVideo.jsx'
import Compare from './Compare.jsx'
import Count from './Count.jsx'
import DatabaseScene from './DatabaseScene.jsx'
import Insights from './Insights.jsx'
import TeamMap from './TeamMap.jsx'
import TeamOrbit from './TeamOrbit.jsx'
import TeamSuits from './TeamSuits.jsx'
import { useSeen } from './useScene.js'

function Text({ text }) {
  const { tr } = useI18n()
  return <p className="case__text">{tr(text)}</p>
}

// Цифри рахуються, а підписи з'являються, коли блок видно на екрані
function Stats({ items }) {
  const { tr } = useI18n()
  const ref = useRef(null)
  const seen = useSeen(ref)
  return (
    <ul className="stats" ref={ref} data-seen={seen || undefined}>
      {items.map((s, i) => (
        <li key={i} style={{ '--i': i }}>
          <Count value={s.value} suffix={s.suffix} run={seen} delay={400 + i * 140} />
          <span className="stats__label">{tr(s.label)}</span>
        </li>
      ))}
    </ul>
  )
}

// Стовпці виростають знизу, як графік
function Bars({ items }) {
  const { tr } = useI18n()
  const ref = useRef(null)
  const seen = useSeen(ref, 0.6)
  return (
    <ul className="bars" ref={ref} data-seen={seen || undefined}>
      {items.map((b, i) => (
        <li key={i} style={{ '--v': b.value, '--i': i }}>
          <div className="bars__bar">
            <span className="bars__label">{tr(b.label)}</span>
            <Count value={b.value} suffix="%" run={seen} delay={400 + i * 180} />
          </div>
        </li>
      ))}
    </ul>
  )
}

const types = {
  text: Text,
  stats: Stats,
  bars: Bars,
  compare: Compare,
  database: DatabaseScene,
  agent: AgentScene,
  video: CaseVideo,
  orbit: TeamOrbit,
  insights: Insights,
  suits: TeamSuits,
  map: TeamMap,
}

export default function CaseBlocks({ blocks }) {
  return blocks.map(({ type, ...props }, i) => {
    const Block = types[type]
    return <Block key={i} {...props} />
  })
}
