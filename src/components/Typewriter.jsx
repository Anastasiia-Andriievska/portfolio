import { useTypewriter } from '../hooks/useTypewriter.js'

// Заголовок з ефектом друкування. Повний текст зарезервовано (невидимий) і читається скрінрідером,
// тому макет не стрибає.
export default function Typewriter({ text, as: Tag = 'h1' }) {
  const typed = useTypewriter(text)
  return (
    <Tag className="typed">
      <span className="typed__ghost">{text}</span>
      <span className="typed__live" aria-hidden="true">
        {typed}
        <i className="typed__caret" />
      </span>
    </Tag>
  )
}
