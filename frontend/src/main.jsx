import React from 'react'
import ReactDOM from 'react-dom/client'
// HashRouter is used (rather than BrowserRouter) so the app works when served
// from a static host like GitHub Pages, which has no server to rewrite deep
// links back to index.html.
import { HashRouter } from 'react-router-dom'
import { AuthProvider } from './auth.jsx'
import { CartProvider } from './cart.jsx'
import App from './App.jsx'
import './styles/global.css'
import './styles/admin.css'
import './styles/portal.css'
import './styles/account.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </HashRouter>
  </React.StrictMode>
)
