// Один блок у шаблоні кейсу: заголовок + текст або нумерований список.
export default function CaseSection({ title, children }) {
  return (
    <section className="case-section container">
      <h2>{title}</h2>
      {children}
    </section>
  )
}
