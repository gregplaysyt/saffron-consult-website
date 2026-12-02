import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Destinations from './pages/Destinations.jsx'
import News from './pages/News.jsx'
import Forum from './pages/Forum.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Article from './pages/Article.jsx'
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
import BookingDetail from './pages/BookingDetail.jsx'
import Consultation from './pages/Consultation.jsx'
import Messages from './pages/Messages.jsx'
import Conversation from './pages/Conversation.jsx'
import WellnessPlan from './pages/WellnessPlan.jsx'
import TripPortal from './pages/TripPortal.jsx'
import AccountSettings from './pages/AccountSettings.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import Notifications from './pages/Notifications.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminBookings from './pages/admin/AdminBookings.jsx'
import AdminRetreats from './pages/admin/AdminRetreats.jsx'
import AdminConsultants from './pages/admin/AdminConsultants.jsx'
import { initReveal } from './reveal.js'
import BackToTop from './components/BackToTop.jsx'

// On navigation, scroll to the top of the page, or to a #hash target when one
// is present (used by the "Services" nav link, which points at the Home
// services section).
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  useEffect(() => {
    initReveal()
  }, [])

  return (
    <>
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/travel-news" element={<News />} />
          <Route path="/travel-news/:slug" element={<Article />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/app" element={<Dashboard />} />
          <Route path="/app/trips" element={<MyBookings />} />
          <Route path="/app/trips/:reference" element={<BookingDetail />} />
          <Route path="/app/trips/:reference/consultation" element={<Consultation />} />
          <Route path="/app/messages" element={<Messages />} />
          <Route path="/app/messages/:reference" element={<Conversation />} />
          <Route path="/app/wellness" element={<WellnessPlan />} />
          <Route path="/app/trips/:reference/portal" element={<TripPortal />} />
          <Route path="/app/settings" element={<AccountSettings />} />
          <Route path="/app/notifications" element={<Notifications />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
          <Route path="/admin/retreats" element={<AdminRetreats />} />
          <Route path="/admin/consultants" element={<AdminConsultants />} />
          <Route path="/retreats" element={<Retreats />} />
          <Route path="/retreats/:slug" element={<RetreatDetail />} />
          <Route path="/book/:slug" element={<BookRetreat />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation/:reference" element={<Confirmation />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <BackToTop />
      <Footer />
    </>
  )
}
