import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import './index.css'
import { initPWAInstallPrompt } from './utils/pwaInstallManager'
import { initClarity } from './utils/clarity'

// Initialize Microsoft Clarity Behavioral Analytics
initClarity()

// Initialize PWA Install Prompt listener before React renders
initPWAInstallPrompt()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)
