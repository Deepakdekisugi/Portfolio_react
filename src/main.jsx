import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// Keep bookmarks from the original multi-page portfolio working.
const section = location.pathname.split('/')[1]
if (['work', 'about', 'achievements', 'skills'].includes(section)) {
  history.replaceState(null, '', '/' + location.search + '#' + section)
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
