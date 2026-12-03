import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../auth.jsx'

// Guards the signed-in-only app screens. If there is no user, send the visitor
// to the sign-in page instead of letting them land on a broken, empty page.
export default function RequireAuth() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <section className="section section--white">
        <div className="container"><p>Loading your account...</p></div>
      </section>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  return <Outlet />
}
