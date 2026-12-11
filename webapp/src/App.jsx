import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './auth.jsx'
import { initReveal } from './reveal.js'
import LoadingTransition from './components/LoadingTransition.jsx'
import AppShell from './components/AppShell.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import Welcome from './pages/Welcome.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Retreats from './pages/Retreats.jsx'
import RetreatDetail from './pages/RetreatDetail.jsx'
import BookRetreat from './pages/BookRetreat.jsx'
import CartPage from './pages/CartPage.jsx'
import Flights from './pages/Flights.jsx'
import Checkout from './pages/Checkout.jsx'
import Confirmation from './pages/Confirmation.jsx'
import MyBookings from './pages/MyBookings.jsx'
import Consultation from './pages/Consultation.jsx'
import Messages from './pages/Messages.jsx'
import Conversation from './pages/Conversation.jsx'
import WellnessPlan from './pages/WellnessPlan.jsx'
import TripPortal from './pages/TripPortal.jsx'
import Settings from './pages/Settings.jsx'
import Destinations from './pages/Destinations.jsx'
import CustomRetreat from './pages/CustomRetreat.jsx'

export default function App() {
  const { transitioning } = useAuth()
  const location = useLocation()

  // Start the scroll-reveal observer so cards that use `.reveal` (retreats,
  // detail panels) fade in instead of staying hidden at opacity 0.
  useEffect(() => {
    initReveal()
  }, [])

  return (
    <>
      <Routes>
      {/* Intro + auth screens sit outside the sidebar. */}
      <Route path="/" element={<div className="page-enter" key={location.pathname}><Welcome /></div>} />
      <Route path="/login" element={<div className="page-enter" key={location.pathname}><Login /></div>} />
      <Route path="/register" element={<div className="page-enter" key={location.pathname}><Register /></div>} />

      {/* Everything else lives inside the Sanctuary sidebar shell. */}
      <Route element={<AppShell />}>
        <Route path="/retreats" element={<Retreats />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/retreats/:slug" element={<RetreatDetail />} />
        <Route path="/book/:slug" element={<BookRetreat />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/confirmation/:reference" element={<Confirmation />} />

        {/* Signed-in client area: everything under /app needs an account. */}
        <Route element={<RequireAuth />}>
          <Route path="/app" element={<Dashboard />} />
          <Route path="/custom" element={<CustomRetreat />} />
          <Route path="/app/trips" element={<MyBookings />} />
          <Route path="/app/trips/:reference/consultation" element={<Consultation />} />
          <Route path="/app/trips/:reference/portal" element={<TripPortal />} />
          <Route path="/app/messages" element={<Messages />} />
          <Route path="/app/messages/:reference" element={<Conversation />} />
          <Route path="/app/wellness" element={<WellnessPlan />} />
          <Route path="/app/settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/app" replace />} />
      </Route>
      </Routes>
      <LoadingTransition show={transitioning} />
    </>
  )
}
