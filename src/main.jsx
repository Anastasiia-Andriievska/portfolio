import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { I18nProvider } from './i18n/LanguageContext.jsx'
import { TransitionProvider } from './transition/TransitionContext.jsx'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/frame.css'
import './styles/transition.css'
import './styles/intro.css'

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