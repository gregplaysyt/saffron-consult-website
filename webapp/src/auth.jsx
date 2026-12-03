import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  DEMO_TOKEN, getMe, getStoredDemoUser, getStoredToken, loginRequest,
  registerRequest, seedDemoConversation, setStoredDemoUser, setStoredToken,
} from './api.js'

// Holds the signed-in user and token for the whole app. The token lives in
// localStorage so a refresh keeps the user signed in.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [transitioning, setTransitioning] = useState(false)

  useEffect(() => {
    const token = getStoredToken()
    if (!token) {
      setLoading(false)
      return
    }
    // Demo mode needs no server: restore the saved demo traveller directly.
    if (token === DEMO_TOKEN) {
      seedDemoConversation()
      setUser(getStoredDemoUser())
      setLoading(false)
      return
    }
    getMe(token)
      .then(setUser)
      .catch(() => setStoredToken(null))
      .finally(() => setLoading(false))
  }, [])

  // Keep the sign-in transition on screen for a beat, then let it fade out.
  useEffect(() => {
    if (!transitioning) return
    const timer = setTimeout(() => setTransitioning(false), 1800)
    return () => clearTimeout(timer)
  }, [transitioning])

  const signIn = useCallback(async ({ email, password }) => {
    const data = await loginRequest({ email, password })
    setStoredToken(data.token)
    setUser(data.user)
    setTransitioning(true)
    return data.user
  }, [])

  const signUp = useCallback(async ({ name, email, password }) => {
    const data = await registerRequest({ name, email, password })
    setStoredToken(data.token)
    setUser(data.user)
    setTransitioning(true)
    return data.user
  }, [])

  const demoSignIn = useCallback(() => {
    const demoUser = { id: 0, name: 'Demo Traveller', email: 'demo@saffron.test' }
    setStoredToken(DEMO_TOKEN)
    setStoredDemoUser(demoUser)
    seedDemoConversation()
    setUser(demoUser)
    setTransitioning(true)
    return demoUser
  }, [])

  const updateProfile = useCallback((patch) => {
    setUser((prev) => {
      if (!prev) return prev
      const next = { ...prev, ...patch }
      // Persist demo-profile changes so a refresh keeps the new name.
      if (getStoredToken() === DEMO_TOKEN) {
        setStoredDemoUser(next)
      }
      return next
    })
  }, [])

  const signOut = useCallback(() => {
    setStoredToken(null)
    setStoredDemoUser(null)
    setUser(null)
    // Always leave the signed-in area so it is obvious the sign out worked,
    // even from a page that is not login-protected (retreats, cart, flights).
    navigate('/login', { replace: true })
  }, [navigate])

  return (
    <AuthContext.Provider value={{ user, loading, transitioning, signIn, signUp, demoSignIn, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
