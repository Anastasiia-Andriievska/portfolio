import { useI18n } from '../../i18n/LanguageContext.jsx'
import AgentScene from './AgentScene.jsx'
import CaseVideo from './CaseVideo.jsx'
import Compare from './Compare.jsx'
import DatabaseScene from './DatabaseScene.jsx'
import TeamFlow from './TeamFlow.jsx'

function Text({ text }) {
  const { tr } = useI18n()
  return <p className="case__text">{tr(text)}</p>
}

function Stats({ items }) {
  const { tr } = useI18n()
  return (
    <ul className="stats">
      {items.map((s) => (
        <li key={s.value}>
          <b>{s.value}</b>
          <span>{tr(s.label)}</span>
        </li>
      ))}
    </ul>
  )
}

function Bars({ items }) {
  const { tr } = useI18n()
  return (
    <ul className="bars">
      {items.map((b) => (
        <li key={b.value} style={{ '--v': b.value }}>
          <span>{tr(b.label)}</span>
          <b>{b.value}%</b>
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
  flow: TeamFlow,
}

export default function CaseBlocks({ blocks }) {
  return blocks.map(({ type, ...props }, i) => {
    const Block = types[type]
    return <Block key={i} {...props} />
  })
}
