import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { getMe, getStoredToken, setStoredToken, loginRequest, registerRequest } from './api.js'

// Holds the signed-in user and token for the whole app. The token lives in
// localStorage so a refresh keeps the user signed in.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getStoredToken()
    if (!token) {
      setLoading(false)
      return
    }
    getMe(token)
      .then(setUser)
      .catch(() => setStoredToken(null))
      .finally(() => setLoading(false))
  }, [])

  const signIn = useCallback(async ({ email, password }) => {
    const data = await loginRequest({ email, password })
    setStoredToken(data.token)
    setUser(data.user)
    return data.user
  }, [])

  const signUp = useCallback(async ({ name, email, password }) => {
    const data = await registerRequest({ name, email, password })
    setStoredToken(data.token)
    setUser(data.user)
    return data.user
  }, [])

  const signOut = useCallback(() => {
    setStoredToken(null)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
