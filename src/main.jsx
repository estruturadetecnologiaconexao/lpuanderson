import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/bricolage-grotesque/wght.css'
import './index.css'
import App from './App.jsx'
import { captureAttribution } from './lib/utm.js'
import { initTracking } from './lib/tracking.js'

captureAttribution()
initTracking()

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
