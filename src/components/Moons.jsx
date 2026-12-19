// Ряд із 5 фаз місяця: серп, перша чверть, повний, остання чверть, серп.
const phases = [
  'M18 2A16 16 0 0 1 18 34A8 16 0 0 0 18 2Z', // серп (світла права сторона)
  'M18 2A16 16 0 0 1 18 34Z', // перша чверть
  'M18 2A16 16 0 1 1 18 34A16 16 0 1 1 18 2Z', // повний
  'M18 2A16 16 0 0 0 18 34Z', // остання чверть
  'M18 2A16 16 0 0 0 18 34A8 16 0 0 1 18 2Z', // серп (світла ліва сторона)
]

export default function Moons({ ref }) {
  return (
    <div className="moons" ref={ref} aria-hidden="true">
      {phases.map((d, i) => (
        <svg key={i} viewBox="0 0 36 36" className="moons__icon">
          <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d={d} fill="currentColor" />
        </svg>
      ))}
    </div>
  )
}