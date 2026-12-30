import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { I18nProvider } from './i18n/LanguageContext.jsx'
import { TransitionProvider } from './transition/TransitionContext.jsx'

// Шрифти self-host (latin + cyrillic). Philosopher має лише 400 і 700.
import '@fontsource/philosopher/latin-400.css'
import '@fontsource/philosopher/cyrillic-400.css'
import '@fontsource/philosopher/latin-700.css'
import '@fontsource/philosopher/cyrillic-700.css'
import '@fontsource/philosopher/latin-400-italic.css'
import '@fontsource/philosopher/cyrillic-400-italic.css'
import '@fontsource/philosopher/latin-700-italic.css'
import '@fontsource/philosopher/cyrillic-700-italic.css'
// Montagu Slab: лише римські цифри (на картах і над кулею)
import '@fontsource/montagu-slab/latin-600.css'
import '@fontsource/montserrat/latin-400.css'
import '@fontsource/montserrat/cyrillic-400.css'
import '@fontsource/montserrat/latin-500.css'
import '@fontsource/montserrat/cyrillic-500.css'
import '@fontsource/montserrat/latin-600.css'
import '@fontsource/montserrat/cyrillic-600.css'
import '@fontsource/montserrat/latin-400-italic.css'
import '@fontsource/montserrat/cyrillic-400-italic.css'

import './styles/tokens.css'
import './styles/base.css'
import './styles/frame.css'
import './styles/layout.css'
import './styles/transition.css'
import './styles/intro.css'
import './styles/projects.css'
import './styles/case.css'
import './styles/case-blocks.css'
import './styles/about.css'
import './styles/prediction.css'
import './styles/share.css'
import './styles/contacts.css'
import './styles/menu.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <I18nProvider>
        <TransitionProvider>
          <App />
        </TransitionProvider>
      </I18nProvider>
    </BrowserRouter>
  </StrictMode>,
)