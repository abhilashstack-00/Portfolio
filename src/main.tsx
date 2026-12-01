import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fonts are bundled with the site (no Google Fonts request), so text doesn't jump as they load.
// Geist for everything, Geist Mono for small labels and dates. "Variable" = one file, every weight.
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'

import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
