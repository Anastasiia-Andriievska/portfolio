// Золота рамка: лінія + Г-подібні дужки + восьмипроменеві зірки в кутах.
// Це частина сторінки (position: absolute всередині неї), а не фіксований шар.
function Star() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M12 1.5v21M1.5 12h21M4.6 4.6l14.8 14.8M19.4 4.6L4.6 19.4" />
      <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Frame({ ref }) {
  return (
    <div className="frame" ref={ref} aria-hidden="true">
      {['tl', 'tr', 'bl', 'br'].map((c) => (
        <span key={c} className={`frame__corner frame__corner--${c}`}>
          <Star />
        </span>
      ))}
    </div>
  )
}