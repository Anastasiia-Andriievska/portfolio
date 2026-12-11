// Прості SVG-символи для карт і навігації. Легко замінити на власні ілюстрації.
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
  wheel: (
    <>
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="4" />
      <path d="M32 10v44M10 32h44M16.5 16.5l31 31M47.5 16.5l-31 31" />
    </>
  ),
  key: (
    <>
      <circle cx="20" cy="32" r="10" />
      <path d="M30 32h26M48 32v9M56 32v6" />
    </>
  ),
  heart: <path d="M32 54S8 40 8 24a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 16-24 30-24 30z" />,

  // іконки навігації
  deck: (
    <>
      <rect x="12" y="14" width="30" height="42" rx="4" />
      <path d="M22 8h26a4 4 0 0 1 4 4v36" />
    </>
  ),
  person: (
    <>
      <circle cx="32" cy="22" r="9" />
      <path d="M12 54c2-12 10-18 20-18s18 6 20 18" />
    </>
  ),
  path: (
    <>
      <circle cx="18" cy="50" r="4" />
      <circle cx="46" cy="14" r="4" />
      <path d="M18 46c0-16 28-12 28-28" />
    </>
  ),
  crystal: <path d="M32 8l20 16-20 32L12 24zM12 24h40M32 8l-8 16 8 32 8-32z" />,
  mail: (
    <>
      <rect x="8" y="14" width="48" height="36" rx="4" />
      <path d="M8 20l24 18 24-18" />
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
