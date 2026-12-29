import { Navigate, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Intro from './pages/Intro.jsx'
import Projects from './pages/Projects.jsx'
import About from './pages/About.jsx'
import Prediction from './pages/Prediction.jsx'
import Stub from './pages/Stub.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Intro />} />
        {/* /projects і /projects/:slug: одна сторінка, кейс відкривається поверх колоди */}
        <Route path="projects/:slug?" element={<Projects />} />
        <Route path="about" element={<About />} />
        <Route path="prediction" element={<Prediction />} />
        {/* Посилання, яким діляться: друг одразу потрапляє до колоди */}
        <Route path="card/:slug" element={<Navigate to="/prediction" replace />} />
        <Route path="contacts" element={<Stub titleKey="nav.contacts" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}