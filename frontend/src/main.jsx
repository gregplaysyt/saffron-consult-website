import React from 'react'
import ReactDOM from 'react-dom/client'
// HashRouter is used (rather than BrowserRouter) so the site works when served
// from a static host like GitHub Pages, which has no server to rewrite deep
// links back to index.html.
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)
