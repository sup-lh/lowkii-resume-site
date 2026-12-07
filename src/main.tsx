import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { attachSceneDebugProbe } from './debug/sceneDebugProbe'

if (
  import.meta.env.DEV ||
  new URLSearchParams(window.location.search).has('debug') ||
  new URLSearchParams(window.location.search).has('qa')
) {
  attachSceneDebugProbe()
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
