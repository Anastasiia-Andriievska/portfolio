// Прості SVG-символи для карт. Легко замінити на власні ілюстрації.
const paths = {
  star: (
    <>
      <path d="M32 6l6.5 17.5L56 32l-17.5 8.5L32 58l-6.5-17.5L8 32l17.5-8.5z" />
      <circle cx="32" cy="32" r="4" />
    </>
  ),
  sun: (
    <>
      <circle cx="32" cy="32" r="11" />
      <path d="M32 6v9M32 49v9M6 32h9M49 32h9M13.6 13.6l6.4 6.4M44 44l6.4 6.4M13.6 50.4l6.4-6.4M44 20l6.4-6.4" />
    </>
  ),
  moon: (
    <>
      <path d="M44 10a24 24 0 1 0 10 38A20 20 0 0 1 44 10z" />
      <circle cx="46" cy="22" r="1.5" />
    </>
  ),
  eye: (
    <>
      <path d="M4 32s11-18 28-18 28 18 28 18-11 18-28 18S4 32 4 32z" />
      <circle cx="32" cy="32" r="8" />
    </>
  ),
}

export default function Symbol({ name = 'star', className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name] ?? paths.star}
    </svg>
  )
}
