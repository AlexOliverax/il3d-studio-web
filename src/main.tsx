import { trackEvent } from './utils/analytics'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootEl = document.getElementById('root')
if (!rootEl) throw new Error('Root element #root não encontrado no DOM.')

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

trackEvent({ name: 'page_view', payload: {} })
