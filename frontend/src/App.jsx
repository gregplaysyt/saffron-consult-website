import { useEffect } from 'react'
import { Routes, Route, Outlet, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import AppShell from './components/AppShell.jsx'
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
import Consultation from './pages/Consultation.jsx'
import Messages from './pages/Messages.jsx'
import Conversation from './pages/Conversation.jsx'
import WellnessPlan from './pages/WellnessPlan.jsx'
import TripPortal from './pages/TripPortal.jsx'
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

// The public site: marketing pages and the booking flow share this chrome.
function PublicLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <BackToTop />
      <Footer />
    </>
  )
}

export default function App() {
  useEffect(() => {
    initReveal()
  }, [])

  return (
    <>
      <ScrollManager />
      <Routes>
        {/* Public marketing site + booking flow */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/travel-news" element={<News />} />
          <Route path="/travel-news/:slug" element={<Article />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/retreats" element={<Retreats />} />
          <Route path="/retreats/:slug" element={<RetreatDetail />} />
          <Route path="/book/:slug" element={<BookRetreat />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation/:reference" element={<Confirmation />} />
          <Route path="*" element={<Home />} />
        </Route>

        {/* The Sanctuary client app, with its own navigation */}
        <Route path="/app" element={<AppShell />}>
          <Route index element={<Dashboard />} />
          <Route path="trips" element={<MyBookings />} />
          <Route path="trips/:reference/consultation" element={<Consultation />} />
          <Route path="trips/:reference/portal" element={<TripPortal />} />
          <Route path="messages" element={<Messages />} />
          <Route path="messages/:reference" element={<Conversation />} />
          <Route path="wellness" element={<WellnessPlan />} />
        </Route>
      </Routes>
    </>
  )
}
