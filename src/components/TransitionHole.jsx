import { useTransition } from '../transition/TransitionContext.jsx'

// Чорна діра: диск + кільце акреції. Розмір і прозорість кожного кадру задає transition/driver.js.
export default function TransitionHole() {
  const { targets } = useTransition()
  return (
    <div
      className="hole"
      ref={(el) => {
        targets.current.hole = el
      }}
      aria-hidden="true"
    >
      <div
        className="hole__spin"
        ref={(el) => {
          targets.current.ring = el
        }}
      >
        <div className="hole__glow" />
        <div className="hole__ring" />
      </div>
    </div>
  )
}